# JAG Portfolio

Personal site of John Anish G, served at <https://johnanishg.innvosols.com>.

Built with **Next.js (App Router)**, rendered on the server for every request, and deployed to **Cloudflare Workers** through the [OpenNext Cloudflare adapter](https://opennext.js.org/cloudflare).

## Editing content

All text — roles, projects, skills, education, links — lives in [`src/content/profile.ts`](src/content/profile.ts). Change it there; the components read from it.

## Styling rules

- No `px`. The root font size scales with the viewport (`globals.css`), and everything else is `rem`, `%`, `vw`/`svh`, or `clamp()` of those, so the layout fills any screen size.
- Plain CSS: global tokens and shared pieces (`.btn`, `.card`, `.tag`, `.hl`) in `src/app/globals.css`, one CSS module per component.
- Fonts (Bricolage Grotesque, DM Sans) are self-hosted through `next/font`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Local dev server at http://localhost:3000 |
| `npm run build` | Full Cloudflare build (runs `next build`, then bundles the Worker into `.open-next/`) |
| `npm run build:next` | Plain `next build` only |
| `npm run preview` | Build and run the Worker locally in Cloudflare's runtime |
| `npm run deploy` | Build and deploy from your machine |
| `npm run typecheck` | TypeScript check |

## /D (private page)

`johnanishg.innvosols.com/D` is a separate, password-protected Python app on the cPanel server. [`src/app/D/[[...path]]/route.ts`](src/app/D/[[...path]]/route.ts) passes every `/D` request through to it, so nothing of that app lives in this repository. In cPanel the app stays set up at `johnanishg.innvosols.com/D`; since that name points to this Worker, requests keep that name and are sent to the cPanel server's address through `D_ORIGIN_HOST` in `wrangler.jsonc` (a DNS-only record, `mail.innvosols.com`) using `cf.resolveOverride`. For that, `global_fetch_strictly_public` is left off. If that address can't be reached, `/D` shows a short "not available" message.

## Deployment

Cloudflare Workers Builds deploys every push to `main`:

- Root directory: `/`
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`, which points at `.open-next/worker.js` and binds the custom domain)

`next` is pinned to `16.4.6`: Next 16.5.0 added a manifest `require` that `@opennextjs/cloudflare` 1.20.19 does not handle, and the page returns 500 in the Worker. Upgrade Next only together with an OpenNext release that supports it, and check with `npm run preview`.
