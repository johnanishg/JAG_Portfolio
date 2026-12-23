// /D: passes every request through to the private "D" Python app on the cPanel server, so it
// opens at johnanishg.innvosols.com/D. That app keeps its own password and serves its own
// files; nothing of it is stored in this repository.
//
// In cPanel the app is set up at johnanishg.innvosols.com/D, but that name points to this
// Worker. So the request keeps that name and is sent to the address of D_ORIGIN_HOST
// (wrangler.jsonc: a DNS-only record that points at the cPanel server) via cf.resolveOverride.
// This site never uses a trailing slash, so the app's /D/ is shown here as /D, and its
// redirects and login cookie are adjusted to match.

export const dynamic = "force-dynamic";

const PUBLIC_BASE = "/D";
const FALLBACK_ORIGIN_HOST = "mail.innvosols.com";
const COOKIE = "ascii_art"; // the app's login cookie; no other cookie is passed on
const HOP = "x-d-proxy-hop"; // marks our own requests, so one that comes back here stops
const WAIT_MS = 15000; // for the app to start answering

// Request headers the app uses. Everything else stays here.
const PASS_ON = ["accept", "content-type", "range", "if-range", "if-none-match", "user-agent"];
// Response headers that describe the connection to the app rather than the reply itself.
const DROP = new Set([
  "connection", "keep-alive", "transfer-encoding", "set-cookie", "location",
  "server", "alt-svc", "nel", "report-to", "x-powered-by",
]);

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

function unavailable(): Response {
  return new Response("This page isn't available right now.", {
    status: 502,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow, noarchive",
    },
  });
}

async function proxy(request: Request): Promise<Response> {
  if (request.headers.get(HOP)) return new Response("loop", { status: 508 });

  const here = new URL(request.url);
  const target = `https://${here.host}${upstreamPath(here)}`;
  const origin = process.env.D_ORIGIN_HOST || FALLBACK_ORIGIN_HOST;

  const headers = new Headers();
  for (const name of PASS_ON) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const cookie = onlyAppCookie(request.headers.get("cookie"));
  if (cookie) headers.set("cookie", cookie);
  headers.set("x-forwarded-proto", "https");
  headers.set(HOP, "1");

  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), WAIT_MS);
  let reply: Response;
  try {
    reply = await fetch(target, {
      method: request.method,
      headers,
      body: request.method === "POST" ? await request.arrayBuffer() : undefined,
      redirect: "manual",
      signal: stop.signal,
      cf: { resolveOverride: origin },
    } as RequestInit);
  } catch {
    return unavailable();
  } finally {
    clearTimeout(timer);
  }

  // Every reply from the app carries this header. Without it something else answered
  // (for example the server's own error page while the app can't start), so show nothing of it.
  // With the header x-d-why: 1, the reply's status and opening text are shown, to find out why.
  if (!reply.headers.has("x-robots-tag")) {
    if (request.headers.get("x-d-why") !== "1") return unavailable();
    const text = (await reply.text()).replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    return new Response(`${reply.status} ${reply.headers.get("server") || ""}\n${text.slice(0, 600)}`, {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" },
    });
  }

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
  if (location) out.set("location", publicPath(location, target));
  for (const c of reply.headers.getSetCookie()) {
    out.append("set-cookie", c.replace(/;\s*Path=[^;]*/i, `; Path=${PUBLIC_BASE}`));
  }

  const empty = request.method === "HEAD" || [204, 304].includes(reply.status);
  return new Response(empty ? null : reply.body, { status: reply.status, headers: out });
}

export const GET = proxy;
export const HEAD = proxy;
export const POST = proxy;
