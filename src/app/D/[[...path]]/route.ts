// /D: passes every request through to the private "D" Python app on the cPanel server, so it
// opens at johnanishg.innvosols.com/D. That app keeps its own password and serves its own
// files; nothing of it is stored in this repository.
//
// D_UPSTREAM (wrangler.jsonc "vars") is where that app runs. Its path must end in /D, because
// the app's page links to /D/media. This site never uses a trailing slash, so the app's
// /D/ is shown here as /D, and its redirects and login cookie are adjusted to match.

export const dynamic = "force-dynamic";

const PUBLIC_BASE = "/D";
const FALLBACK_UPSTREAM = "https://d.innvosols.com/D";
const COOKIE = "ascii_art"; // the app's login cookie; no other cookie is passed on

// Request headers the app uses. Everything else stays here.
const PASS_ON = ["accept", "content-type", "range", "if-range", "if-none-match", "user-agent"];
// Response headers that describe the connection to the app rather than the reply itself.
const DROP = new Set([
  "connection", "keep-alive", "transfer-encoding", "set-cookie", "location",
  "server", "alt-svc", "nel", "report-to", "x-powered-by",
]);

function upstreamBase(): URL {
  const raw = (process.env.D_UPSTREAM || FALLBACK_UPSTREAM).replace(/\/+$/, "");
  return new URL(raw + "/");
}

// /D -> <upstream>/D/, /D/media -> <upstream>/D/media
function upstreamUrl(request: URL, base: URL): URL {
  const rest = request.pathname.slice(PUBLIC_BASE.length).replace(/^\/+/, "");
  const url = new URL(rest, base);
  url.search = request.search;
  return url;
}

// <upstream>/D/ -> /D, <upstream>/D/x -> /D/x
function publicPath(location: string, base: URL): string {
  const to = new URL(location, base);
  if (to.origin !== base.origin || !to.pathname.startsWith(base.pathname)) return PUBLIC_BASE;
  const rest = to.pathname.slice(base.pathname.length);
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
  const base = upstreamBase();
  const target = upstreamUrl(new URL(request.url), base);

  const headers = new Headers();
  for (const name of PASS_ON) {
    const value = request.headers.get(name);
    if (value) headers.set(name, value);
  }
  const cookie = onlyAppCookie(request.headers.get("cookie"));
  if (cookie) headers.set("cookie", cookie);
  headers.set("x-forwarded-proto", "https");

  const hasBody = request.method === "POST";
  let reply: Response;
  try {
    reply = await fetch(target, {
      method: request.method,
      headers,
      body: hasBody ? await request.arrayBuffer() : undefined,
      redirect: "manual",
    });
  } catch {
    return unavailable();
  }

  // Every reply from the app carries this header. Without it, the address in D_UPSTREAM
  // reached something else (for example the site that owns that domain), so show nothing of it.
  if (!reply.headers.has("x-robots-tag")) return unavailable();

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
  if (location) out.set("location", publicPath(location, base));
  for (const c of reply.headers.getSetCookie()) {
    out.append("set-cookie", c.replace(/;\s*Path=[^;]*/i, `; Path=${PUBLIC_BASE}`));
  }

  const empty = request.method === "HEAD" || [204, 304].includes(reply.status);
  return new Response(empty ? null : reply.body, { status: reply.status, headers: out });
}

export const GET = proxy;
export const HEAD = proxy;
export const POST = proxy;
