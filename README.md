# CheowLanLake.org

Independent, server-rendered Cheow Lan Lake trip planner. Next.js App Router, TypeScript, local editorial data and owner-supplied stock media. No accounts, public database or runtime Viator API calls are required. Visitor and page-view counts use Vercel Web Analytics after the site is deployed on Vercel.

## Run locally

Node 22.13+ and npm:

```sh
npm ci
npx next dev --port 3003
```

Open `http://localhost:3003`. `npm run lint`, `npm test` and `npm run build` check the project.

## Launch architecture

The public site is built around choosing a lake experience:

- `/` homepage and trip planner
- `/tours`, `/tours/day-trips`, `/tours/overnight`
- `/floating-bungalows` for accommodation, not complete packages
- `/from` plus Phuket, Krabi, Khao Lak and Khao Sok
- Decision pages: `/day-trip-vs-overnight`, `/khao-sok-vs-cheow-lan-lake`, `/cost`, `/entrance-fees`
- `/experiences`, `/plan`, `/compare`

Surat Thani, the lake pier, individual floating resorts and attraction pages are deferred until products and meeting locations are confirmed.

## Catalog

`data/tours.json` is the reviewed lake catalog. Keep unknown fields as `unknown` or `null`. Do not infer cabin assignment, bathroom type, air conditioning, park fees or meeting points from a listing title. Only products with destination `cheow-lan-lake` are published.

Original photos stay in `media/`. Optimized copies are in `public/images/`. Run `node scripts/process-images.mjs` after replacing a source photo.

## Deploy later

Use `cheowlanlake` as the project root, Node 22.x and the Next.js preset. Connect `cheowlanlake.org` when ready. Preview deployments disallow crawling; production allows it. Enable Web Analytics on the Vercel project so `<Analytics />` can count visitors and page views.
