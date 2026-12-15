# Deployment

The GitHub repository amalshaaji/ambady_motors is connected to Vercel project ambady-motors. Pushes to main deploy automatically. Production domain: https://ambadymotors.online/ . The www domain redirects to the apex.

No build step or dependency installation is needed. Vercel configuration is in vercel.json. Documentation and QA artifacts are excluded by .vercelignore.

For another static host, publish index.html, styles.css, app.js, hours.js, favicon.svg, robots.txt, sitemap.xml, 404.html, WebP images and assets/fonts with the same relative paths. Serve ES modules over HTTP. Keep font license files with the fonts.

The phone number, locality and regular operating hours are configured from supplied workshop information and the Google listing. Holiday exceptions need manual updates. See QA.md for test coverage and measured Lighthouse scores.
