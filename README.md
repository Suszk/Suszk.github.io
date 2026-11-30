# Denvibes — React website

Vite + React 19 + React Router. No UI framework; one stylesheet (`src/styles.css`).

Look: white, minimal and luxurious. Warm off-white background, black type, frosted white glass, Instrument Serif italic accents. Acid lime (`--accent: #ccff00`) is kept to roughly 10%: header button, marker highlights, small dots. Interactive effects live in `src/components/fx.jsx` and respect reduced-motion settings.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production files in /dist
```

## Where things live

| What | File |
|---|---|
| All copy, services, projects, team, socials | `src/data/site.js` |
| Colours, fonts, spacing (top of file) | `src/styles.css` |
| Pages | `src/pages/` (Home, About, Services, Service, Work, ProjectPage, Insights, FAQ, Contact, Legal, NotFound) |
| FAQ, process, team mix | `faqs`, `process`, `teamComposition` in `src/data/site.js` |
| Command menu, FAQ search, team grid, process, brief builder | `src/components/interactive.jsx` |
| Insights articles (text, stats, sources) | `src/data/articles.js` |
| Projects (all work + detailed project pages) | `src/data/projects.js` → pages at `/work/:slug` |
| Service page extras (promise, steps, examples, pipelines) | `src/data/serviceDetails.js` |
| Service demos (stepper, pipeline, calendar, before/after, wireframe, 3D box) | `src/components/serviceKit.jsx` |
| 3D exhibition stand (three.js, lazy-loaded) | `src/components/Stand3D.jsx` |
| Portfolio images | `public/work/*.webp` |
| Work index (cursor preview) | `src/components/WorkList.jsx` |
| Header / footer / CTA | `src/components/` |

Add a project or service by adding an object to `site.js`; pages pick it up automatically.

## Before launch

1. **Images** – project images load from the Revolution X Framer site (`framerusercontent.com`); logo, video, client logos and team photos load from the old WordPress uploads. Copy them into `public/images/` and set `WP = '/images'` in `site.js`. Add photos for Harshith, Kriztian and Jay (`photo:` field in `team`).
2. **Contact form** – create a free Formspree/Getform form, copy `.env.example` to `.env`, paste the URL into `VITE_FORM_ENDPOINT`. Without it, the form opens the visitor's email app.
3. **Legal pages** – paste your real Privacy Policy and Terms into `src/pages/Legal.jsx`.
4. **Service copy** – Digital Strategy is based on your current page; the other five are draft copy to review.

## Hosting

- **Vercel / Netlify**: import the repo, build `npm run build`, output `dist`. SPA rewrites are already set up (`vercel.json`, `public/_redirects`).
- **cPanel / shared hosting**: upload the contents of `dist/` and add an `.htaccess` rewriting all paths to `index.html`.

Old WordPress URLs like `/digital-strategy/` and `/projects/` still resolve.
