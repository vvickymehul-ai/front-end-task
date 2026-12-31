# Northwind Goods — E-Commerce Storefront

A responsive, zero-dependency e-commerce web app built with plain HTML, CSS, and JavaScript. It runs directly in a browser with no build tools, package installs, or external assets.

## Features

- **Product catalog** — 12 products across 4 categories with custom inline SVG artwork, ratings, badges, and sale pricing
- **Search, filter & sort** — live keyword search, category chips, and sorting by price, rating, or name
- **Product detail view** — modal with description, specs, and add-to-cart action
- **Shopping cart** — add/remove items, adjust quantities, promo code (`SAVE10` for 10% off), free shipping threshold ($75), tax calculation, and order summary
- **Wishlist** — save products and move them into the cart
- **Demo checkout** — validated shipping/payment form that generates a confirmation and order number (no real payments processed)
- **Persistence** — cart, wishlist, and promo code are stored in `localStorage`
- **UX details** — toast notifications, keyboard-accessible controls, Escape/backdrop to close overlays, and a mobile-friendly layout

## Project Structure

```
.
├── index.html   # Page structure, header, catalog, drawers, and modals
├── styles.css   # Theme variables, layout, components, responsive breakpoints
├── data.js      # Product catalog and inline SVG product illustrations
└── app.js       # State, rendering, cart/checkout logic, and event handlers
```

## Getting Started

### Option 1: Open directly
Double-click `index.html`, or open it in any modern browser.

### Option 2: Serve locally (recommended)
```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```
Then visit `http://localhost:8000`.

## Using the Store

| Action | How |
| --- | --- |
| Browse products | Use category chips or the sort dropdown above the grid |
| Search | Type in the header search bar (matches name, category, description) |
| View details | Click a product image or title |
| Save for later | Click the heart icon on a product card |
| Add to cart | Click **Add to cart** on a card or in the detail modal |
| Apply discount | Enter `SAVE10` in the cart's promo field |
| Check out | Click **Checkout** in the cart drawer and complete the demo form |

Shipping is free when the discounted subtotal is at least $75; otherwise a flat $8 shipping fee applies. Estimated tax is 8% of the discounted subtotal.

## Customization

- **Products & artwork:** Edit `PRODUCTS` and `ART` in `data.js`. Each product has `id`, `name`, `category`, `price`, `rating`, `reviews`, `description`, `specs`, and palette colors (`color`, `accent`, `bg`).
- **Categories:** Update `CATEGORIES` in `data.js`.
- **Pricing rules:** Change `FREE_SHIPPING_THRESHOLD`, `SHIPPING_COST`, `TAX_RATE`, and `PROMO_CODE` at the top of `app.js`.
- **Theme:** Adjust the CSS custom properties in `:root` at the top of `styles.css`.

## Notes & Limitations

- This is a front-end demo: there is no backend, user accounts, real inventory, or payment processing. Orders are not saved to a server.
- State is kept per-browser in `localStorage`; clearing site data resets the cart and wishlist.
- Works in current versions of Chrome, Edge, Firefox, and Safari.

## License

MIT — free to use and modify.
