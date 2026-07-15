# Deploying FinBlue to Cloudflare Pages

FinBlue builds to a fully static site (`next build` with `output: 'export'`) — no
server, no database, no environment variables required. This doc covers getting it
from your machine to a live Cloudflare Pages URL, plus what to check if something
goes wrong.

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
commit them.

---

## 2. Connect the repo to Cloudflare Pages

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Pages** →
   **Connect to Git**.
2. Select the GitHub repository you just pushed.
3. Cloudflare will try to auto-detect a framework preset. If it offers **"Next.js
   (Static HTML Export)"**, choose that. If it only offers plain **"Next.js"**, choose
   **"None" / "Static HTML export"** instead and set the build settings manually below
   — the plain "Next.js" preset assumes a server runtime (Next-on-Pages), which this
   project does not use or need.

### Build settings

| Setting | Value |
|---|---|
| **Build command** | `npm run build` |
| **Build output directory** | `out` |
| **Root directory** | `/` (leave default, unless you nested the project in a subfolder) |

### Environment variables

**None are required.** This is a static site with no API keys, no database
connection strings, and no secrets. The one thing worth setting explicitly:

| Variable | Value | Why |
|---|---|---|
| `NODE_VERSION` | `20` | Pins Cloudflare's build image to a Node version that matches `.nvmrc` / `package.json engines`. Without this, a future default-Node bump on Cloudflare's side could break the build with no code change on your end. |

Set it under **Settings → Environment variables** for both Production and Preview.

4. Click **Save and Deploy**. First build typically takes 1–3 minutes.

---

## 3. Custom domain (optional)

**Workers & Pages → your project → Custom domains → Set up a custom domain.**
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
  blank Cloudflare error page (see Troubleshooting if it doesn't)
- View source on any page → confirm `<link rel="canonical">`, `og:image`, and
  `twitter:image` all point to real, absolute URLs

---

## Common deployment issues

**"Next.js version X is not supported by the Next.js team" during an OpenNext /
Cloudflare adapter build step.** This means your Cloudflare project is deploying
through **`@opennextjs/cloudflare`** (a Workers-based adapter for *server-rendered*
Next.js apps) rather than as a plain static site. Two things are worth knowing:

1. **This project doesn't need OpenNext at all.** `next.config.mjs` sets
   `output: 'export'` — the entire site is pre-rendered HTML with zero server
   code, zero API routes, zero middleware. The correct, simpler deployment path is
   plain Cloudflare Pages (or a Workers project with a static **assets** binding
   pointing at `out/`), serving the exported files directly — see "Connect the repo
   to Cloudflare Pages" above. That path doesn't invoke OpenNext, doesn't care what
   Next.js version built the HTML, and won't hit this error at all.
2. **If your pipeline is fixed to go through OpenNext regardless** (e.g. it was
   scaffolded with `create-cloudflare --framework=next`, or your Cloudflare account
   defaults new projects to the Workers+OpenNext flow), the fix is simply keeping
   Next.js on a version OpenNext still supports. This project is pinned to
   **Next.js 15.5.20** for exactly that reason — OpenNext's compatibility policy
   tracks the Next.js team's own supported-versions list, which dropped Next 14 in
   Q1 2026. 15.5.20 is the latest maintained Next 15 release and is on both the
   Next.js team's and OpenNext's supported list as of this writing. Re-verify
   against `https://opennext.js.org/cloudflare` before your next upgrade, since
   that list moves forward over time.

**Build fails with a Google Fonts network error.**
`app/layout.tsx` loads Source Serif 4, Inter, and IBM Plex Mono via
`next/font/google`, which fetches font files at build time. Cloudflare's build
environment has normal internet access, so this works out of the box — but if you
ever build inside a network-restricted CI runner, you'll see a fetch failure here.
Fix: self-host the fonts with `next/font/local` instead, or allowlist
`fonts.googleapis.com` / `fonts.gstatic.com` in that runner.

**Cloudflare offers a "Next.js" preset that deploys a Worker instead of a static
site.** This project intentionally uses `output: 'export'` and has no server
runtime — it doesn't need (and isn't built for) `@cloudflare/next-on-pages`. Make
sure the build output directory is set to `out`, not `.next`, and that you're not
using the Workers-based Next.js runtime adapter.

**404s on every route except the homepage.** Almost always means the output
directory setting is wrong (pointing at the repo root or `.next` instead of `out`),
or `trailingSlash: true` in `next.config.mjs` was removed. Every route in this
project is exported as `path/index.html`; Cloudflare Pages serves that
automatically for a request to `/path/`, but only if it's actually looking inside
`out`.

**Custom 404 page doesn't show; Cloudflare's generic error page does instead.**
Cloudflare Pages automatically serves `/404.html` for unmatched routes on a static
project — no config needed. If you're seeing Cloudflare's own generic page instead,
confirm `out/404.html` exists after `npm run build` (it should — this is Next's
default static-export 404 output) and that the build output directory setting is
correct.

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
for a hydration error first (see below), not a network request — there isn't one.

---

## Troubleshooting guide

| Symptom | Likely cause | Fix |
|---|---|---|
| `"Next.js version X is not supported"` during an OpenNext/adapter step | Deploying through `@opennextjs/cloudflare` (a Workers/SSR adapter) when this project is a plain static export | Prefer deploying as static Cloudflare Pages (no adapter needed); if OpenNext is required, keep Next.js on a version it still supports |
| Build fails immediately | Wrong Node version | Set `NODE_VERSION=20` in Cloudflare env vars |
| Build fails on font fetch | No network access in build env | Use `next/font/local` or allowlist Google Fonts domains |
| All routes 404 except `/` | Output directory misconfigured | Set build output directory to `out`, not `.next` or `/` |
| Old content after deploy | Edge cache | Purge cache in Cloudflare dashboard |
| Broken social preview image | `og-image.png` missing from `/public` | Confirm the file exists in the repo and was committed |
| Console hydration warning | A component reads `window`/`document`/`Date.now()` during render | Search the flagged component for browser-only APIs used outside `useEffect` |
| 404 page shows generic Cloudflare error instead of the site's styled one | Wrong output directory, or `out/404.html` missing from the build | Re-run `npm run build` locally and confirm `out/404.html` exists |
| Pages missing from Google Search Console | Sitemap not submitted, or a page was added without updating `app/sitemap.ts` | Submit `https://<domain>/sitemap.xml` in Search Console; if a new route type is added later, update `app/sitemap.ts` to match its `generateStaticParams` exactly |

---

## What "production-ready" means for this specific project

Because this is a fully static export with no server, most classic "deployment
issues" (env var leaks, database connection limits, cold starts, server crashes)
simply don't apply here — there is no server. The real risks for a project like this
are:

1. **Drift between `generateStaticParams` and anything that links to those pages**
   (nav, cards, sitemap). This class of bug was caught and fixed during the
   production audit — see the code comments in `app/sitemap.ts` and
   `app/countries/[country]/page.tsx` for the specific case.
2. **Build-time network dependencies** (Google Fonts) failing in a restricted CI
   environment — not a risk on Cloudflare's own build infrastructure, but worth
   knowing if you ever move the build elsewhere.
3. **Stale `NODE_VERSION`** if Cloudflare changes its default Node image in the
   future — pinned via `.nvmrc` / `package.json engines` / the `NODE_VERSION` env
   var to prevent silent breakage.

Everything else — canonical URLs, OpenGraph images, Twitter cards, JSON-LD,
sitemap/robots, accessibility contrast, unused code — was audited and fixed as part
of this pass (see the project's chat history / commit for the full list).
