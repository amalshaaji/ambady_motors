# Ambady Motors

Run `npm ci` and `npm run dev` for local development. Run `npm run build` to type-check, bundle and prerender the page into `dist/`. Run `npm run preview` to inspect it on port 4173.

## Workshop content

- Edit the service catalogue, durations, and checklists in `src/lib/workshop.ts`. Confirm the turnaround times with the workshop before publishing.
- Keep the footer details in `src/App.tsx` and the AutoRepair schema in `index.html` in sync. Verify the phone and Maps link when changing workshop details.
- The responsive Unsplash assets are in `public/photos` with a source list. Original inline illustrations live in `src/cad`.
- The drawer saves selected service names in local storage. The bike model, date and notes are included in a WhatsApp draft only on submission. The workshop must still confirm the appointment.
- Motion is set up in `src/lib/useChoreography.ts`. With reduced motion enabled, the site uses native scrolling without parallax, sticky photo panels or slide animations.

## Release checks

Test the navigation and drawer at phone and desktop widths. Expand the index, add and remove services, reload and check the count. Preview a checklist in print mode. Check the WhatsApp draft with a bike model, date and notes. Verify that Sunday dates are blocked.
