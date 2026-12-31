// Scio — boîte aux lettres entre potes (Cloudflare Worker + base D1 liée sous le nom DB).
// Ne stocke que : un pseudo, la liste de potes, et des identifiants de micas.
// Commentaires publics sous les micas : texte court, filtré (mots bannis, liens, coordonnées),
// limité par jour, masqué après 3 signalements. Les tables se créent toutes seules.

const ORIGINS = ['https://greenvictorious.github.io'];
const ALPHA = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // sans 0/O/1/I/L
const CODE_RE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{8}$/;
const MICA_RE = /^[km]\d{1,6}$/;
const DAY = 86400000;
const LIM = { hello: 20, add: 30, send: 100, friends: 200, inbox: 200, comment: 30, commentMica: 5, report: 50, read: 3000 };
const C_MIN = 2, C_MAX = 280, C_HIDE = 3, C_PAGE = 60;
const MSG_TTL = 60 * DAY;

const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, th TEXT NOT NULL, n TEXT NOT NULL, c INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS friends (a TEXT NOT NULL, b TEXT NOT NULL, t INTEGER NOT NULL, PRIMARY KEY (a, b))',
  'CREATE TABLE IF NOT EXISTS inbox (id TEXT PRIMARY KEY, dest TEXT NOT NULL, f TEXT NOT NULL, m TEXT NOT NULL, t INTEGER NOT NULL)',
  'CREATE INDEX IF NOT EXISTS inbox_dest ON inbox (dest, t)',
  'CREATE TABLE IF NOT EXISTS rl (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS comments (id TEXT PRIMARY KEY, m TEXT NOT NULL, u TEXT NOT NULL, x TEXT NOT NULL, t INTEGER NOT NULL, r INTEGER NOT NULL DEFAULT 0)',
  'CREATE INDEX IF NOT EXISTS comments_m ON comments (m, t)',
  'CREATE INDEX IF NOT EXISTS comments_u ON comments (u, t)',
  'CREATE TABLE IF NOT EXISTS creports (c TEXT NOT NULL, u TEXT NOT NULL, PRIMARY KEY (c, u))',
];

/* --- modération (même logique que dans l'app, mais c'est celle-ci qui fait foi) --- */
// Mots et racines bannis, écrits sans accents. BAN_SUB : cherchés partout (même « c.o.n.n.a.r.d ») ;
// BAN_WORD : seulement comme mot entier (trop courts ou présents dans des mots innocents).
const BAN_SUB = ['connard', 'connass', 'encule', 'salope', 'salaud', 'putain', 'enfoire', 'fils de pute',
  'couille', 'tarlouze', 'bougnoul', 'youpin', 'chinetoque', 'bamboula', 'negre', 'nigger', 'nigga', 'faggot',
  'motherfuck', 'fuck', 'bitch', 'asshole', 'whore', 'porno', 'branlette', 'branleur', 'sieg heil', 'heil hitler',
  'ta gueule', 'nique ta', 'niquer', 'tue toi', 'suicide toi', 'creve sale', 'sale arabe', 'sale juif', 'sale noir',
  'sale blanc', 'sale pd', 'je vais te tuer', 'merdeux'];
const BAN_WORD = ['pute', 'putes', 'pd', 'pds', 'pede', 'pedes', 'pedale', 'tapette', 'gouine', 'gouines', 'travelo',
  'fdp', 'ntm', 'tg', 'nique', 'bite', 'bites', 'chatte', 'baiseur', 'suce', 'sucer', 'merde', 'merdes', 'abruti',
  'abrutie', 'debile', 'debiles', 'conne', 'connes', 'bicot', 'bicots', 'negro', 'negros', 'cunt', 'shit', 'fag', 'fags',
  'slut', 'porn', 'kys'];
