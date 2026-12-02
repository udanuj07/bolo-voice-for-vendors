// Bolo backend: one serverless function behind /api/*.
//   GET  /api/health               service status and whether durable storage is on
//   POST /api/parse                {text}            -> parsed ledger entries
//   POST /api/schemes              {profile}         -> matching government schemes
//   PUT  /api/sync                 {code, entries, profile}  -> cloud backup
//   GET  /api/sync?code=...        -> restore a backup
//   POST /api/admin {password}     -> admin token (needs ADMIN_PASSWORD env var); GET with Bearer token -> stats
//   GET  /api/statement?id=...     -> lender-facing income statement (HTML, or &format=json)
// Storage is Upstash Redis (Vercel Marketplace) when its env vars exist. Without it,
// parse and schemes still work and backup endpoints answer 503 instead of pretending to save.
const crypto = require('crypto');
const Parser = require('../src/parser.js');
const Schemes = require('../src/schemes.js');

const VERSION = '2.0.0';
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const DURABLE = !!(URL_ && TOKEN);
const TTL = 60 * 60 * 24 * 365;
const MAX_BODY = 400 * 1024;

async function redis(cmd) {
  const r = await fetch(URL_, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmd)
  });
  if (!r.ok) throw new Error('store ' + r.status);
  return (await r.json()).result;
}

const shareId = code => crypto.createHash('sha256').update('bolo-share:' + code).digest('hex').slice(0, 16);
const okCode = c => typeof c === 'string' && /^[a-z0-9]{16,40}$/.test(c);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const inr = n => '₹' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.round(n));

function cleanEntries(list) {
  if (!Array.isArray(list)) return [];
  return list.slice(0, 5000).map(e => ({
    id: String(e.id || '').slice(0, 40),
    day: /^\d{4}-\d{2}-\d{2}$/.test(e.day) ? e.day : null,
    ts: Number.isFinite(+e.ts) ? +e.ts : 0,
    type: e.type === 'expense' ? 'expense' : 'sale',
    item: String(e.item || '—').slice(0, 60),
    qty: e.qty == null || e.qty === '' || !isFinite(+e.qty) ? null : +e.qty,
    unit: String(e.unit || '').slice(0, 12),
    amount: Math.max(0, Math.min(1e9, +e.amount || 0)),
    sample: !!e.sample,
    ok: e.ok === true ? true : e.ok === false ? false : null
  })).filter(e => e.day && e.amount > 0);
}

function statementOf(entries) {
  const real = entries.filter(e => !e.sample);
  if (!real.length) return null;
  const days = [...new Set(real.map(e => e.day))].sort();
  let sales = 0, expenses = 0;
  real.forEach(e => { if (e.type === 'sale') sales += e.amount; else expenses += e.amount; });
  const profit = sales - expenses, avg = profit / days.length;
  const checked = real.filter(e => e.ok !== null);
  return {
    from: days[0], to: days[days.length - 1], days: days.length, entries: real.length,
    sales, expenses, profit, avgPerDay: avg, monthlyEstimate: avg * 26,
    accuracy: checked.length ? Math.round(100 * checked.filter(e => e.ok).length / checked.length) : null,
    updated: new Date().toISOString()
  };
}

function statementPage(s) {
  const row = (k, v) => `<div class="r"><span>${k}</span><b>${v}</b></div>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Income statement · Bolo</title>
<style>:root{color-scheme:light dark}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;background:#f5f5f7;color:#1d1d1f;padding:32px 16px}
@media(prefers-color-scheme:dark){body{background:#000;color:#f5f5f7}.c{background:#1c1c1e!important}.r{border-color:#2c2c2e!important}small{color:#98989d!important}}
.c{max-width:520px;margin:0 auto;background:#fff;border-radius:24px;padding:28px;box-shadow:0 1px 3px rgba(0,0,0,.06)}
h1{font-size:28px;letter-spacing:-.02em;margin:0 0 4px}small{color:#6e6e73}.big{font-size:44px;font-weight:700;letter-spacing:-.03em;margin:18px 0 2px}
.r{display:flex;justify-content:space-between;padding:12px 0;border-top:1px solid #e5e5ea}.r b{font-variant-numeric:tabular-nums}</style></head><body><div class="c">
<h1>Income statement</h1><small>Self-declared by the vendor from voice records. Not audited.</small>
<div class="big">${inr(s.monthlyEstimate)}</div><small>Estimated monthly profit (26 working days)</small><div style="height:14px"></div>
${row('Period', esc(s.from) + ' to ' + esc(s.to))}${row('Days with records', s.days)}${row('Total sales', inr(s.sales))}${row('Total expenses', inr(s.expenses))}${row('Net profit', inr(s.profit))}${row('Average profit per day', inr(s.avgPerDay))}${row('Entries', s.entries)}${s.accuracy === null ? '' : row('Entries checked correct by vendor', s.accuracy + '%')}
<p><small>Generated by Bolo · last updated ${esc(s.updated.slice(0, 10))}</small></p></div></body></html>`;
}

