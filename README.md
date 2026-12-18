# Ambady Motors

The workshop website for Ambady Motors, built with Vite, React, TypeScript, Tailwind CSS, GSAP (ScrollTrigger, CustomEase, SplitText) and Lenis smooth scrolling. React Bits-style components (SplitReveal, SpotlightCard, Magnet, CountUp, DecryptedText) live in `src/components/bits`.

The page is pre-rendered to static HTML at build time, so every heading, FAQ and business detail is in `dist/index.html` for search engines and visitors without JavaScript. React then hydrates the page for the estimator, opening-hours badge and animations. Visitors who prefer reduced motion get no preloader, no smooth scrolling and no pinned sections; phones get a vertical stack instead of the horizontal garage bay.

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
- `src/lib/data.ts`: phone number, links, services, bike categories, inspection points, metrics and FAQ text. Keep FAQ text in step with the JSON-LD.
- `src/lib/hours.ts`: India-time opening-hours logic.
- `src/lib/motion.ts`: GSAP plugin registration, the `throttle` CustomEase and the preloader hand-off.
- `src/components/`: one file per section (Preloader, Hero, GarageBay, Services, Diagnostics, Metrics, Estimator, Info).
- `public/`: images, fonts (with licences), favicons, robots.txt, sitemap.xml, llms.txt and 404.html, copied to `dist/` as-is.

Production: https://ambadymotors.online/ . GitHub main deploys automatically through Vercel, which runs `npm run build` and serves `dist/` (see `vercel.json`).
