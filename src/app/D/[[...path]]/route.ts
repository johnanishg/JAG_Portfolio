// /D: passes every request through to the private "D" Python app on the cPanel server, so it
// opens at johnanishg.innvosols.com/D. That app keeps its own password and serves its own
// files; nothing of it is stored in this repository.
//
// In cPanel the app is set up at johnanishg.innvosols.com/D, but that name points to this
// Worker, so the request is sent to the cPanel server's address (D_ORIGIN_HOST in
// wrangler.jsonc, a DNS-only record such as mail.innvosols.com) while still asking for
// johnanishg.innvosols.com. This site never uses a trailing slash, so the app's /D/ is
// shown here as /D, and its redirects and login cookie are adjusted to match.

export const dynamic = "force-dynamic";

const PUBLIC_BASE = "/D";
const FALLBACK_ORIGIN_HOST = "mail.innvosols.com";
const COOKIE = "ascii_art"; // the app's login cookie; no other cookie is passed on
const HOP = "x-d-proxy-hop"; // marks our own requests, so a request that comes back here stops
const WAIT_MS = 10000;

// Request headers the app uses. Everything else stays here.
const PASS_ON = ["accept", "content-type", "range", "if-range", "if-none-match", "user-agent"];
// Response headers that describe the connection to the app rather than the reply itself.
const DROP = new Set([
  "connection", "keep-alive", "transfer-encoding", "set-cookie", "location",
  "server", "alt-svc", "nel", "report-to", "x-powered-by",
]);

type Way = { name: string; url: (host: string, origin: string, path: string) => string; init: (host: string, origin: string) => RequestInit };

// Ways of reaching the app, tried in order until one answers; the one that works is remembered.
const WAYS: Way[] = [
  {
    name: "https-www-override",
    url: (host, _origin, path) => `https://www.${host}${path}`,
    init: (_host, origin) => ({ cf: { resolveOverride: origin } }) as RequestInit,
  },
  {
    name: "http-www-override",
    url: (host, _origin, path) => `http://www.${host}${path}`,
    init: (_host, origin) => ({ cf: { resolveOverride: origin } }) as RequestInit,
  },
  {
    name: "https-www-host",
    url: (_host, origin, path) => `https://${origin}${path}`,
    init: (host) => ({ headers: { host: `www.${host}` } }),
  },
  {
    name: "http-www-host",
    url: (_host, origin, path) => `http://${origin}${path}`,
    init: (host) => ({ headers: { host: `www.${host}` } }),
  },
  {
    name: "https-override",
    url: (host, _origin, path) => `https://${host}${path}`,
    init: (_host, origin) => ({ cf: { resolveOverride: origin } }) as RequestInit,
  },
];
let known: number | null = null;

// /D -> /D/, /D/media -> /D/media
function upstreamPath(request: URL): string {
  const rest = request.pathname.slice(PUBLIC_BASE.length).replace(/^\/+/, "");
  return `${PUBLIC_BASE}/${rest}${request.search}`;
}

// /D/ -> /D, /D/x -> /D/x; anything else -> /D
function publicPath(location: string, from: string): string {
  const to = new URL(location, from);
  const base = `${PUBLIC_BASE}/`;
  if (!to.pathname.startsWith(base)) return PUBLIC_BASE;
  const rest = to.pathname.slice(base.length);
  return (rest ? `${PUBLIC_BASE}/${rest}` : PUBLIC_BASE) + to.search;
}

function onlyAppCookie(header: string | null): string | null {
  if (!header) return null;
  const mine = header.split(/;\s*/).filter((c) => c.startsWith(`${COOKIE}=`));
  return mine.length ? mine.join("; ") : null;
}

function unavailable(tried: string): Response {
  return new Response("This page isn't available right now.", {
    status: 502,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow, noarchive",
      "x-d-tried": tried,
    },
  });
}

async function attempt(way: Way, host: string, origin: string, path: string, request: Request, body: ArrayBuffer | undefined) {
  const base = way.init(host, origin);
  const headers = new Headers(base.headers);
  for (const name of PASS_ON) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const cookie = onlyAppCookie(request.headers.get("cookie"));
  if (cookie) headers.set("cookie", cookie);
  headers.set("x-forwarded-proto", "https");
  headers.set(HOP, "1");

  const url = way.url(host, origin, path);
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), WAIT_MS);
  try {
    const reply = await fetch(url, { ...base, method: request.method, headers, body, redirect: "manual", signal: stop.signal });
    // Every reply from the app carries this header; anything else reached something other than the app.
    const to = reply.headers.get("location");
    return { reply: reply.headers.has("x-robots-tag") ? reply : null, url, status: `${reply.status}${to ? ">" + to : ""}${reply.headers.get("server") ? "/" + reply.headers.get("server") : ""}` };
  } catch (e) {
    return { reply: null, url, status: e instanceof Error ? e.name : "error" };
  } finally {
    clearTimeout(timer);
  }
}

async function proxy(request: Request): Promise<Response> {
  if (request.headers.get(HOP)) return new Response("loop", { status: 508 });

  const host = new URL(request.url).host;
  const origin = process.env.D_ORIGIN_HOST || FALLBACK_ORIGIN_HOST;
  const path = upstreamPath(new URL(request.url));
  const body = request.method === "POST" ? await request.arrayBuffer() : undefined;

  const order = known === null ? WAYS.map((_, i) => i) : [known, ...WAYS.map((_, i) => i).filter((i) => i !== known)];
  const tried: string[] = [];
  let found: { reply: Response; url: string } | null = null;
  for (const i of order) {
    const result = await attempt(WAYS[i], host, origin, path, request, body);
    tried.push(`${WAYS[i].name}=${result.status}`);
    if (result.reply) {
      known = i;
      found = { reply: result.reply, url: result.url };
      break;
    }
  }
  if (!found) return unavailable(tried.join(", "));
  const { reply, url } = found;

  const out = new Headers();
  reply.headers.forEach((value, name) => {
    if (!DROP.has(name) && !name.startsWith("cf-")) out.set(name, value);
  });
  // fetch() has already decoded a compressed body, so its size and encoding no longer apply.
  if (out.has("content-encoding")) {
    out.delete("content-encoding");
    out.delete("content-length");
  }
  const location = reply.headers.get("location");
  if (location) out.set("location", publicPath(location, url));
  for (const c of reply.headers.getSetCookie()) {
    out.append("set-cookie", c.replace(/;\s*Path=[^;]*/i, `; Path=${PUBLIC_BASE}`));
  }
  out.set("x-d-tried", tried.join(", "));

  const empty = request.method === "HEAD" || [204, 304].includes(reply.status);
  return new Response(empty ? null : reply.body, { status: reply.status, headers: out });
}

export const GET = proxy;
export const HEAD = proxy;
export const POST = proxy;
