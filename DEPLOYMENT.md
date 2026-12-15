# Launch guide

## Publish files

Upload these files together, preserving their relative paths:

- index.html
- styles.css
- app.js
- favicon.svg
- robots.txt
- 404.html

Any static web host can serve this site. No build step or package installation is needed. Keep documentation files out of the published folder if uploading manually.

For local preview, run `python3 -m http.server 8080 --bind 127.0.0.1` from this directory and open http://127.0.0.1:8080. Use HTTP for preview: ES modules may be blocked when opening the HTML through a file URL.

## Required business configuration

1. The supplied number +91 92493 44804 is configured for WhatsApp, call links and structured data. Verify message receipt and calling before launch.
2. Confirm all advertised services, OEM parts wording, pickup availability and compatibility with the owner.
3. Replace Google Maps search links with the verified workshop place link and add the exact street address.
4. Confirm business hours, update the visible table and header, and add matching openingHoursSpecification in the JSON-LD. Calculate live opening status in Asia/Kolkata only after the schedule is verified.

## After choosing the domain

Add the final HTTPS URL as the canonical URL, og:url and JSON-LD url. Create sitemap.xml for that URL and reference it from robots.txt. No placeholder domain is included in this project.

## Before going live

Finish the checks in QA.md, test a real booking message and phone call, and run Lighthouse against the hosted site. Verify HTTPS, redirects, the 404 page and mobile layouts. The requested 95+ Lighthouse target has not yet been measured. Tailwind's runtime CDN is included as requested; a compiled stylesheet should be evaluated before production for performance and reliability.

No deployment has been performed by these preparation steps.

Listing address and regular hours are now configured from the supplied Google listing. The live badge uses Asia/Kolkata, refreshes every 30 seconds and does not account for exceptional holiday closures. Include hours.js with the published files.
