# Shreeji Xerox & Online Center

Static, responsive website for Shreeji Xerox & Online Center. The site's content, shop information, navigation, brand identity, and theme are managed in one JSON file: [`assets/data/site.json`](assets/data/site.json).

## Editing the site

Edit `assets/data/site.json` to update the website. It is plain JSON, so keep property names and string values in double quotes and do not leave a trailing comma.

- `site.brand`, `site.social`, and `site.navigation` control the shop name, logo letter, social links, and main menu.
- `site.contact` controls the phone and WhatsApp numbers, address, opening hours, timezone, and map links. Use 24-hour `HH:MM` values for `opens` and `closes`; set both to `null` for a closed day.
- `site.theme.tokens` contains CSS custom properties for colors, fonts, and sizing. Change the values to re-theme the existing layout. `themeColor` controls the browser theme color.
- `site.services` is the loopable service directory. Add, remove, or edit objects to change the cards and searchable terms. `category` must match one of the values in `site.pages.services.filters`.
- `site.pages` contains each page's title, description, headings, copy, and repeatable sections. Service details, home-page categories and steps, privacy sections, and filters are rendered from arrays.

The page files (`index.html`, `services.html`, `online-services.html`, `print-services.html`, `contact.html`, and `privacy.html`) select which `site.pages` entry to display. If you add another page, create a matching HTML shell with its `data-page` key.

## Preview

Because the browser loads the JSON file with `fetch()`, open the site through a local web server rather than directly as a `file://` URL. For example, with Node.js installed, run this from the project directory:

```powershell
npx.cmd serve .
```

Then open the local address printed by the server. GitHub Pages serves the same static files in production; no build step, CMS, or backend is required.