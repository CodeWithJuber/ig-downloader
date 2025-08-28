# Instagram Video Downloader — Next.js Static (AdSense-Ready)

- Next.js **app router** with `output: 'export'` for static hosting.
- 100% **client-side** scraping of public IG pages via **AllOrigins** CORS proxy.
- Clean UI, SEO pages, `robots.txt`, `sitemap.xml`, `ads.txt` for AdSense.

## Quick Start

```bash
npm i   # or npm i / yarn
npm dev
# open http://localhost:3000
```

## Build & Export (Static)

```bash
npm build
# outputs to ./out (ready for Netlify/GitHub Pages/Vercel static)
```

## Configure

- Replace domain in `app/layout.tsx` metadata and `public/sitemap.xml` & `public/robots.txt`.
- Uncomment AdSense script in `app/layout.tsx` and set your publisher ID.
- Optional: Add more routes for stories/dp/carousel later.

## Notes

- Works best for **public** posts. Private content often blocked.
- Free proxies can throttle; add more providers in `lib/providers.ts` if needed.
