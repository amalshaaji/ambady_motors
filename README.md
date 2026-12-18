# Ambady Motors

The workshop website for Ambady Motors, built with Vite, React, GSAP and components adapted from React Bits (SplitText, SpotlightCard, ClickSpark, Magnet and LogoLoop in `src/components/reactbits`).

The page is pre-rendered to static HTML at build time, so every heading, FAQ and business detail is in `dist/index.html` for search engines and visitors without JavaScript. React then hydrates the page for the booking form, opening-hours badge and animations. All motion is turned off for visitors who prefer reduced motion.

## Develop

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

`npm run build` builds the client, renders the app on the server and writes the result into `dist/index.html` (see `scripts/prerender.mjs`).

## Where things live

- `index.html`: page template with SEO metadata and the LocalBusiness/FAQ JSON-LD.
- `src/lib/data.js`: phone number, links, services, brands and FAQ text. Keep FAQ text in step with the JSON-LD.
- `src/lib/hours.js`: India-time opening-hours logic.
- `src/lib/useSiteMotion.js`: page-wide GSAP and ScrollTrigger animations.
- `public/`: images, fonts (with licences), favicons, robots.txt, sitemap.xml, llms.txt and 404.html, copied to `dist/` as-is.

Production: https://ambadymotors.online/ . GitHub main deploys automatically through Vercel, which runs `npm run build` and serves `dist/` (see `vercel.json`).
