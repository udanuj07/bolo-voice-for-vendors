// Calls the serverless handler directly with mock requests (no network, no storage).
const handler = require('../api/index.js');
const { cleanEntries, statementOf, shareId, okCode } = handler._internal;
let failed = 0;
const check = (name, cond) => { if (!cond) { failed++; console.log('FAIL', name); } else console.log('ok  ', name); };

function call(method, url, body) {
  return new Promise(resolve => {
    const res = { headers: {}, statusCode: 200, setHeader(k, v) { this.headers[k] = v; }, end(b) { resolve({ status: this.statusCode, body: b ? (this.headers['Content-Type'] || '').includes('json') ? JSON.parse(b) : b : null }); } };
    handler({ method, url, body, query: {} }, res);
  });
}
(async () => {
  let r = await call('GET', '/api/health');
  check('health ok', r.status === 200 && r.body.ok === true && r.body.schemes === 16);
  r = await call('POST', '/api/parse', { text: '5 kilo aloo becha 200 mein, 120 ka maal laya' });
  check('parse two entries', r.status === 200 && r.body.entries.length === 2 && r.body.entries[0].amount === 200 && r.body.entries[1].type === 'expense');
  r = await call('POST', '/api/parse', {});
  check('parse requires text', r.status === 400);
  r = await call('GET', '/api/parse');
  check('parse rejects GET', r.status === 405);
  r = await call('POST', '/api/schemes', { profile: { job: 'farmer', land: true, age: 45, area: 'rural' } });
  check('schemes finds PM-KISAN', r.status === 200 && r.body.matches.some(m => m.name === 'PM-KISAN' && m.level === 'likely'));
  r = await call('POST', '/api/schemes', { profile: { job: 'hacker', age: 'abc', gender: 'x' } });
  check('schemes sanitises profile', r.status === 200 && r.body.profile.job === 'other' && r.body.profile.age === '' && r.body.profile.gender === 'any');
  r = await call('PUT', '/api/sync', { code: 'abcdefghijklmnopqrstu' });
  check('sync says 503 without storage', r.status === 503);
  r = await call('GET', '/api/nope');
  check('unknown route 404', r.status === 404);
  check('okCode', okCode('abcdefghijklmnop') && !okCode('short') && !okCode('ABC../../x'));
  check('shareId stable and not the code', shareId('abcdefghijklmnop') === shareId('abcdefghijklmnop') && !shareId('abcdefghijklmnop').includes('abcdef'));
  const ents = cleanEntries([{ day: '2026-01-02', type: 'sale', amount: 100, item: 'x'.repeat(100) }, { day: 'bad', amount: 5 }, { day: '2026-01-02', amount: -3 }]);
  check('cleanEntries drops bad rows and clips', ents.length === 1 && ents[0].item.length === 60);
  const st = statementOf([{ day: '2026-01-01', type: 'sale', amount: 500, sample: false, ok: true }, { day: '2026-01-02', type: 'expense', amount: 200, sample: false, ok: null }, { day: '2026-01-02', type: 'sale', amount: 999, sample: true }]);
  check('statement excludes samples', st.sales === 500 && st.expenses === 200 && st.profit === 300 && st.days === 2 && st.accuracy === 100);
  console.log(failed ? failed + ' failed' : 'All API tests passed');
  process.exit(failed ? 1 : 0);
})();
