# Denvibes website (React + Vite)

- Dev: `npm install && npm run dev`
- Production build for InMotion (denvibes.com): `VITE_FORM_ENDPOINT=/contact.php npx vite build --base / --outDir dist` (remove dist/_redirects). `public/.htaccess` handles routing; `public/contact.php` sends the contact form to info@denvibes.com.
- Content: projects in `src/data/projects.js`, clients/services in `src/data/site.js`, articles in `src/data/articles.js`. Images in `public/media/`.
- Staging: staging.denvibes.com (cPanel). Build with noindex and deploy via the `denvibes-staging` branch.
