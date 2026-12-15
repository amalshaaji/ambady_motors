# Live quality checks — 15 December 2026

Production source: 611f1d9; https://ambadymotors.online/

## Mobile Lighthouse

Performance 97; accessibility 100; best practices 100; SEO 100. Largest contentful paint: 2.3 seconds. Local Lighthouse 13.8.0 mobile audit; scores vary with network and environment. HTML and JSON reports are saved locally in output/qa/lighthouse-mobile-final.report.* and excluded from Git and deployment.

## Browser checks completed

- All six service cards select the matching booking service on the published site.
- Model input rejects whitespace-only text.
- Valid booking generates the correct encoded phone, category, model and service in the WhatsApp URL, with a fallback link.
- Mobile menu opens and closes; Escape works.
- No horizontal overflow at 390px viewport width; the mobile WebP is selected.
- Desktop rendering checked after removing the Tailwind runtime.
- Call links target +919249344804; the directions link matches the verified listing.
- The official direct review link opens the Ambady Motors Write a Review dialog.
- Live page loads only its local app.js entry script; fonts and images are hosted locally.

No calls were placed, WhatsApp messages sent or reviews posted. Actual phone-app handoff and Safari/Firefox checks remain device-level verification tasks.
