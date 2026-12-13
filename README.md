# U-Chuks Investment LTD

A static, frontend-only pharmaceutical wholesale and retail inquiry website built with HTML, CSS and vanilla JavaScript.

`index.html` is the long-form homepage. Its approved welcome hero remains first, followed by service, catalogue, wholesale, company, and contact information. The Enter Website button opens the existing site at `home.html`; homepage styles are isolated in `css/landing.css`, and product previews reuse the catalogue data in `js/products.js`.

The shared circular preloader is included on all site pages. It observes the page load event, has a short minimum display and a three-second failsafe, and skips normal same-site link transitions and browser history navigation.

The original mobile reference is preserved at `reference/website-reference.png`; the latest corporate redesign reference is at `reference/new-design-reference.png`.

## Run locally

Open `index.html` in a browser, or serve this folder with any static-file web server. No build step or package installation is required.

The welcome and site pages use lightweight CSS motion and IntersectionObserver reveals. Animations run once as content enters view and respect the visitor’s reduced-motion preference.

## Catalogue search

The catalogue page, shared header search and product-detail page use `window.PRODUCTS` in `js/products.js`. The catalogue currently contains 146 records: the 116 pre-existing entries and 30 additions. Existing entries are retained, including the site's explicit placeholder records. Search combines exact, prefix, partial and bounded edit-distance matching across product names and available catalogue fields; suggestions are debounced, highlight matching text in product names and catalogue details, and link to the existing product-detail page. Typo matches are identified as spelling suggestions, not medical alternatives.

Product records support generic and brand names, manufacturer, active ingredients, strength, dosage form, pack information, short descriptions and verification status. Some details were transcribed from package images already in the project; they have not been independently verified against current manufacturer or regulatory sources. Unconfirmed fields are left blank and product pages display the associated verification status. The catalogue does not establish registration, stock or availability.

The catalogue photo control previews a selected image but does not identify it. Customers must attach the photo themselves after opening WhatsApp for manual verification.

## Catalogue tools

The catalogue is ordered alphabetically by displayed product name and includes A-Z letter navigation. Customers can save products to a local favourites list and build a frontend-only wholesale enquiry list. Quantities are stored locally, and the final message opens WhatsApp as a request for price and availability confirmation; the site does not create an order or claim stock.

Recently viewed products are tracked on product-detail pages using localStorage. All stored lists contain catalogue product identifiers only and do not include customer personal information.

## GitHub Pages

The live website is published at [https://victoruzorchukwu17-dot.github.io/uchuks-investment-website/](https://victoruzorchukwu17-dot.github.io/uchuks-investment-website/) from the `main` branch root of [the public GitHub repository](https://github.com/victoruzorchukwu17-dot/uchuks-investment-website). GitHub Pages serves this static website directly without a build step. `sitemap.xml` and `robots.txt` use the published URL.

To update the site, commit and push changes to `main`. GitHub Pages republishes the repository root automatically.

For local development, open `index.html` directly or run a static server in the project folder. The VS Code Live Server extension is recommended. Keep the existing relative asset paths intact when moving or renaming files. GitHub Pages repository-subdirectory paths are supported.

To connect a custom domain later, add it in **Settings > Pages > Custom domain** in the repository, then configure the DNS records required by GitHub for that domain. Do not add a `CNAME` file or change DNS until you have a domain you own and have verified the settings GitHub provides.

## Before publishing

- Replace the demonstration company, contact and business-address information with details confirmed by the company.
- Replace the wordmark text in `js/main.js` and the SVG file `assets/icons/company-mark.svg` to update the shared logo. The page icon uses the same SVG.
- Confirm catalogue details against current packaging and reliable manufacturer sources before publishing them as verified product facts. The catalogue does not represent confirmed stock or availability.
- Add approved product photographs under `assets/images/products/` and update each product's `image` path. Missing photographs are intentionally shown as placeholders.
- Replace `assets/images/hero-pharmacy.jpg` and `assets/images/pharmacy-team.jpg` with approved company photography if desired. They are illustrative stock images, not product or company-owner photographs.
- The About page uses the same clearly labelled illustrative stock image until an approved company photograph is available.
- The configured business WhatsApp number is stored in international format using digits only in `window.SITE_CONFIG.whatsappNumber` in `js/products.js`.
- The contact form only performs local validation. It does not submit or store messages.
- Product inquiry buttons open WhatsApp with a product-specific general inquiry when a business number is configured; otherwise they open the WhatsApp information page with the selected catalogue item.

This site is a general business-information template. Its content does not establish product availability, medical suitability, licensing, regulatory approval or readiness for pharmaceutical sales or distribution. Verify applicable business, product and regulatory requirements independently before commercial use.
