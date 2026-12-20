// Scio — boîte aux lettres entre potes (Deno Deploy + Deno KV).
// Ne stocke que : un pseudo, la liste de potes, et des identifiants de micas.
// Aucun texte libre n'est relayé entre utilisateurs.

const ORIGINS = (Deno.env.get("ORIGINS") ?? "https://greenvictorious.github.io")
  .split(",").map((s) => s.trim()).filter(Boolean);
const kv = await Deno.openKv();

const ALPHA = "23456789ABCDEFGHJKMNPQRSTUVWXYZ"; // sans 0/O/1/I/L
const CODE_RE = /^[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{8}$/;
const MICA_RE = /^[km]\d{1,6}$/;
const DAY = 86_400_000;
const LIM = {
  hello: 20, // inscriptions / IP / jour
  add: 30, // tentatives d'ajout / compte / jour (anti-devinette)
  send: 100, // envois / compte / jour
  friends: 200, // potes max
  inbox: 200, // micas en attente max par boîte
};
const MSG_TTL = 60 * DAY;

type User = { th: string; n: string; c: number };

const enc = new TextEncoder();
const hex = (b: ArrayBuffer) =>
  [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha = async (s: string) => hex(await crypto.subtle.digest("SHA-256", enc.encode(s)));
const b64u = (b: Uint8Array) =>
  btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const randCode = () => {
  const r = crypto.getRandomValues(new Uint8Array(8));
  return [...r].map((x) => ALPHA[x % ALPHA.length]).join("");
};
const safeEq = (a: string, b: string) => {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
};
const cleanName = (v: unknown) => {
  const s = typeof v === "string" ? v : "";
  // eslint-disable-next-line no-control-regex
  const n = s.replace(/[\u0000-\u001f\u007f-\u009f<>]/g, "").trim().slice(0, 24);
  return n || "Un pote";
};

class HttpError extends Error {
  constructor(public status: number, msg: string) {
    super(msg);
  }
}

function cors(req: Request): Record<string, string> {
  const o = req.headers.get("origin") ?? "";
  const h: Record<string, string> = {
    "Vary": "Origin",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (ORIGINS.includes(o)) {
    h["Access-Control-Allow-Origin"] = o;
    h["Access-Control-Allow-Headers"] = "Authorization, Content-Type";
    h["Access-Control-Allow-Methods"] = "GET, POST, DELETE";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

// Compteur par jour ; renvoie false si la limite est dépassée.
async function rate(kind: string, key: string, max: number): Promise<boolean> {
  const k = ["rl", kind, key, Math.floor(Date.now() / DAY)];
  for (let i = 0; i < 5; i++) {
    const cur = await kv.get<number>(k);
    const n = (cur.value ?? 0) + 1;
    if (n > max) return false;
    const r = await kv.atomic().check(cur).set(k, n, { expireIn: 2 * DAY }).commit();
    if (r.ok) return true;
  }
  return false;
}

async function auth(req: Request): Promise<[string, User]> {
  const m = /^Bearer ([0-9A-Z]{8})\.([A-Za-z0-9_-]{43})$/.exec(req.headers.get("authorization") ?? "");
  if (!m) throw new HttpError(401, "auth");
  const u = (await kv.get<User>(["u", m[1]])).value;
  if (!u || !safeEq(u.th, await sha(m[2]))) throw new HttpError(401, "auth");
  return [m[1], u];
}

async function body(req: Request): Promise<Record<string, unknown>> {
  const t = await req.text();
  if (t.length > 4096) throw new HttpError(413, "trop gros");
  try {
    const j = JSON.parse(t || "{}");
    if (j && typeof j === "object" && !Array.isArray(j)) return j;
  } catch { /* plus bas */ }
  throw new HttpError(400, "json");
}

const isFriend = async (a: string, b: string) => (await kv.get(["f", a, b])).value !== null;

async function route(req: Request, ip: string): Promise<unknown> {
  const { pathname } = new URL(req.url);
  const M = req.method;

  if (M === "GET" && pathname === "/") return { ok: true, app: "scio" };

  // Créer une identité (code pote + jeton secret)
  if (M === "POST" && pathname === "/v1/hello") {
    const b = await body(req);
    if (!(await rate("hello", ip, LIM.hello))) throw new HttpError(429, "trop d'essais");
    const tok = b64u(crypto.getRandomValues(new Uint8Array(32)));
    const u: User = { th: await sha(tok), n: cleanName(b.n), c: Date.now() };
    for (let i = 0; i < 8; i++) {
      const id = randCode();
      const r = await kv.atomic().check({ key: ["u", id], versionstamp: null }).set(["u", id], u).commit();
      if (r.ok) return { id, tok, n: u.n };
    }
    throw new HttpError(503, "réessaie");
  }

  const [me, user] = await auth(req);

  if (M === "POST" && pathname === "/v1/name") {
    const b = await body(req);
    user.n = cleanName(b.n);
    await kv.set(["u", me], user);
    return { n: user.n };
  }

  if (M === "GET" && pathname === "/v1/friends") {
    const out: { id: string; n: string }[] = [];
    for await (const e of kv.list({ prefix: ["f", me] }, { limit: LIM.friends })) {
      const id = e.key[2] as string;
      const u = (await kv.get<User>(["u", id])).value;
      if (u) out.push({ id, n: u.n });
    }
    return out;
  }

  if (M === "POST" && pathname === "/v1/friends") {
    const b = await body(req);
    const code = typeof b.code === "string" ? b.code.toUpperCase().replace(/[^0-9A-Z]/g, "") : "";
    if (!(await rate("add", me, LIM.add))) throw new HttpError(429, "trop d'essais");
    if (!CODE_RE.test(code)) throw new HttpError(400, "code");
    if (code === me) throw new HttpError(400, "soi");
    const other = (await kv.get<User>(["u", code])).value;
    if (!other) throw new HttpError(404, "code inconnu");
    let n = 0;
    for await (const _ of kv.list({ prefix: ["f", me] }, { limit: LIM.friends })) n++;
    if (n >= LIM.friends) throw new HttpError(409, "trop de potes");
    const t = Date.now();
    await kv.atomic().set(["f", me, code], t).set(["f", code, me], t).commit();
    return { id: code, n: other.n };
  }

  const del = /^\/v1\/friends\/([0-9A-Z]{8})$/.exec(pathname);
  if (M === "DELETE" && del) {
    await kv.atomic().delete(["f", me, del[1]]).delete(["f", del[1], me]).commit();
    return { ok: true };
  }

  if (M === "POST" && pathname === "/v1/send") {
    const b = await body(req);
    const m = typeof b.m === "string" ? b.m : "";
    const to = Array.isArray(b.to) ? [...new Set(b.to)].slice(0, 20) : [];
    if (!MICA_RE.test(m) || !to.length || !to.every((x) => typeof x === "string" && CODE_RE.test(x))) {
      throw new HttpError(400, "requête");
    }
    let sent = 0;
    for (const id of to as string[]) {
      if (!(await isFriend(me, id))) continue;
      if (!(await rate("send", me, LIM.send))) throw new HttpError(429, "trop d'envois aujourd'hui");
      let n = 0;
      for await (const _ of kv.list({ prefix: ["in", id] }, { limit: LIM.inbox })) n++;
      if (n >= LIM.inbox) continue;
      const mid = Date.now().toString(36) + b64u(crypto.getRandomValues(new Uint8Array(6)));
      await kv.set(["in", id, mid], { f: me, m, t: Date.now() }, { expireIn: MSG_TTL });
      sent++;
    }
    return { sent };
  }

  if (M === "GET" && pathname === "/v1/inbox") {
    const out: { id: string; f: string; n: string; m: string; t: number }[] = [];
    const names = new Map<string, string>();
    for await (const e of kv.list<{ f: string; m: string; t: number }>({ prefix: ["in", me] }, { limit: 100 })) {
      const v = e.value;
      if (!names.has(v.f)) names.set(v.f, (await kv.get<User>(["u", v.f])).value?.n ?? "Un pote");
      out.push({ id: e.key[2] as string, f: v.f, n: names.get(v.f)!, m: v.m, t: v.t });
    }
    return out;
  }

  if (M === "POST" && pathname === "/v1/inbox/ack") {
    const b = await body(req);
    const ids = Array.isArray(b.ids) ? b.ids.slice(0, 100) : [];
    const op = kv.atomic();
    for (const id of ids) if (typeof id === "string" && /^[0-9a-zA-Z_-]{1,40}$/.test(id)) op.delete(["in", me, id]);
    await op.commit();
    return { ok: true };
  }

  // Tout effacer : compte, potes et boîte
  if (M === "DELETE" && pathname === "/v1/me") {
    for await (const e of kv.list({ prefix: ["f", me] })) {
      await kv.atomic().delete(e.key).delete(["f", e.key[2] as string, me]).commit();
    }
    for await (const e of kv.list({ prefix: ["in", me] })) await kv.delete(e.key);
    await kv.delete(["u", me]);
    return { ok: true };
  }

  throw new HttpError(404, "introuvable");
}

export async function handler(req: Request, info: Deno.ServeHandlerInfo): Promise<Response> {
  const h = cors(req);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  const ip = (info.remoteAddr as Deno.NetAddr).hostname ?? "?";
  try {
    const out = await route(req, ip);
    return Response.json(out, { headers: h });
  } catch (e) {
    const s = e instanceof HttpError ? e.status : 500;
    if (s === 500) console.error(e);
    return Response.json({ error: e instanceof HttpError ? e.message : "erreur" }, { status: s, headers: h });
  }
}

if (import.meta.main) Deno.serve(handler);
