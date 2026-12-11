# Shreeji Xerox & Online Center

Static, responsive website for Shreeji Xerox & Online Center. The site's content, shop information, navigation, brand identity, and theme are managed in one JSON file: [`assets/data/site.json`](assets/data/site.json).

## Search engines

The public site URL is `https://parthiv105.github.io/Shreeji-Online-Center.github.io/`.

- `sitemap.xml` lists the public pages for search-engine discovery.
- `robots.txt` allows crawling and points crawlers to the sitemap.
- Each page has a canonical URL and Open Graph URL. LocalBusiness structured data is generated from the shop information in `assets/data/site.json`.
- Page titles and descriptions are maintained in each page's `meta` object in `assets/data/site.json`.

If the site moves to a custom domain or its public URL changes, update `site.url` in `assets/data/site.json`, the canonical and `og:url` values in each HTML shell, and the URLs in `robots.txt` and `sitemap.xml`. After deployment, submit the sitemap URL in Google Search Console or Bing Webmaster Tools. Ownership verification codes must come from the respective search engine account; do not copy a placeholder code into the site.

## Editing the site

Edit `assets/data/site.json` to update the website. It is plain JSON, so keep property names and string values in double quotes and do not leave a trailing comma.

- `site.brand`, `site.social`, and `site.navigation` control the shop name, logo letter, social links, and main menu.
- `site.contact` controls the phone and WhatsApp numbers, address, opening hours, timezone, and map links. Use 24-hour `HH:MM` values for `opens` and `closes`; set both to `null` for a closed day.
- `site.theme.tokens` contains CSS custom properties for colors, fonts, and sizing. Change the values to re-theme the existing layout. `themeColor` controls the browser theme color.
- `site.services` is the loopable service directory. Add, remove, or edit objects to change the cards and searchable terms. `category` must match one of the values in `site.pages.services.filters`.
- `site.pages` contains each page's title, description, headings, copy, and repeatable sections. Service details, home-page categories and steps, privacy sections, and filters are rendered from arrays.

The page files (`index.html`, `services.html`, `online-services.html`, `print-services.html`, `contact.html`, and `privacy.html`) select which `site.pages` entry to display. If you add another page, create a matching HTML shell with its `data-page` key.

Each HTML page loads shared styles from `assets/css/site.css` and only its page styles from `assets/css/pages/`; online and print pages reuse `details.css`. Keep page-only styles in these files so other pages do not download them. Each page also loads its own JavaScript entry from `assets/js/pages/`. Shared navigation, metadata, theme, links and other reusable behavior live in `assets/js/shared.js`; the online and print service pages also reuse `assets/js/details.js`.

The existing [`LICENSE`](LICENSE) is the MIT License for the site's software. Confirm that this is the intended license before redistributing the code; it does not grant rights to third-party services or marks.

## Preview

Because the browser loads the JSON file with `fetch()`, open the site through a local web server rather than directly as a `file://` URL. For example, with Node.js installed, run this from the project directory:

```powershell
npx.cmd serve .
```

Then open the local address printed by the server. GitHub Pages serves the same static files in production; no build step, CMS, or backend is required.
