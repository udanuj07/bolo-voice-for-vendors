// Admin login: server-checked password, signed token, stats only with a valid token.
process.env.ADMIN_PASSWORD = 'correct horse';
const handler = require('../api/index.js');
let failed = 0;
const check = (n, c) => { if (!c) { failed++; console.log('FAIL', n); } else console.log('ok  ', n); };
function call(method, url, body, headers) {
  return new Promise(resolve => {
    const res = { headers: {}, statusCode: 200, setHeader(k, v) { this.headers[k] = v; }, end(b) { resolve({ status: this.statusCode, body: b ? JSON.parse(b) : null }); } };
    handler({ method, url, body, headers: headers || {}, query: {} }, res);
  });
}
(async () => {
  let r = await call('GET', '/api/health');
  check('health says admin is set up', r.body.admin === true);
  r = await call('POST', '/api/admin', { password: 'wrong' });
  check('wrong password is 401', r.status === 401 && !r.body.token);
  r = await call('GET', '/api/admin');
  check('stats need a token', r.status === 401);
  r = await call('GET', '/api/admin', null, { authorization: 'Bearer abc.def' });
  check('forged token rejected', r.status === 401);
  r = await call('POST', '/api/admin', { password: 'correct horse' });
  check('right password gives a token', r.status === 200 && typeof r.body.token === 'string');
  const tok = r.body.token;
  r = await call('GET', '/api/admin', null, { authorization: 'Bearer ' + tok });
  check('token opens stats', r.status === 200 && r.body.schemes >= 50 && r.body.categories && Object.keys(r.body.categories).length === 8);
  const bad = tok.slice(0, -2) + (tok.endsWith('A') ? 'BB' : 'AA');
  r = await call('GET', '/api/admin', null, { authorization: 'Bearer ' + bad });
  check('tampered token rejected', r.status === 401);
  console.log(failed ? failed + ' failed' : 'All admin tests passed');
  process.exit(failed ? 1 : 0);
})();