function send(res, code, body, type) {
  res.statusCode = code;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (type) { res.setHeader('Content-Type', type); res.end(body); return; }
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') { try { return JSON.parse(req.body); } catch (e) { return {}; } }
  return await new Promise(resolve => {
    let n = 0, buf = '';
    req.on('data', c => { n += c.length; if (n <= MAX_BODY) buf += c; });
    req.on('end', () => { try { resolve(JSON.parse(buf || '{}')); } catch (e) { resolve({}); } });
    req.on('error', () => resolve({}));
  });
}

// ---- admin login: password in ADMIN_PASSWORD env var, signed 8-hour token, nothing stored ----
const ADMIN_PW = process.env.ADMIN_PASSWORD || '';
const ADMIN_ID = String(process.env.ADMIN_ID || '').trim().toLowerCase();
const ADMIN_KEY = process.env.ADMIN_SECRET || ADMIN_PW;
const sign = s => crypto.createHmac('sha256', ADMIN_KEY).update(s).digest('base64url');
function makeToken() { const p = Buffer.from(JSON.stringify({ r: 'admin', exp: Date.now() + 8 * 3600 * 1000 })).toString('base64url'); return p + '.' + sign(p); }
function checkToken(tok) {
  if (!ADMIN_PW || typeof tok !== 'string' || !tok.includes('.')) return false;
  const [p, s] = tok.split('.'); const e = sign(p);
  if (!s || s.length !== e.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(e))) return false;
  try { return JSON.parse(Buffer.from(p, 'base64url').toString()).exp > Date.now(); } catch (x) { return false; }
}
function samePw(a) {
  const x = crypto.createHash('sha256').update(String(a)).digest(), y = crypto.createHash('sha256').update(ADMIN_PW).digest();
  return crypto.timingSafeEqual(x, y);
}

