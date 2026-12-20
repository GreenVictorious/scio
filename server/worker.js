// Scio — boîte aux lettres entre potes (Cloudflare Worker + base D1 liée sous le nom DB).
// Ne stocke que : un pseudo, la liste de potes, et des identifiants de micas.
// Aucun texte libre n'est relayé entre utilisateurs. Les tables se créent toutes seules.

const ORIGINS = ['https://greenvictorious.github.io'];
const ALPHA = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // sans 0/O/1/I/L
const CODE_RE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{8}$/;
const MICA_RE = /^[km]\d{1,6}$/;
const DAY = 86400000;
const LIM = { hello: 20, add: 30, send: 100, friends: 200, inbox: 200 };
const MSG_TTL = 60 * DAY;

const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, th TEXT NOT NULL, n TEXT NOT NULL, c INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS friends (a TEXT NOT NULL, b TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (a, b))',
  'CREATE TABLE IF NOT EXISTS inbox (id TEXT PRIMARY KEY, dest TEXT NOT NULL, f TEXT NOT NULL, m TEXT NOT NULL, t INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS inbox_dest ON inbox (dest, t)',
  'CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)',
];
let ready = null;

class HttpError extends Error {
  constructor(status, msg) { super(msg); this.status = status; }
}

const enc = new TextEncoder();
const hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const b64u = (b) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const randCode = () => [...crypto.getRandomValues(new Uint8Array(8))].map((x) => ALPHA[x % ALPHA.length]).join('');
const safeEq = (a, b) => {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
};
const cleanName = (v) => {
  const s = typeof v === 'string' ? v : '';
  const n = s.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, '').trim().slice(0, 24);
  return n || 'Un pote';
};

