# Deploying FinBlue to Cloudflare

FinBlue builds to a fully static site (`next build` with `output: 'export'`) — no
server, no database, no environment variables required. This doc covers getting it
from your machine to a live Cloudflare URL, plus what to check if something goes
wrong.

**If you've used Cloudflare before and remember choosing between "Pages" and
"Workers":** that choice has been merged away. Cloudflare now has one unified
"Workers & Pages" product, and when you connect a Git repo it just calls the result
a Worker — even for a site with zero server code, like this one. That's expected
and fine; see step 2 below for exactly what to click.

---

## 1. Push the project to GitHub

```bash
cd finblue
git init
git add .
git commit -m "FinBlue: production-ready static export"
```

Create an empty repository on GitHub (no README/license — you already have files),
then:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

`node_modules/`, `.next/`, and `out/` are already excluded via `.gitignore` — don't
commit them. **`wrangler.jsonc` at the project root must be committed** — it's a
small config file, not a secret, and it's the single thing that tells Cloudflare
"this is a static site, not a server app." Don't gitignore it.

---

## 2. Connect the repo to Cloudflare

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository**
   (wording varies slightly by account/date — look for "connect a Git repository").
2. Select the GitHub repository you just pushed.
3. Cloudflare will try to auto-detect a framework. **It's fine if it detects
   "Next.js"** — that used to be a problem (see the incident notes below for why),
   but as long as `wrangler.jsonc` is present in your repo, Cloudflare will read
   *that* file instead of auto-generating its own server-app configuration, and
   will deploy this as a static-assets Worker exactly as intended. You don't need
   to find a "static export" toggle or a separate "Pages" product — there isn't
   one anymore, and you don't need it.

### Build settings

| Setting | Value |
|---|---|
| **Build command** | `npm run build` |
| **Deploy command** | leave as the default (`npx wrangler deploy`) — it will read `wrangler.jsonc` automatically |
| **Root directory** | `/` (leave default, unless you nested the project in a subfolder) |

You should **not** need to set a separate "build output directory" field the way
older Cloudflare Pages setups required — `wrangler.jsonc` already tells Cloudflare
the output lives in `./out`. If your dashboard version still shows that field
anyway, set it to `out` to match.

### Environment variables

**None are required.** This is a static site with no API keys, no database
connection strings, and no secrets. The one thing worth setting explicitly:

