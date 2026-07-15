# FinBlue — V1 Architecture

Global finance certification comparison platform. Next.js App Router, static export,
zero backend, zero database. Everything renders from JSON at build time.

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build       # static export -> ./out
npm run typecheck
```

`next.config.mjs` sets `output: 'export'`, so `npm run build` produces a fully static
`out/` directory — upload that directory as-is to Cloudflare Pages (or any static host).
There is no server runtime and no API routes; everything you see, including
`/sitemap.xml` and `/robots.txt`, is generated at build time.

> **Fonts note:** `app/layout.tsx` loads Source Serif 4, Inter, and IBM Plex Mono via
> `next/font/google`, which fetches font files from Google Fonts **at build time**.
> This requires outbound internet access during `npm run build`. If you're building in
> a fully offline/sandboxed CI environment, self-host the font files instead (swap
> `next/font/google` for `next/font/local`).

## Folder structure

```
app/                          Route segments (App Router)
  layout.tsx                  Root layout: fonts, Navbar, Footer, Organization/WebSite JSON-LD
  page.tsx                    Home
  sitemap.ts                  Generates /sitemap.xml from all data sources
  robots.ts                   Generates /robots.txt
  not-found.tsx                Custom 404
  certifications/
    page.tsx                  Listing (all certifications)
    [slug]/page.tsx            Certification detail template
  categories/
    page.tsx
    [slug]/page.tsx
  compare/
    page.tsx
    [slug]/page.tsx            Head-to-head comparison template
  countries/
    page.tsx
    [country]/page.tsx         Country hub (certs popular in that country)
    [country]/[slug]/page.tsx  Country-localized certification page
  about/, contact/, privacy-policy/, terms/, disclaimer/, editorial-policy/, search/

components/                   Reusable UI, one component per file, no barrel file
data/                         Hand-authored JSON — the entire content database
lib/
  types.ts                    Shared TypeScript interfaces for every JSON schema
  data.ts                     Single import point for all JSON + cross-reference helpers
  seo.ts                      buildMetadata() + JSON-LD generators (Org, WebSite, Breadcrumb, FAQ, Article)
  search.ts                   Build-time search index + in-memory relevance scoring
