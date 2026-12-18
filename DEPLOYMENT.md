# Deployment

The GitHub repository amalshaaji/ambady_motors is connected to Vercel project ambady-motors. Pushes to main deploy automatically. Production domain: https://ambadymotors.online/ . The www domain redirects to the apex.

Vercel installs dependencies with `npm ci`, runs `npm run build` and serves the `dist/` folder, as set in vercel.json. Hashed build files are served from `/static/` with long-lived caching. Documentation is excluded by .vercelignore.

For another static host, run `npm run build` and publish the contents of `dist/` with the same relative paths.

The phone number, locality and regular operating hours are configured from supplied workshop information and the Google listing. Holiday exceptions need manual updates.