| Variable | Value | Why |
|---|---|---|
| `NODE_VERSION` | `22` | Wrangler 4.x (this project's deploy tool) requires Node.js **≥22.0.0** — it will refuse to deploy on Node 20 with a clear error. This variable pins Cloudflare's build image to a Node version that matches `.nvmrc` / `package.json engines`. Without it, a future default-Node change on Cloudflare's side could break the build with no code change on your end. |

Set it under **Settings → Variables** for both Production and Preview.

4. Click **Save and Deploy**. First build typically takes 1–3 minutes.

---

## 3. Custom domain (optional)

**Workers & Pages → your project → Settings → Domains & Routes → Add.**
Cloudflare provisions the certificate automatically; no config change needed in the
codebase. If your real domain isn't `www.finblue.com`, update `SITE.domain` in
`lib/data.ts` first and redeploy — every canonical URL, sitemap entry, and JSON-LD
`url` field is derived from that single constant.

---

## 4. Verify the deploy

After the first deploy, spot-check:

- `https://<your-site>/sitemap.xml` — should list every page, no 404s in it
- `https://<your-site>/robots.txt` — should reference the sitemap
- `https://<your-site>/certifications/cfa/` — a representative dynamic page
- `https://<your-site>/nonexistent-path/` — should show the styled 404 page, not a
  blank Cloudflare error page
- View source on any page → confirm `<link rel="canonical">`, `og:image`, and
  `twitter:image` all point to real, absolute URLs

You can also check this yourself before pushing anything, with zero risk of an
actual deploy:

```bash
npm run build
npx wrangler deploy --dry-run
```

This reads `wrangler.jsonc`, bundles the `out/` directory exactly as a real deploy
would, and prints what it found — without uploading anything. You should see
something like `Read 236 files from the assets directory .../out` and
`No bindings found.` If instead you see anything mentioning `.next/standalone`,
`open-next`, or a Next.js version-support error, `wrangler.jsonc` isn't being
picked up — confirm it's at the project root (same folder as `package.json`) and
was committed to the repo.

---

## Incident notes: why deployment was failing, and what actually fixed it

Two separate issues showed up across two rounds of debugging. Both are fixed in
this version of the project.

### Round 1: "Next.js version 14.2.35 is not supported by the Next.js team"

Next.js 14 reached end-of-support with the Next.js team in Q1 2026. Cloudflare's
OpenNext adapter refuses to build against a Next.js version the Next.js team
itself no longer supports. **Fix:** upgraded the project to Next.js 15.5.20 (see
the README's Prompt #5 addendum for the full migration details — this was a real
code migration, not just a version bump).

### Round 2: build succeeds, but deployment still fails expecting `.next/standalone`

Upgrading Next.js fixed the version error, but deployment kept failing at a
different point — Cloudflare was still trying to run this through the OpenNext
adapter at all, which expects a server-rendered build output (`.next/standalone`)
that a static-export project like this one never produces, no matter what Next.js
version you're on.

**Root cause:** this had nothing to do with the code that builds the site. It's a
Cloudflare *deployment-tooling* behavior: when Wrangler (Cloudflare's deploy tool)
runs against a project that has `next` in its `package.json` and **no Wrangler
configuration file**, it auto-detects "this is a Next.js project," assumes you want
server-side rendering, and silently generates its own OpenNext configuration on
the fly — completely independent of whether `next.config.mjs` says
`output: 'export'`. Wrangler doesn't read that setting; it only checks whether a
config file already exists.

**Fix:** added `wrangler.jsonc` at the project root, explicitly declaring this as
an assets-only deployment (`assets.directory: "./out"`, no `main` Worker script,
since there's no server code to run). Once a Wrangler config file exists, Wrangler
uses *that* instead of auto-generating one — which stops the OpenNext detection
from ever triggering. Verified with `npx wrangler deploy --dry-run` (see step 4
above): Wrangler now reads all 236 files from `out/` directly and reports
`No bindings found`, with zero mention of OpenNext, `.next/standalone`, or any
Next.js version check.

**What was checked and confirmed absent from the repo** (per your audit request):
no `wrangler.json` or `wrangler.toml` (there wasn't one before this fix — that
absence was the actual bug), no `open-next.config.ts`, no `@opennextjs/cloudflare`
or `@cloudflare/next-on-pages` in `package.json`, no deployment scripts that
invoke either. The only new file is `wrangler.jsonc` itself.

---

## Common deployment issues

**Build fails with a Google Fonts network error.**
`app/layout.tsx` loads Source Serif 4, Inter, and IBM Plex Mono via
`next/font/google`, which fetches font files at build time. Cloudflare's build
environment has normal internet access, so this works out of the box — but if you
ever build inside a network-restricted CI runner, you'll see a fetch failure here.
Fix: self-host the fonts with `next/font/local` instead, or allowlist
`fonts.googleapis.com` / `fonts.gstatic.com` in that runner.

**404s on every route except the homepage.** Almost always means the output
directory setting is wrong, or `trailingSlash: true` in `next.config.mjs` was
removed. Every route in this project is exported as `path/index.html`; Cloudflare
serves that automatically for a request to `/path/`, but only if `wrangler.jsonc`'s
`assets.directory` (or the dashboard's output-directory field, if shown) actually
points at `out`.

**Custom 404 page doesn't show; a generic error page does instead.**
`wrangler.jsonc` sets `not_found_handling: "404-page"`, which tells Cloudflare to
serve `out/404.html` for unmatched routes. If you're seeing a generic page instead,
confirm `out/404.html` exists after `npm run build` (it should — this is Next's
default static-export 404 output) and that `wrangler.jsonc` was actually committed
and deployed.

**Stale content after a redeploy.** `_headers` (in `/public`, copied into the
export root) sets a one-year immutable cache only on `/_next/static/*`, which is
safe because Next content-hashes those filenames — a new build produces new
filenames, so there's nothing to go stale. HTML pages are not covered by that
rule and are cached far more conservatively by Cloudflare's edge by default; a
normal redeploy propagates within seconds to a minute or two. If you still see old
content, purge cache under **Caching → Configuration → Purge Everything**.

**TypeScript or lint errors block the build.** Run `npm run typecheck` and
`npm run lint` locally before pushing — both must pass with zero errors, and
`next build` runs both by default. Neither should ever fail on `main` if you run
them locally first.

**Search page appears empty / doesn't respond to typing.** The search index is
built at `next build` time and embedded directly into `/search`'s static HTML —
there's no API call at runtime. If search looks broken, check the browser console
for a hydration error first, not a network request — there isn't one.

---

## Troubleshooting guide

| Symptom | Likely cause | Fix |
|---|---|---|
| `"Next.js version X is not supported"` during a build/adapter step | Next.js itself is past end-of-support | Keep Next.js on a version both the Next.js team and OpenNext currently support — this project is pinned to 15.5.20 |
| Deploy fails expecting `.next/standalone/.next/server/pages-manifest.json`, or otherwise invokes OpenNext at all | No Wrangler config file present, so Wrangler auto-detected "Next.js" and generated its own server-app config | Ensure `wrangler.jsonc` exists at the project root and was committed — its presence alone stops the auto-detection |
| Build fails immediately | Wrong Node version | Set `NODE_VERSION=22` in Cloudflare env vars |
| `"Wrangler requires at least Node.js v22.0.0"` | Cloudflare's build image is on Node 20 | Set `NODE_VERSION=22` in Cloudflare env vars (Settings → Variables) |
| Build fails on font fetch | No network access in build env | Use `next/font/local` or allowlist Google Fonts domains |
| All routes 404 except `/` | Output directory misconfigured | Confirm `wrangler.jsonc`'s `assets.directory` is `./out` |
| Old content after deploy | Edge cache | Purge cache in Cloudflare dashboard |
| Broken social preview image | `og-image.png` missing from `/public` | Confirm the file exists in the repo and was committed |
| Console hydration warning | A component reads `window`/`document`/`Date.now()` during render | Search the flagged component for browser-only APIs used outside `useEffect` |
| 404 page shows a generic error instead of the site's styled one | `wrangler.jsonc` missing, or `out/404.html` missing from the build | Re-run `npm run build` locally, confirm `out/404.html` exists, confirm `wrangler.jsonc` was deployed |
| Pages missing from Google Search Console | Sitemap not submitted, or a page was added without updating `app/sitemap.ts` | Submit `https://<domain>/sitemap.xml` in Search Console; if a new route type is added later, update `app/sitemap.ts` to match its `generateStaticParams` exactly |

---

## What "production-ready" means for this specific project

Because this is a fully static export with no server, most classic "deployment
issues" (env var leaks, database connection limits, cold starts, server crashes)
simply don't apply here — there is no server. The real risks for a project like this
are:

1. **Drift between `generateStaticParams` and anything that links to those pages**
   (nav, cards, sitemap) — caught and fixed during the production audit; see code
   comments in `app/sitemap.ts` and `app/countries/[country]/page.tsx`.
2. **Cloudflare's deployment tooling assuming server rendering by default** for
   any project with `next` in `package.json` — this is what broke deployment twice
   in a row, and is now permanently prevented by committing `wrangler.jsonc`. If
   this file is ever accidentally deleted, deployment will silently start failing
   the same way again.
3. **Build-time network dependencies** (Google Fonts) failing in a restricted CI
   environment — not a risk on Cloudflare's own build infrastructure, but worth
   knowing if you ever move the build elsewhere.
4. **Wrong Node version.** Wrangler 4.x (this project's deploy tool) hard-requires
   Node.js ≥22 and will refuse to deploy on Node 20 or earlier, even though Next.js
   itself only needs ≥18.18 — this actually happened during setup (Cloudflare's
   build image defaulted to Node 20). Pinned via `.nvmrc`, `package.json engines`,
   and the `NODE_VERSION=22` Cloudflare env var so all three agree; if a
   Node-version deploy error ever comes back, check that all three still match.

Everything else — canonical URLs, OpenGraph images, Twitter cards, JSON-LD,
sitemap/robots, accessibility contrast, unused code — was audited and fixed in
earlier passes (see the README's Prompt #4/#5 addenda for the full list).
