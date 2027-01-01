# MAHSUA India (`mahsua-india`)

Internal maintainer guide for the **MAHSUA** static website hosted on GitHub Pages at **https://mahsua.com**.

This repository contains the main brand hub, daily Rewa–Satna news bulletins, government/private job listings, **Mahsua Digital** (CSC / MP Online / printing / photo studio services), and **Mahsua Mart** (41-product local catalog with WhatsApp checkout). There is no build step—plain HTML, CSS, and JavaScript are served directly from the `main` branch.

---

## Site Sections

| Section | File(s) | Live Path | Notes |
| --- | --- | --- | --- |
| Homepage | `index.html` | `/` | Divisions, offices, WhatsApp enquiry form |
| Jobs Index & Posts | `jobs.html`, `jobs/*.html` | `/jobs.html`, `/jobs/<slug>.html` | Searchable listings (3 posts currently) |
| News Index & Bulletins | `news.html`, `news/*.html` | `/news.html`, `/news/<slug>.html` | Daily Hindi/English bulletins (6 posts currently) |
| Mahsua Digital | `mahsua-digital/index.html` | `/mahsua-digital/index.html` | Bilingual (`en`/`hi`) store & services page; canonical currently points to `https://digital.mahsua.com/` |
| Mahsua Mart | `mahsua-digital/mahsua-mart.html` | `/mahsua-digital/mahsua-mart.html` | 41-product catalog, variants/combos, JSON-LD `ItemList`, WhatsApp checkout |

**External sibling sites linked from `index.html`:** `technology.mahsua.com`, `games.mahsua.com`, `apps.mahsua.com`, `blog.mahsua.com`, and `mbill.mahsua.com` (Admin).

---

## Tech Stack

- **Core:** HTML5, CSS3 (inline glassmorphism design system + CSS custom properties for light/dark mode), vanilla JavaScript
- **CDNs:** Tailwind CSS Play CDN (`cdn.tailwindcss.com`), Font Awesome 6, Google Fonts (`Outfit`, `Cinzel`, `Noto Sans Devanagari`)
- **Integrations:** Google Analytics (`gtag.js`), Google AdSense (`ads.txt`), Google Search Console verification meta tag, WhatsApp deep links (`wa.me`) for enquiries and orders
- **Hosting:** GitHub Pages (`main` branch) with custom domain via `CNAME` (`mahsua.com`)

---

## Folder Structure

```text
mahsua-india/
├── index.html                  # Main homepage
├── jobs.html                   # Jobs listing & search page
├── news.html                   # News listing & search page
├── jobs/                       # Individual job post HTML pages (3)
├── job_assets/                 # Images for job posts
├── news/                       # Individual news bulletin HTML pages (6)
├── news_assets/                # Images for news posts
├── mahsua-digital/
│   ├── index.html              # Mahsua Digital services page
│   ├── mahsua-mart.html        # Mahsua Mart catalog & WhatsApp cart (41 products)
│   └── mahsua-mart-assets/     # Product images
├── assets/                     # Homepage & brand images
├── css/styles.css              # Legacy stylesheet (not linked by HTML pages)
├── js/script.js                # Legacy script (not linked by HTML pages)
├── test/index.html             # Staging copy of index.html (marked noindex, nofollow)
├── CNAME                       # Custom domain (mahsua.com)
├── ads.txt                     # Google AdSense seller verification
├── robots.txt                  # Crawler rules + sitemap pointer
├── sitemap.xml                 # Search engine URL list
├── favicon.ico / favicon.png   # Site icons
├── LICENSE                     # Proprietary — All Rights Reserved
└── README.md                   # This file
```

> **Note:** Active pages inline their own CSS and JS. Do not edit `css/styles.css` or `js/script.js` expecting live pages to update.

---

## Local Preview

Open HTML files directly in a browser, or run a lightweight local server from the repo root so relative paths (`./`, `../`) behave like production:

```bash
# Python
python -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000`.

---

## Content Maintenance Checklists

### Adding a News Post
1. Add the thumbnail/banner image to `news_assets/` (keep compressed; prefer <200 KB).
2. Duplicate the latest file in `news/` (e.g., `news/subah_ki_taja_khabre_rewa_satna_29_dec_2026.html`) and update:
   - `<title>`, meta description, canonical URL, OG/Twitter tags, and JSON-LD
   - Heading, date, image path (`../news_assets/...`), and body content