function cors(req, env) {
  const o = req.headers.get('Origin') || '';
  const allowed = env.ORIGINS ? String(env.ORIGINS).split(',').map((s) => s.trim()) : ORIGINS;
  const h = { 'Vary': 'Origin', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
  if (allowed.includes(o)) {
    h['Access-Control-Allow-Origin'] = o;
    h['Access-Control-Allow-Headers'] = 'Authorization, Content-Type';
    h['Access-Control-Allow-Methods'] = 'GET, POST, DELETE';
    h['Access-Control-Max-Age'] = '86400';
  }
  return h;
}

// Compteur par jour ; false si la limite est dépassée.
async function rate(db, kind, key, max) {
  const k = kind + ':' + key + ':' + Math.floor(Date.now() / DAY);
  const r = await db.prepare('INSERT INTO rl (k, n, exp) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n')
    .bind(k, Date.now() + 2 * DAY).first();
  return r.n <= max;
}

async function auth(req, db) {
  const m = /^Bearer ([0-9A-Z]{8})\.([A-Za-z0-9_-]{43})$/.exec(req.headers.get('Authorization') || '');
  if (!m) throw new HttpError(401, 'auth');
  const u = await db.prepare('SELECT id, th, n FROM users WHERE id = ?1').bind(m[1]).first();
  if (!u || !safeEq(u.th, await sha(m[2]))) throw new HttpError(401, 'auth');
  return u;
}

async function body(req) {
  const t = await req.text();
  if (t.length > 4096) throw new HttpError(413, 'trop gros');
  try {
    const j = JSON.parse(t || '{}');
    if (j && typeof j === 'object' && !Array.isArray(j)) return j;
  } catch { /* plus bas */ }
  throw new HttpError(400, 'json');
}

async function route(req, db) {
  const { pathname } = new URL(req.url);
  const M = req.method;

  if (M === 'GET' && pathname === '/') return { ok: true, app: 'scio' };

  if (M === 'POST' && pathname === '/v1/hello') {
    const b = await body(req);
    if (!(await rate(db, 'hello', req.headers.get('CF-Connecting-IP') || '?', LIM.hello))) throw new HttpError(429, "trop d'essais");
    const tok = b64u(crypto.getRandomValues(new Uint8Array(32)));
    const th = await sha(tok), n = cleanName(b.n);
    for (let i = 0; i < 8; i++) {
      const id = randCode();
      const r = await db.prepare('INSERT OR IGNORE INTO users (id, th, n, c) VALUES (?1, ?2, ?3, ?4)').bind(id, th, n, Date.now()).run();
      if (r.meta.changes === 1) return { id, tok, n };
    }
    throw new HttpError(503, 'réessaie');
  }

  const me = await auth(req, db);

  if (M === 'POST' && pathname === '/v1/name') {
    const n = cleanName((await body(req)).n);
    await db.prepare('UPDATE users SET n = ?1 WHERE id = ?2').bind(n, me.id).run();
    return { n };
  }

  if (M === 'GET' && pathname === '/v1/friends') {
    const r = await db.prepare('SELECT u.id, u.n FROM friends f JOIN users u ON u.id = f.b WHERE f.a = ?1 ORDER BY f.t LIMIT ?2')
      .bind(me.id, LIM.friends).all();
    return r.results;
  }

  if (M === 'POST' && pathname === '/v1/friends') {
    const b = await body(req);
    const code = typeof b.code === 'string' ? b.code.toUpperCase().replace(/[^0-9A-Z]/g, '') : '';
    if (!(await rate(db, 'add', me.id, LIM.add))) throw new HttpError(429, "trop d'essais");
    if (!CODE_RE.test(code)) throw new HttpError(400, 'code');
    if (code === me.id) throw new HttpError(400, 'soi');
    const other = await db.prepare('SELECT id, n FROM users WHERE id = ?1').bind(code).first();
    if (!other) throw new HttpError(404, 'code inconnu');
    const c = await db.prepare('SELECT COUNT(*) AS c FROM friends WHERE a = ?1').bind(me.id).first();
    if (c.c >= LIM.friends) throw new HttpError(409, 'trop de potes');
    const t = Date.now();
    await db.batch([
      db.prepare('INSERT OR IGNORE INTO friends (a, b, t) VALUES (?1, ?2, ?3)').bind(me.id, code, t),
      db.prepare('INSERT OR IGNORE INTO friends (a, b, t) VALUES (?1, ?2, ?3)').bind(code, me.id, t),
    ]);
    return { id: other.id, n: other.n };
  }

  const del = /^\/v1\/friends\/([0-9A-Z]{8})$/.exec(pathname);
  if (M === 'DELETE' && del) {
    await db.prepare('DELETE FROM friends WHERE (a = ?1 AND b = ?2) OR (a = ?2 AND b = ?1)').bind(me.id, del[1]).run();
    return { ok: true };
  }

  if (M === 'POST' && pathname === '/v1/send') {
    const b = await body(req);
    const m = typeof b.m === 'string' ? b.m : '';
    const to = Array.isArray(b.to) ? [...new Set(b.to)].slice(0, 20) : [];
    if (!MICA_RE.test(m) || !to.length || !to.every((x) => typeof x === 'string' && CODE_RE.test(x))) throw new HttpError(400, 'requête');
    let sent = 0;
    for (const id of to) {
      const fr = await db.prepare('SELECT 1 AS ok FROM friends WHERE a = ?1 AND b = ?2').bind(me.id, id).first();
      if (!fr) continue;
      if (!(await rate(db, 'send', me.id, LIM.send))) throw new HttpError(429, "trop d'envois aujourd'hui");
      const c = await db.prepare('SELECT COUNT(*) AS c FROM inbox WHERE dest = ?1').bind(id).first();
      if (c.c >= LIM.inbox) continue;
      const mid = Date.now().toString(36) + b64u(crypto.getRandomValues(new Uint8Array(6)));
      await db.prepare('INSERT INTO inbox (id, dest, f, m, t) VALUES (?1, ?2, ?3, ?4, ?5)').bind(mid, id, me.id, m, Date.now()).run();
      sent++;
    }
    return { sent };
  }

  if (M === 'GET' && pathname === '/v1/inbox') {
    const r = await db.prepare('SELECT i.id, i.f, COALESCE(u.n, \'Un pote\') AS n, i.m, i.t FROM inbox i LEFT JOIN users u ON u.id = i.f WHERE i.dest = ?1 ORDER BY i.t LIMIT 100')
      .bind(me.id).all();
    return r.results;
  }

  if (M === 'POST' && pathname === '/v1/inbox/ack') {
    const b = await body(req);
    const ids = (Array.isArray(b.ids) ? b.ids.slice(0, 100) : []).filter((x) => typeof x === 'string' && /^[0-9a-zA-Z_-]{1,40}$/.test(x));
    if (ids.length) await db.batch(ids.map((x) => db.prepare('DELETE FROM inbox WHERE id = ?1 AND dest = ?2').bind(x, me.id)));
    return { ok: true };
  }

  if (M === 'DELETE' && pathname === '/v1/me') {
    await db.batch([
      db.prepare('DELETE FROM friends WHERE a = ?1 OR b = ?1').bind(me.id),
      db.prepare('DELETE FROM inbox WHERE dest = ?1 OR f = ?1').bind(me.id),
      db.prepare('DELETE FROM users WHERE id = ?1').bind(me.id),
    ]);
    return { ok: true };
  }

  throw new HttpError(404, 'introuvable');
}

export default {
  async fetch(req, env, ctx) {
    const h = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    try {
      if (!env.DB) throw new HttpError(500, 'base DB non liée');
      const db = env.DB;
      ready = ready || db.batch(SCHEMA.map((s) => db.prepare(s))).catch((e) => { ready = null; throw e; });
      await ready;
      if (Math.random() < 0.02) {
        ctx.waitUntil(db.batch([
          db.prepare('DELETE FROM rl WHERE exp < ?1').bind(Date.now()),
          db.prepare('DELETE FROM inbox WHERE t < ?1').bind(Date.now() - MSG_TTL),
        ]).catch(() => {}));
      }
      return Response.json(await route(req, db), { headers: h });
    } catch (e) {
      const s = e instanceof HttpError ? e.status : 500;
      if (s === 500) console.error(e);
      return Response.json({ error: e instanceof HttpError ? e.message : 'erreur' }, { status: s, headers: h });
    }
  },
};