```

## Why these architectural decisions

**JSON as the database.** `lib/data.ts` is the *only* file that imports the raw JSON
files. Every page and component reads through typed helpers
(`getCertificationBySlug`, `getRelatedCertifications`, etc.) instead of importing JSON
directly. If this later moves to a headless CMS or a database, only `lib/data.ts`
changes — no page or component needs to be touched.

**Static export, not ISR/SSR.** The brief specifies no backend, no database, Cloudflare
Pages. `output: 'export'` in `next.config.mjs` forces every route to be fully static at
build time (`generateStaticParams` on every dynamic route). This gives Cloudflare Pages
plain HTML/CSS/JS to serve from the edge — no cold starts, no server cost, trivially
cacheable.

**Metadata and JSON-LD centralized in `lib/seo.ts`.** A new page can't "forget" canonical
URLs or OpenGraph tags because `buildMetadata()` is the only sanctioned way to produce a
page's `<Metadata>`. Structured data (Organization, WebSite, Breadcrumb, FAQPage,
Article) are pure functions returning plain objects, rendered via the single `<JsonLd>`
component — easy to unit test, easy to extend with new schema types later (e.g.
`Course`, `Product` for provider pages).

**Local search, no API.** `lib/search.ts` builds a flat array of `SearchDoc` at build
time from every content type. `SearchBox` (a small client component) filters it in
memory with a dependency-free relevance scorer. This is intentionally simple — fast
enough for hundreds to low thousands of records, and avoids paying for/operating a
search service for a static site. If the dataset grows into the tens of thousands of
pages, swap this for a client-side index library (e.g. FlexSearch) or a hosted search
service without changing any page component (`SearchBox` is the only consumer).

**Design tokens over ad-hoc Tailwind classes.** `tailwind.config.ts` defines a small,
named palette (`ink`, `paper`, `steel`, `line`, `signal`, `amber`, `rose`) and two
type scales (`font-serif` for headings, `font-mono` for data/numerals) instead of
letting every component invent its own colors. This is what keeps a
documentation-dense, data-heavy site (comparison tables, quick-facts sheets, difficulty
badges) from drifting into generic "AI app" styling — hairline borders instead of
shadows, square/near-square radii instead of `rounded-2xl`, monospace for anything
numeric (cost, hours, salary) the way a financial data terminal would set it.

**Provider pages planned, not routed.** `data/providers.json` exists and is already
referenced by every certification (`providerId`), but there is intentionally no
`app/providers/[id]/page.tsx` yet — per the brief, provider pages are architecture-ready
for a future prompt, not part of V1's routed surface.

## Data schemas (`/data`)

Every JSON file starts with a `_schema` string describing its purpose, and every record
that contains an unverified number has a sibling `dataStatus: "placeholder"` field.
`QuickFactsTable` and `SalaryCard` both render a visible "pending verification" note
whenever they encounter a placeholder value, so no unverified figure can silently look
authoritative in production. This dataset ships with 5 certifications (CFA, CPA, FRM,
ACCA, FMVA) to prove out every template; **Prompt #2** is expected to expand
`certifications.json` (and the rest) with the full dataset and replace placeholders with
sourced figures.

## SEO checklist (implemented on every content page)

Title · meta description · canonical (`buildMetadata`) · OpenGraph · Twitter Card ·
BreadcrumbList JSON-LD · FAQPage JSON-LD (where FAQs exist) · Organization + WebSite
JSON-LD (root layout) · Article JSON-LD (certification/comparison pages) · semantic
heading hierarchy (`h1` → `h2` → `h3`) · `/sitemap.xml` · `/robots.txt` · "Last updated"
field · Sources section with outbound links to the issuing body.

## Ads

`components/AdPlaceholder.tsx` reserves fixed-dimension slots (leaderboard, in-article,
sidebar, mobile-anchor) so there is zero layout shift once real AdSense units are wired
in — no AdSense script is loaded in V1, per the brief.

## Prompt #7 addendum: Wrangler's Node.js 22 requirement

After the `wrangler.jsonc` fix (previous section) resolved the OpenNext
auto-detection issue, deployment hit one more environment mismatch: Wrangler 4.x
(the deploy tool itself, unrelated to Next.js) hard-requires **Node.js ≥22.0.0**,
while Cloudflare's build image was defaulting to Node 20.20.2. This is purely a
deployment-tooling requirement — Next.js 15.5.20 itself only needs Node ≥18.18 — so
it doesn't reflect anything about the site's own code.

**Fix:** bumped the Node version pin in all three places that need to agree —
`.nvmrc` (20 → 22), `package.json`'s `engines.node` (`>=18.18.0` → `>=22.0.0`), and
the `NODE_VERSION` Cloudflare environment variable documented in
`DEPLOYMENT.md` (20 → 22). Also bumped `@types/node` to the matching 22.x release
for consistency (this is a type-definitions package only; it doesn't affect the
runtime, but there's no reason to leave it mismatched). No application code,
routes, or architecture changed.

**Verified:** full reinstall, typecheck, lint, and production build all re-run
under Node 22 directly (this sandbox's own Node runtime is 22.22.2), plus another
`npx wrangler deploy --dry-run` pass to confirm the deploy tool itself now runs
without complaint under the pinned Node version.

## Prompt #6 addendum: stopping Cloudflare's silent OpenNext auto-detection

After the Next.js 15 upgrade (previous section), Cloudflare deployment still
failed — now at a different point, expecting `.next/standalone/.next/server/
pages-manifest.json`, a file this project's static export never produces. This
was a deployment-tooling issue, not a code issue.

**Audited the repo for the requested items — all absent, confirming the repo
itself was never the problem:** no `wrangler.json`/`wrangler.toml`, no
`open-next.config.ts`, no `@opennextjs/cloudflare` or `@cloudflare/next-on-pages`
package, no deploy scripts invoking either.

**Actual root cause:** Cloudflare's Wrangler CLI auto-detects "this is a Next.js
project" purely from the presence of `next` in `package.json`, and — **only when
no Wrangler config file exists at all** — silently generates its own OpenNext
(server-rendering) configuration and deploys through it, regardless of
`output: 'export'` in `next.config.mjs`. Wrangler never inspects that setting; it
only checks whether a config file is already present.

**Fix:** added `wrangler.jsonc` at the project root, explicitly declaring an
assets-only deployment (`assets.directory: "./out"`, deliberately no `main` Worker
script, since there's no server code to run). A Wrangler config file's mere
presence is what stops the auto-detection — Cloudflare now uses this file instead
of generating its own. Also added `wrangler` as a pinned devDependency
(matching version) and `deploy`/`preview` npm scripts for local use.

**Verified with `npx wrangler deploy --dry-run`** (no actual deployment,
zero risk): Wrangler read all 236 files from `out/` and reported `No bindings
found` — confirming it now treats this as pure static assets, with no mention of
OpenNext, `.next/standalone`, or any Next.js version check. Re-ran the full
Prompt #4/#5 QA suite afterward (typecheck, lint, full build, sitemap match,
internal link audit) to confirm nothing else regressed — see `DEPLOYMENT.md`'s
"Incident notes" section for the complete writeup, including why Cloudflare no
longer shows a separate "Pages" vs "Workers" choice in the dashboard (the two
products were merged) and exactly what to click now.

## Prompt #5 addendum: Next.js 14 → 15 upgrade (Cloudflare/OpenNext compatibility)

Cloudflare's OpenNext adapter rejected this project with `"Next.js version 14.2.35
is not supported by the Next.js team"` — Next 14 reached end-of-support in Q1 2026.
Fixed by upgrading to **Next.js 15.5.20** (the latest maintained 15.x release,
confirmed on both the Next.js team's and OpenNext's current supported-version
lists — see `DEPLOYMENT.md` for the full explanation, including why this project
doesn't actually need OpenNext at all given it's a static export).