const LEET = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '$': 's', '€': 'e', '!': 'i' };
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[013457@$€!]/g, (c) => LEET[c]).replace(/(.)\1{2,}/g, '$1');
const LINK_RE = /(https?:|www\.|\b[a-z0-9-]{2,}\s*(\.|\(point\)|\[dot\])\s*(com|fr|net|org|io|be|ch|ca|ly|gg|me|xyz|info|co)\b)/i;
const MAIL_RE = /[a-z0-9._%+-]+\s*(@|\(at\)|\[at\])\s*[a-z0-9-]+\s*\.\s*[a-z]{2,}/i;
const PHONE_RE = /(?:\+|\b0)\d(?:[\s.\-]?\d){7,}/;
function badText(raw) {
  if (LINK_RE.test(raw)) return 'liens interdits';
  if (MAIL_RE.test(raw) || PHONE_RE.test(raw)) return 'pas de coordonnées';
  const n = norm(raw), words = n.split(/[^a-z]+/).filter(Boolean), set = new Set(words);
  // lettres isolées recollées (« c o n n a r d », « p.u.t.e ») ; on ne recolle jamais des mots entiers
  const runs = [];
  let cur = '';
  for (const w of words) { if (w.length === 1) cur += w; else { if (cur.length > 2) runs.push(cur); cur = ''; } }
  if (cur.length > 2) runs.push(cur);
  for (const r of runs) set.add(r);
  const flat = ' ' + words.join(' ') + ' ' + runs.join(' ') + ' ';
  for (const w of BAN_WORD) if (set.has(w)) return 'mot interdit';
  for (const b of BAN_SUB) if (flat.includes(b)) return 'mot interdit';
  return '';
}
const cleanComment = (v) => (typeof v === 'string' ? v : '').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, '')
  .replace(/\n{3,}/g, '\n\n').trim();
const shownName = (n) => (badText(n || '') ? 'Un lecteur' : n || 'Un lecteur');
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

  const cm = /^\/v1\/c\/([km]\d{1,6})$/.exec(pathname);
  if (M === 'GET' && cm) {
    if (!(await rate(db, 'read', req.headers.get('CF-Connecting-IP') || '?', LIM.read))) throw new HttpError(429, "trop d'essais");
    let uid = '';
    if (req.headers.get('Authorization')) { try { uid = (await auth(req, db)).id; } catch { /* lecture anonyme */ } }
    const r = await db.prepare('SELECT c.id, c.u, c.x, c.t, COALESCE(u.n, \'Un lecteur\') AS n FROM comments c LEFT JOIN users u ON u.id = c.u WHERE c.m = ?1 AND c.r < ?2 ORDER BY c.t DESC LIMIT ?3')
      .bind(cm[1], C_HIDE, C_PAGE).all();
    return r.results.map((c) => ({ id: c.id, n: shownName(c.n), x: c.x, t: c.t, mine: c.u === uid }));
  }

  const me = await auth(req, db);

  if (M === 'POST' && cm) {
    const x = cleanComment((await body(req)).x);
    if (x.length < C_MIN || x.length > C_MAX) throw new HttpError(400, 'longueur');
    const why = badText(x);
    if (why) throw new HttpError(422, why);
    if (!(await rate(db, 'comment', me.id, LIM.comment))) throw new HttpError(429, "trop de commentaires aujourd'hui");
    if (!(await rate(db, 'cm', me.id + cm[1], LIM.commentMica))) throw new HttpError(429, 'assez pour cette mica aujourd\'hui');
    const last = await db.prepare('SELECT x FROM comments WHERE u = ?1 ORDER BY t DESC LIMIT 1').bind(me.id).first();
    if (last && last.x === x) throw new HttpError(409, 'déjà publié');
    const id = Date.now().toString(36) + b64u(crypto.getRandomValues(new Uint8Array(6)));
    const t = Date.now();
    await db.prepare('INSERT INTO comments (id, m, u, x, t) VALUES (?1, ?2, ?3, ?4, ?5)').bind(id, cm[1], me.id, x, t).run();
    return { id, n: shownName(me.n), x, t, mine: true };
  }

  const cid = /^\/v1\/comment\/([0-9a-zA-Z_-]{1,40})(\/report)?$/.exec(pathname);
  if (M === 'DELETE' && cid && !cid[2]) {
    await db.prepare('DELETE FROM comments WHERE id = ?1 AND u = ?2').bind(cid[1], me.id).run();
    return { ok: true };
  }
  if (M === 'POST' && cid && cid[2]) {
    if (!(await rate(db, 'report', me.id, LIM.report))) throw new HttpError(429, "trop de signalements aujourd'hui");
    const c = await db.prepare('SELECT u FROM comments WHERE id = ?1').bind(cid[1]).first();
    if (!c) return { ok: true };
    if (c.u === me.id) throw new HttpError(400, 'soi');
    const r = await db.prepare('INSERT OR IGNORE INTO creports (c, u) VALUES (?1, ?2)').bind(cid[1], me.id).run();
    if (r.meta.changes === 1) await db.prepare('UPDATE comments SET r = r + 1 WHERE id = ?1').bind(cid[1]).run();
    return { ok: true };
  }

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
      db.prepare('DELETE FROM creports WHERE u = ?1 OR c IN (SELECT id FROM comments WHERE u = ?1)').bind(me.id),
      db.prepare('DELETE FROM comments WHERE u = ?1').bind(me.id),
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
          db.prepare('DELETE FROM creports WHERE c NOT IN (SELECT id FROM comments)'),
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
