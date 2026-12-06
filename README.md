# Juniper & Bay

Static website for Juniper & Bay, the fine-dining restaurant at 3 Preston Street, Como, Western Australia.

The first version follows the approved v2 mockups: a dark dining-room hero, cream story and degustation bands, the signature duck, a gallery strip, the $71 / $93 set menus, and location and contact. Copy is taken from the current homepage and the dinner, dessert and group menus. Anything that was not in those files is marked **TODO** on the menus page.

## Preview

From this folder:

```bash
python3 -m http.server 4173
```

Open `http://127.0.0.1:4173/`. Pages are `index.html`, `menu.html` and `404.html`.

`css/site.css` is the stylesheet source. The pages inline it so the first paint does not wait on a second request. After editing the CSS, run:

```bash
python3 scripts/inline-css.py
```

## Deploy

The site is plain HTML, CSS and JS. Any static host works. Point the domain `juniperandbay.com.au` at the host and serve the repository root.

- **Netlify or Vercel:** import the repository, leave the build command empty, and set the publish directory to the repository root. Add `juniperandbay.com.au` as a custom domain. For a clean 404, Netlify uses `404.html` automatically; on Vercel, add a rewrite or keep `404.html` as the not-found page.
- **GitHub Pages:** push the `main` branch (or a `gh-pages` branch) and set Pages to deploy from the root. In the repository settings, use a custom domain of `juniperandbay.com.au` and add the DNS records GitHub shows. HTTPS is turned on in that same settings page.
- **Any other host** (S3, nginx, Cloudflare Pages): upload the files as they are and set the index document to `index.html`.

`robots.txt` and `sitemap.xml` already use the `https://juniperandbay.com.au/` origin.

## Swap a photograph

Food and gallery frames are SVG placeholders in `img/placeholders/`. Each one is a normal `<img>`, so replacing it is a one-line change. Point `src` at the new file and keep `width`, `height`, `alt`, `loading` and `decoding`. Prefer AVIF and WebP with `srcset` and `sizes`, the same pattern as the dining-room hero in `index.html`. Do not display the round logo larger than 314 pixels; that is the master file’s native size. The header uses a cream-on-transparent version made from that master so the mark reads on the dark background.

## Fonts and motion

Cormorant Garamond (headings, with Merriweather in the font stack) and Open Sans (text) are self-hosted, subset to Latin, and set to `font-display: swap`. See `fonts/OFL.txt`.

GSAP and ScrollTrigger are the local files in `vendor/` (GSAP 3.12.7). They load with `defer` and only animate `transform` and `opacity`. `prefers-reduced-motion: reduce` skips them. Text is readable if JavaScript does not run.

The map is a click-to-load facade. Google’s embed is not requested until someone chooses “Load the map”.

## TODOs

Listed in full on the menus page, under “To confirm”:

- Real photographs for the duck, the gallery, and the candlelit table from the mockup.
- Dessert price: $26 on the dinner menu, or $24 on the dessert menu.
- Friday’s maximum for fixed-price dining (the source names both 8 and 6).
- Group menu price: $93 on the card, or a range of $71 to $93 on the homepage.
- Wine list PDF (linked from the old site, not in the source files).
- New Year’s Eve 2026 courses and price (only the title graphic was supplied).
- A published closing time. Service is “5.30pm – late”; last kitchen orders are 9pm.
- Whether the old TalkBox mailing-list button should return.