This was a real migration, not just a version bump — Next 15 made `params` (and
`searchParams`, `cookies()`, `headers()`) asynchronous, a breaking change for every
dynamic route in the app:

- `app/certifications/[slug]/page.tsx`
- `app/categories/[slug]/page.tsx`
- `app/compare/[slug]/page.tsx`
- `app/countries/[country]/page.tsx`
- `app/countries/[country]/[slug]/page.tsx`
- `app/careers/[slug]/page.tsx`

Each `generateMetadata` and default page export in those files now types `params`
as `Promise<{...}>` and `await`s it before use, per Next's official migration guide.
`tsc --noEmit` did **not** catch this on its own (our `params` types were plain
object literals, not Next's generated `PageProps`, so the compiler had nothing to
compare against) — it only surfaced as a real build failure via `next build`'s
internal route-type checking. Also required:

- **React 18 → 19** (Next 15's App Router requires it), with matching `@types/react`
  / `@types/react-dom` bumped to their 19.x releases.
- **`next.config.mjs`**: `experimental.typedRoutes` moved to top-level `typedRoutes`
  (Next 15 stabilized it).
- **`app/sitemap.ts` and `app/robots.ts`**: both now need an explicit
  `export const dynamic = 'force-static'` — Next 15 defaults these special metadata
  routes to dynamic rendering, which is incompatible with `output: 'export'` unless
  overridden.
- **`package.json` `overrides`**: added a `postcss` override so Next's own internal
  copy of postcss (not our direct dependency) also picks up the patched version,
  closing the last `npm audit` finding — `npm audit` now reports zero vulnerabilities.

**Verified unchanged after the upgrade:** all 61 routes still build and export
identically; sitemap-to-built-pages still matches exactly; the 1,446-link internal
link audit still finds zero real broken links; every JSON-LD schema type still
renders on every route type; canonical URLs, OG/Twitter tags, and rendered page
content (spot-checked H1 + canonical across every dynamic route type) are byte-for-
byte the same as before the upgrade; output size is unchanged (4.9 MB); local
static-server smoke test still returns the correct status codes for every route
including the 404 case.

## Prompt #4 addendum: production readiness & Cloudflare Pages

See **`DEPLOYMENT.md`** for the actual deployment steps (GitHub → Cloudflare Pages,
build settings, environment variables, troubleshooting). This section documents what
was found and fixed during the production-readiness audit itself.

**Real bugs found and fixed:**

- **Broken links on country pages.** `/countries/[country]/page.tsx` was linking to
  certification pages using `cert.countryCodes` (where a cert is *recognized*)
  instead of `country.popularCertSlugs` (what `/countries/[country]/[slug]`'s
  `generateStaticParams` actually builds pages for). Those are different relations,
  and the mismatch produced live 404 links from Singapore→FMVA, Canada→CPA, and
  Canada→ACCA. Fixed at the source in `app/countries/[country]/page.tsx`; the
  now-unused (and bug-prone) `getCertificationsByCountry` helper was removed rather
  than left as a trap for the next person to reach for it.
- **`app/sitemap.ts` had the same root-cause bug** in its own, separate loop
  (iterating `certifications → cert.countryCodes` instead of
  `countries → country.popularCertSlugs`), which advertised 6 URLs to search engines
  that were never actually built. Fixed to mirror `generateStaticParams` exactly,
  with a code comment warning against reintroducing the mismatch.
- **`app/sitemap.ts` was missing `/careers` and `/careers/[slug]` entirely** — added
  in Prompt #3 but never wired into the sitemap. Fixed.
- **OpenGraph/Twitter had no image.** Initially implemented via `next/og`
  (`ImageResponse`), which for `output: 'export'` emits an *extensionless* static
  file (`/opengraph-image`, no `.png`) — a real risk on static hosts like Cloudflare
  Pages, which infer `Content-Type` from the file extension; several social
  platforms reject preview images served as `application/octet-stream`. Replaced
  with a build-time static `public/og-image.png` (correct extension, correct MIME
  type, referenced explicitly from `buildMetadata()`), plus a proper
  `app/favicon.ico` and `app/icon.svg` (the site had no favicon at all before this
  pass).
- **Amber accent color failed WCAG AA contrast** (4.43:1 against the 4.5:1 minimum
  for normal-size text) — used for "Medium"/"High" difficulty badges and several
  placeholder notices. Darkened from `#9C6B1F` to `#875A12` (5.7:1 on the page
  background), verified against every background it's actually used on.
- **Two dead component files** (`ComparisonTable.tsx`, `Pagination.tsx`, both
  superseded by later work and never imported) and one dead helper
  (`getAllCertifications`) removed. Two now-redundant certification fields
  (`costUSD`, `examWindowsPerYear` — both fully superseded by the richer `costs` and
  `examStructure.examWindows` added in Prompt #2/#3) removed from the data schema to
  eliminate a two-sources-of-truth risk.
- **Unescaped apostrophes/quotes in JSX text** (`react/no-unescaped-entities`, 9
  occurrences across pages and components) fixed — these render fine in a browser
  regardless, but are real HTML-validity/lint issues worth zero on a production
  audit.
- **Next.js and postcss bumped** to the latest patched versions in their respective
  major lines (`14.2.5 → 14.2.35`, `postcss 8.4.39 → 8.5.16`) to close known
  advisories. Two remaining `npm audit` advisories on Next 14.2.35 concern
  middleware/RSC-cache/WebSocket-upgrade handling — none of which exist in this
  project's deployment model (`output: 'export'`, no server, no middleware); a major
  version bump to close them is out of scope for a "don't redesign" production pass
  and is noted here for future reference instead.

**Verified clean, no changes needed:**

`next build` (61 static pages, 0 errors) · `tsc --noEmit` (0 errors) ·
`next lint` (0 warnings after the fixes above) · sitemap-to-built-pages exact match ·
1,446 internal `href`s site-wide checked against real built pages, 0 broken ·
canonical URLs, OG tags, Twitter cards, JSON-LD spot-checked across every route type ·
zero hydration-risk patterns (`window`, `document`, `Math.random`, `Date.now()`) found
outside the one legitimate build-time-only usage in the footer's copyright year ·
only one client component in the entire app (`SearchBox`) · search index is embedded
statically at build time, verified working with zero runtime API calls · smoke-tested
the actual `out/` directory with a local static file server, matching how Cloudflare
Pages serves it.

## Not yet built (intentionally out of scope for V1)

- Provider detail pages (`/providers/[id]`) — data model exists, routes don't.
- Real AdSense integration.
- Full certification dataset — only 5 example records, 3 example comparisons.
- Legal page copy — Privacy/Terms contain clearly marked placeholder sections pending
  legal review.

## Prompt #3 addendum: comparison page template

`app/compare/[slug]/page.tsx` is the flagship comparison template (15 sections: Hero,
At a Glance, Which Should You Choose, Career Outcomes, Salary Comparison, Cost
Comparison, Difficulty Comparison, Study Commitment, Pros & Cons, Key Differences,
Similarities, Decision Matrix, FAQ, Sources, Related Pages). It reuses certification
data directly (`cert.careerOpportunities`, `cert.costs`, `cert.salaryImpactUSD`, etc.)
rather than duplicating it — a comparison page never invents a number that isn't
already tracked on the underlying certification record, so the two stay in sync
automatically. Salary and cost cells render the literal string "Verification
required" wherever a figure is unverified, per the no-invented-data rule. `lib/seo.ts`
gained `comparisonItemListSchema` (an `ItemList` naming the two credentials being
compared) alongside the existing Breadcrumb/FAQ schema. A small `/careers` and
`/careers/[slug]` route pair was added because the certification and comparison
templates both link to career pages — without it those links would 404.
