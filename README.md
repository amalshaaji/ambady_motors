# Ambady Motors

Serve this folder with any static host, or run `python3 -m http.server 8080` and visit http://localhost:8080.

The supplied phone number +91 92493 44804 is configured in app.js, contact links and structured data. Test WhatsApp receipt and calling before launch. Confirm the street address, business hours, service promises and location pin with the owner. Hours are deliberately unverified; add an Asia/Kolkata opening-hours schedule and live status once confirmed. The map is a decorative placeholder with a Google Maps search link, not an exact location pin.

Semantic HTML, custom responsive CSS, inline motorcycle illustration and SVG icons, vanilla ES module, Tailwind CDN with custom configuration, and AutoRepair structured data. No build tooling required. External dependencies: Tailwind CDN and optional Google Fonts (system fallbacks supplied). For maximum production performance, replace the Tailwind runtime CDN with compiled CSS; the custom stylesheet already provides the complete layout. Lighthouse scores require measurement on the deployed host and are not guaranteed.

## Phase 4 — Location and SEO

Location content uses the supplied locality only. Replace the Google Maps search URL with the confirmed business place link and add a street address when verified. The decorative area preview is explicitly labelled, and hours remain unconfirmed. After obtaining confirmed hours, add `openingHoursSpecification` to the JSON-LD and use the same schedule for the hours table and live header badge (Asia/Kolkata timezone). Add the final deployment URL as a canonical URL, `og:url`, and schema `url` after hosting is chosen. No coordinates, phone number or business hours have been invented.

Listing address and regular hours are now configured from the supplied Google listing. The live badge uses Asia/Kolkata, refreshes every 30 seconds and does not account for exceptional holiday closures. Include hours.js with the published files.
