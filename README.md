# Purrfect Life

A multi-page responsive web application for cat care guides, breeds, adoption listings, and nutrition brands, built with HTML5, CSS3, and vanilla JavaScript.

## Features

- **Multi-Page Navigation:** Dedicated pages for Home (`index.html`), Cat Care (`care.html`), Breeds (`breeds.html`), and Adopt (`adopt.html`), with anchor navigation to `#D1` (Health & Nutrition).
- **Persistent Slide-Out Shopping Cart:** Add items from `Buy Now`, adjust quantities, view live totals, and persist cart state across pages via `localStorage`.
- **Live Search:** Instant filtering for product and info cards, plus search forwarding to `breeds.html?q=` from pages without cards.
- **Animated Canvas Background:** Floating HTML5 `<canvas>` paw prints and soft bokeh shapes in the site's palette.
- **Pure CSS Icons:** Geometric icons for paws, shopping cart, cat silhouette, and adoption house styled without emojis.
- **Responsive Layouts:** Breakpoints for desktop, tablets (`max-width: 960px`), and mobile (`max-width: 480px`).

## Project Structure

- `index.html` — Hero section, arched cat showcase, and pill-shaped nutrition brand cards.
- `care.html` — Daily cat care cards.
- `breeds.html` — Popular cat breed profiles.
- `adopt.html` — Adoptable cats with request actions.
- `style.css` — Theme variables, layout, cart drawer, CSS icons, and media queries.
- `script.js` — Canvas animation, search filtering, and cart state management.

## Running Locally

1. Keep all HTML, CSS, JS files and image assets (`Firefly.png`, `download__18_-removebg-preview.png`, and the product images) in the same folder.
2. Open `index.html` in a browser or run it via a local dev server (such as VS Code Live Server).

## Notes

- Checkout and adoption requests are client-side demo flows (no payment gateway or backend persistence).
