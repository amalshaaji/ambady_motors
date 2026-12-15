# Ambady Motors

A static HTML, CSS and vanilla JavaScript website with service preselection, structured WhatsApp booking, a direct Google review link, local business schema and an India-time opening-hours badge.

Preview with `python3 -m http.server 8080 --bind 127.0.0.1`, then visit http://127.0.0.1:8080. Use HTTP rather than opening index.html as a file because JavaScript uses ES modules.

No packages, build step, runtime CDN or external fonts are required. Inter and Barlow Condensed are served locally; licenses are in assets/fonts. Responsive WebP images keep mobile downloads small.

Production: https://ambadymotors.online/ . GitHub main deploys automatically through Vercel. Publish index.html, styles.css, app.js, hours.js, favicon.svg, robots.txt, sitemap.xml, 404.html and the referenced assets, preserving directory structure. See QA.md for validation and remaining device-level checks.

The workshop phone and regular hours are configured from owner-provided information and the Google listing. Exceptional holiday hours are not tracked. Browser testing verifies call links and WhatsApp handoff without placing calls or sending messages.
