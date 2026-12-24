# F&H Website SEO Audit â€“ Implemented Changes

Project: `https://www.fhalignersanddentalclinic.com/`
Hosting: Vercel
DNS: Hostinger

## Changes made in this project copy

1. **Homepage metadata:** Updated the homepage meta description to 154 characters and kept the same text in the initial HTML and React SEO component.
2. **Security headers:** Added `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, HSTS and `Permissions-Policy` through `vercel.json`.
3. **Asset caching:** Added a one-year immutable cache policy for Vite's versioned `/assets/` files.
4. **Image optimisation:** Converted imported photographic assets to WebP and updated React imports. The 21 imported images went from approximately 24.33 MB combined to 1.18 MB combined in this source copy (about 95% smaller). Actual page transfer depends on which images are loaded.
5. **Hero preload:** Added a WebP hero image in `public/` and preloaded it from `index.html`.
6. **Font loading:** Moved Google Fonts loading from CSS `@import` to `<link>` tags with preconnect hints in the document head.
7. **Accessibility:** Added a keyboard-visible â€œSkip to contentâ€ link and one shared `<main>` landmark. Converted the former nested page-level `<main>` wrappers to `<div>` wrappers to avoid nested main landmarks.
8. **Not-found handling:** Added a branded `public/404.html`, changed unknown client-side routes to a not-found view, and changed Vercel rewrites to known routes only so unrelated URLs can receive Vercel's 404 response.
9. **AI discovery:** Added `public/llms.txt` with verified clinic details and key site URLs.
10. **Structured data:** Added the existing official Instagram, Facebook and YouTube URLs to the Dentist schema's `sameAs` list. Added FAQPage JSON-LD generated from the visible FAQ question/answer data.
11. **Git hygiene:** Added `.env`, `.env.*` and `.vercel` to `.gitignore`, while allowing `.env.example`.

## Audit findings that were already present (false positives from raw-HTML scanning)

- The homepage already has one H1 in `src/components/Hero/Hero.jsx`.
- H2/H3 headings already exist across the main pages.
- Images already exist and all JSX `<img>` elements were found to have `alt` attributes.
- Internal links already exist in navigation, footer, FAQ and treatment pages.
- Phone, address and Google Maps links already exist in the footer/contact page.
- Instagram, Facebook and YouTube links already exist in the footer.
- Google Analytics is already loaded with `async`; the module entry script is a module script and is deferred by browser behavior.

The audit's â€œ0 wordsâ€ / â€œno H1â€ / â€œno imagesâ€ findings arise because Vite initially serves a small React app shell and React inserts the page content after JavaScript runs. The project remains client-rendered after these changes. This is the largest remaining SEO architecture item.

## Not changed yet â€“ requires verification or owner input

1. **Prerendering / SSR:** The site still needs a compatible static-prerender or SSR implementation so important page text, headings, metadata and schema are present in the HTML response without depending on client-side JavaScript. This is a larger architectural change and should be planned separately rather than installing an unverified plugin.
2. **Content Security Policy (CSP):** Not enabled yet. Google Analytics, Google Fonts, the Google Maps iframe and inline styling need a tested policy. A restrictive guessed policy could break the site.
3. **SPF and DMARC:** Not changed because the domain's email provider is unknown. Check Hostinger DNS MX records and identify every legitimate sending service before publishing SPF/DKIM/DMARC records. Do not add multiple SPF records.
4. **Clinic coordinates:** Not added to schema because exact coordinates for the clinic's Google Maps pin were not verified in the supplied project. Use the coordinates from the clinic's actual Google Business Profile pin.
5. **Privacy Policy:** No policy page existed in the uploaded project. A clinic-approved policy should describe actual analytics and enquiry-data handling before publication.
6. **Sensitive file exposure:** The uploaded source archive contained a `.git` directory, but it was excluded from this delivery ZIP and is not part of Vite's `dist` output. No `.env`, `wp-config.php`, `phpinfo.php` or `.htpasswd` file was found in the uploaded project copy. Confirm the Vercel output directory is `dist` and test the live URLs after deployment.
7. **X-XSS-Protection:** Not added because this legacy header is obsolete; CSP is the modern control.
8. **HTTP/2 / HTTP/3:** Vercel's edge platform handles modern HTTP protocols; no project-level change was made for the audit's unconfirmed result.

## Validation status

- JavaScript/JSX syntax was parsed across 18 source files with no syntax errors.
- `vercel.json` parsed as valid JSON.
- All local image imports were checked; no missing imported image assets were found.
- The single shared `<main>` landmark and required static files were checked.
- A full `npm run build` was **not completed** in the sandbox because `npm ci` timed out while fetching dependencies. Run the build locally before deployment.

## Before deployment

From the project root in PowerShell:

```powershell
npm ci
npm run build
```

Confirm the Vercel project uses:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

After deployment, check:

```powershell
curl.exe -I https://www.fhalignersanddentalclinic.com/
curl.exe -I https://www.fhalignersanddentalclinic.com/this-page-should-not-exist
curl.exe -I https://www.fhalignersanddentalclinic.com/llms.txt
curl.exe -I https://www.fhalignersanddentalclinic.com/.env
curl.exe -I https://www.fhalignersanddentalclinic.com/.git/config
```

Expected: the homepage returns 200; a nonexistent URL and sensitive-file test URLs return 404; `llms.txt` returns 200. The homepage response should include the configured security headers.
