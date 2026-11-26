# TravelVista Ltd website

The TravelVista website (V3 premium design). Every page is a hand-built HTML file in `public/`.
Next.js is kept only as the build step, so the Vercel project and its GitHub connection keep working unchanged:
`npm run build` copies `public/` into the `out` folder, which is the live website.

## Requirements
- Node.js 20.9 or newer

## Commands
```bash
npm install        # install once
npm run build      # builds the live website into the "out" folder
npm start          # serves the built "out" folder locally
```
For a quick look without building, serve the `public` folder with any static server, for example `npx serve public`.

## Putting it live
- **Vercel (current):** push to the `main` branch on GitHub and Vercel publishes it. Any other branch gets a private preview link first.
- **Hostinger / any file hosting:** run `npm run build`, then upload everything inside `out` to `public_html` (the included `.htaccess` handles clean addresses).

## Where things are
| What | File |
|---|---|
| Homepage | `public/index.html` |
| Every other page | `public/<page-name>.html` (for example `public/france-visa-from-uk.html`) |
| Base design, menus, forms, tools | `public/assets/styles.css`, `public/assets/site.js` |
| V2/V3 design layers | `public/assets/v2/`, `public/assets/v3/` (loaded on every page after the base files) |
| Premium polish: search bar, button hovers, scroll reveals, back-to-top ring | `public/assets/v3/v34.css`, `v34.js` |
| Homepage passport flip-book and boarding pass | `public/assets/v3/tv5-hero.css`, `tv5-hero.js` |
| Translations (fr, ar, bn, hi, tr, ur) | `public/assets/i18n/*.json` (text is matched by each element's `data-i` key) |
| Visa approval photos | `public/assets/approvals/` |
| Appointment updates data | `public/assets/appointments.json` |
| 404 page | `public/404.html` |
| Sitemap and robots | `public/sitemap.xml`, `public/robots.txt` |
| Clean addresses on Vercel | `vercel.json` (`/page-name` serves `page-name.html`; old `.html` links redirect) |

When you add a page, add it to `public/sitemap.xml` too.

The previous Next.js version (React pages in `app/` and `components/`) is in the Git history before this change.
