# McCandless Web Studio: main website

Plain HTML, CSS and JavaScript, no build step. The website lives in `public/`. Hosted on Cloudflare (static assets, see `wrangler.jsonc`).

## What's here
- `index.html`, `styles.css`, `main.js`: the studio site
- `samples/tidewater/`, `samples/mesa-grove/`, `samples/corner-bracket/`: three sample sites for made-up businesses (noindex). Photos are free Unsplash stock photos in each sample's `img/` folder, listed on `credits.html`.
- `credits.html`: fonts, photos and fact sources
- `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `_headers`

## Deploy (Cloudflare Pages)
Workers & Pages → Create → Pages → Connect to Git → pick this repository. Framework preset: None. Build command: empty. Output directory: `/`. Every push to `main` redeploys.

Custom domain: www.mccandlesswebstudio.com. Don't touch the domain's MX (email) records.

## Before launch
1. Add `hello@mccandlesswebstudio.com` as an alias on matt@ (the site and form send there).
2. When Trevor's booking page exists, paste its link into `BOOKING_URL` at the top of `main.js`.

## Keep in sync
Prices must match the HQ Prices tab: Starter $500 + $99/mo, Growth $1,000 + $199/mo.