3. Add a matching card at the top of `news.html` pointing to `./news/<new-file>.html`.
4. Update `sitemap.xml`: add a `<url>` entry for the new article and update `<lastmod>` on `news.html`.

### Adding a Job Post
1. Add the banner image to `job_assets/`.
2. Duplicate the latest file in `jobs/` and update metadata, canonical URL, image path (`../job_assets/...`), tables, and official links.
3. Add a matching card to `jobs.html`.
4. Keep footer legal links pointing to:
   - `https://technology.mahsua.com/pages/privacy-policy.html`
   - `https://technology.mahsua.com/pages/terms-and-condition.html`
5. Update `sitemap.xml`: add the new `<url>` entry and bump `<lastmod>` on `jobs.html`.

### Updating Mahsua Mart Products
1. Add the product image to `mahsua-digital/mahsua-mart-assets/`.
2. In `mahsua-digital/mahsua-mart.html`, update **both**:
   - The JavaScript products array (name, price, variants/offers, image path, category, description)
   - The JSON-LD `ItemList` in `<head>` (matching product entry **and** `numberOfItems`)
3. Bump `<lastmod>` for `mahsua-mart.html` in `sitemap.xml`.

### Repo Conventions
- **Dark/Light mode:** Use the shared `localStorage` key `theme` (`'light'` | `'dark'`) across all pages so user preference persists site-wide.
- **Language toggle:** `mahsua-digital/index.html` stores its language in `localStorage` under `mahsua_lang` (`'en'` | `'hi'`).
- **WhatsApp links:** Put actual newlines (`\n`) inside message strings *before* calling `encodeURIComponent()`—never hardcode `%0A` inside a string that gets URI-encoded.
- **Legal footer links:** Reuse the `technology.mahsua.com/pages/...` URLs rather than relative `privacy-policy.html` / `terms.html` / `disclaimer.html` paths (those files do not exist in this repo).

---

## Deployment & SEO

- **Deploy:** Commit and push to `main`. GitHub Pages publishes automatically to `https://mahsua.com` (via `CNAME`).
- **Keep in sync:** `CNAME`, `robots.txt`, `ads.txt`, and `sitemap.xml`.
- **Canonical check:** `mahsua-digital/index.html` currently uses `https://digital.mahsua.com/` for canonical/OG/JSON-LD URLs, while `index.html` links to `./mahsua-digital/index.html` and `sitemap.xml` only lists `mahsua-mart.html`. Confirm which URL is canonical before editing either.

---

## Maintenance Backlog

- [ ] Compress oversized images (`news_assets/image10.jpg` ~980 KB, `favicon.png` ~353 KB, `assets/mahusa logo.png` ~290 KB) and consider converting to WebP.
- [ ] Extract shared header, footer, theme script, and styles (or adopt a static site generator like Astro/Eleventy) to reduce per-page duplication.
- [ ] Move the 41-product dataset out of `mahsua-digital/mahsua-mart.html` into a separate `products.json` file.
- [ ] Audit and remove unused assets (`assets/market.jpg`, `assets/publication.jpg`, `assets/research.jpg`), `test/index.html` (when no longer needed), and legacy `css/styles.css` / `js/script.js`.
- [ ] Replace Tailwind Play CDN with a compiled stylesheet for faster mobile load times.
- [ ] Review whether the custom comet cursor (`#cursor-dot`) should remain enabled on content-heavy news/job pages.
- [ ] Consider renaming `assets/mahusa logo.png` (typo + space) and updating all references/OG URLs together.
- [ ] Review the homepage tagline in `index.html` to replace the borrowed Google mission phrasing with MAHSUA's own tagline.

---

## Offices & Contact

- **MAHSUA India:** Rewa, Madhya Pradesh, India, 486114
- **MAHSUA Singapore:** 244 South Bridge Rd, Singapore 058793
- **Enquiries:** https://mahsua.com/#contact

*(WhatsApp enquiry and order phone numbers are configured inside `index.html` and `mahsua-digital/mahsua-mart.html`.)*

---

## License

Copyright © 2026–2027 **MAHSUA**. **All Rights Reserved.**

See [LICENSE](./LICENSE) for full terms. No part of this repository, its code, brand assets, or content may be copied, modified, or redistributed without prior written permission from MAHSUA.
