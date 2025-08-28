Here’s a concise README you can drop into your repo 👇

# Instagram Video Downloader (Next.js Static)

A static Next.js site to download **Instagram Reels & Posts**.  
SEO-ready, AdSense-ready, fast, and free to host.

---

## Features

- Paste an Instagram URL → auto-detects Reel or Post → redirects to correct page.
- Fetches & parses video links via **free proxy layer** (Vercel Edge + GAS + public fallbacks).
- Shows inline **preview player** and **Download / Open / Copy** buttons.
- Clean dark UI, responsive, minimal, no backend database.
- SEO files: `robots.txt`, `sitemap.xml`, `ads.txt`.

---

## Project Structure

app/ # Pages & API routes
├─ page.tsx # Home (paste link, auto-redirect)
├─ reels/ # Reels downloader
├─ video/ # Video/IGTV downloader
└─ api/proxy/ # Vercel Edge proxy (free)
components/ # UI components (Preview, ResultList)
lib/ # Fetching & URL detection logic
public/ # robots.txt, sitemap.xml, ads.txt

---

## Setup

1. **Clone & install**

   ```bash
   pnpm install
   pnpm dev   # http://localhost:3000

   2.	Environment vars (.env.temp)
   ```

NEXT_PUBLIC_VERCEL_PROXY=/api/proxy
NEXT_PUBLIC_GAS_PROXY=https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec

    3.	Deploy
    •	Vercel (recommended): imports repo → Edge Function at /api/proxy works automatically.
    •	Other hosts: export static site (pnpm build) + keep GAS proxy for fetching.

⸻

How It Works
• Browser → Proxy → Instagram
Frontend calls your proxy (Vercel or GAS), which fetches IG HTML.
• lib/providers.ts parses HTML for og:video / video_url → returns .mp4 links.
• UI shows preview + download options.

⸻

Limitations
• Public posts only (private/region-blocked won’t work).
• Relies on Instagram HTML structure (subject to change).
• Proxies have quotas (GAS ~20k/day).

⸻

License

MIT

---