async function handler(req, res) {
  if (req.method === 'OPTIONS') return send(res, 204, '', 'text/plain');
  const u = new URL(req.url, 'http://x');
  const route = (req.query && req.query.route) || u.searchParams.get('route') || u.pathname.replace(/^\/api\/?/, '').split('/')[0] || 'health';
  const q = k => (req.query && req.query[k]) || u.searchParams.get(k);
  try {
    if (route === 'health') {
      return send(res, 200, { ok: true, service: 'bolo', version: VERSION, storage: DURABLE ? 'durable' : 'none', schemes: Schemes.SCHEMES.length, admin: !!ADMIN_PW, time: new Date().toISOString() });
    }
    if (route === 'admin') {
      if (!ADMIN_PW) return send(res, 503, { error: 'Admin login is not set up on this server yet.', configured: false });
      if (req.method === 'POST') {
        const b = await readBody(req);
        const idOk = !ADMIN_ID || String(b.id || '').trim().toLowerCase() === ADMIN_ID;
        if (!b.password || !samePw(b.password) || !idOk) { await new Promise(r => setTimeout(r, 700)); return send(res, 401, { error: 'Wrong admin ID or password.' }); }
        return send(res, 200, { ok: true, token: makeToken(), expiresInHours: 8 });
      }
      const auth = String(req.headers.authorization || '').replace(/^Bearer\s+/i, '');
      if (!checkToken(auth)) return send(res, 401, { error: 'Sign in again.' });
      const cats = {}; Schemes.SCHEMES.forEach(s => { cats[s.c] = (cats[s.c] || 0) + 1; });
      let backups = null;
      if (DURABLE) { try { backups = await redis(['DBSIZE']); } catch (e) { backups = null; } }
      return send(res, 200, { ok: true, version: VERSION, storage: DURABLE ? 'durable' : 'none', schemes: Schemes.SCHEMES.length, categories: cats, storedKeys: backups, node: process.version, time: new Date().toISOString() });
    }
    if (route === 'parse') {
      if (req.method !== 'POST') return send(res, 405, { error: 'Use POST with {"text": "..."}' });
      const b = await readBody(req);
      const text = String(b.text || '').slice(0, 1000);
      if (!text.trim()) return send(res, 400, { error: 'text is required' });
      return send(res, 200, Parser.parse(text));
    }
    if (route === 'schemes') {
      if (req.method !== 'POST') return send(res, 405, { error: 'Use POST with {"profile": {...}}' });
      const b = await readBody(req);
      const profile = Schemes.normaliseProfile(b.profile);
      const matches = Schemes.match(profile).map(({ s, r }) => ({
        name: s.n, nameHindi: s.nh, category: s.c, level: r[0] === 2 ? 'likely' : 'check', why: r[1], whyHindi: r[2], benefit: s.b, benefitHindi: s.bh, documents: s.d, applyAt: s.w
      }));
      return send(res, 200, { profile, count: matches.length, matches, disclaimer: 'Indicative only. Confirm at a CSC, bank or the official portal.' });
    }
    if (route === 'sync') {
      if (!DURABLE) return send(res, 503, { error: 'Backup storage is not enabled on this server yet.', storage: 'none' });
      if (req.method === 'GET') {
        const code = q('code');
        if (!okCode(code)) return send(res, 400, { error: 'Invalid code' });
        const raw = await redis(['GET', 'bolo:v:' + code]);
        if (!raw) return send(res, 404, { error: 'No backup found for this code' });
        return send(res, 200, JSON.parse(raw));
      }
      if (req.method === 'PUT' || req.method === 'POST') {
        const b = await readBody(req);
        if (!okCode(b.code)) return send(res, 400, { error: 'Invalid code' });
        const entries = cleanEntries(b.entries);
        const profile = Schemes.normaliseProfile(b.profile);
        const doc = { entries, profile, savedAt: new Date().toISOString() };
        const json = JSON.stringify(doc);
        if (json.length > MAX_BODY) return send(res, 413, { error: 'Too large' });
        await redis(['SET', 'bolo:v:' + b.code, json, 'EX', TTL]);
        const st = statementOf(entries);
        const sid = shareId(b.code);
        if (st) await redis(['SET', 'bolo:s:' + sid, JSON.stringify(st), 'EX', TTL]);
        else await redis(['DEL', 'bolo:s:' + sid]);
        return send(res, 200, { ok: true, savedAt: doc.savedAt, entries: entries.length, shareId: st ? sid : null });
      }
      return send(res, 405, { error: 'Method not allowed' });
    }
    if (route === 'statement') {
      if (!DURABLE) return send(res, 503, { error: 'Storage not enabled' });
      const id = q('id');
      if (!/^[a-f0-9]{16}$/.test(id || '')) return send(res, 400, { error: 'Invalid id' });
      const raw = await redis(['GET', 'bolo:s:' + id]);
      if (!raw) return send(res, 404, { error: 'Statement not found. Ask the vendor to back up again.' });
      const s = JSON.parse(raw);
      if (q('format') === 'json') return send(res, 200, s);
      return send(res, 200, statementPage(s), 'text/html; charset=utf-8');
    }
    return send(res, 404, { error: 'Unknown route', routes: ['health', 'parse', 'schemes', 'admin', 'sync', 'statement'] });
  } catch (e) {
    console.error('bolo api error:', e && e.message);
    return send(res, 500, { error: 'Server error' });
  }
}

module.exports = handler;
module.exports._internal = { cleanEntries, statementOf, shareId, okCode };
