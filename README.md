# KuberaNow Frontend (`kuberanow-frontend`)

Public news website for KuberaNow, built with **Next.js 16 (App Router) + Tailwind CSS 4**.
All content (articles, categories, images) comes from the Payload CMS in
[`kuberanow-editor`](https://github.com/KaranJaviya11/kuberanow-editor) through its REST API.

## Pages

| URL | What it shows |
|---|---|
| `/` | Featured block (1 large + 2 small articles), "Latest News" grid with **Load More**, sidebar with numbered headlines per category |
| `/{category}` | All articles in a category (e.g. `/market`) with Load More |
| `/{category}/{slug}` | Full article: category, title, excerpt, author, date, read time, cover image, rich-text body, "More from …" and latest headlines |
| `/api/articles` | JSON used by the Load More button |
| `/api/revalidate` | Called by the CMS when content changes (needs the shared secret) |

Unpublished or unknown articles show a "Page not found" page.

## How content gets here

```
Editor publishes in CMS ──► CMS hook POSTs /api/revalidate (x-revalidate-secret)
                                     │
                                     ▼
              Next.js expires cached data tagged "articles"/"categories"
                                     │
                                     ▼
          Next visitor gets a fresh page (built from the CMS REST API)
```

- Data fetching lives in `src/lib/cms.ts`. Each function is cached with `'use cache'` and tagged
  (`cacheTag('articles')`) with an hourly fallback refresh (`cacheLife('hours')`).
- `src/app/api/revalidate/route.ts` checks the secret and calls `revalidateTag(tag, { expire: 0 })`.
- If the CMS is unreachable, pages render empty states instead of crashing, and retry within seconds.
- Article bodies are Payload Lexical JSON, rendered by `src/components/RichText.tsx`.
- Images use the resized versions the CMS already generates (`thumbnail`, `card`, `hero`), so this
  app does not resize images itself (`images.unoptimized`), which keeps CPU/RAM low on a small server.

## Environment variables

Copy `.env.example` to `.env`:

| Variable | Example | What it is |
|---|---|---|
| `CMS_URL` | `https://kuberanow-cms.duckdns.org` | Public URL of the Payload CMS |
| `NEXT_PUBLIC_SITE_URL` | `https://kuberanow-blog.duckdns.org` | Public URL of this site (SEO / share links) |
| `REVALIDATE_SECRET` | random string | Must match `REVALIDATE_SECRET` in the CMS |

## Run locally

Start the CMS first (it runs on port 3000), then:

```bash
npm install
cp .env.example .env
npm run dev        # http://localhost:3001
```

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Development server on port 3001 |
| `npm run build` | Production build (the CMS should be running so the home page can be prerendered) |
| `npm start` | Start the production build (port `$PORT`, default 3001) |
| `npm run lint` | ESLint |
| `npm run typecheck` | Generate route types and run TypeScript |

## Deployment

The full AWS EC2 guide (covers both apps) is
**[DEPLOY.md in kuberanow-editor](https://github.com/KaranJaviya11/kuberanow-editor/blob/main/DEPLOY.md)**.

Deployment files in this repo:

| File | Purpose |
|---|---|
| `ecosystem.config.cjs` | PM2 process config (port 3001, bound to 127.0.0.1) |
| `deploy/deploy.sh` | Pull, install, build and restart on the server |
| `.github/workflows/ci-deploy.yml` | Lint and type-check on every push; deploy to EC2 on push to `main` |

## Project structure

```
src/
  app/
    page.tsx                  Home page
    [category]/page.tsx       Category page
    [category]/[slug]/page.tsx Article page
    api/articles/route.ts     Load More endpoint
    api/revalidate/route.ts   Cache refresh endpoint for the CMS
    layout.tsx, globals.css   Header/footer, fonts, colours, article typography
  components/                 Header, Footer, cards, sidebar, RichText, LoadMore
  lib/
    cms.ts                    All CMS API calls (cached)
    urls.ts, format.ts, types.ts
```
