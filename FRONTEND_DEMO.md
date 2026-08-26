# Hoodie frontend product map

## Product purpose

Hoodie is positioned as a visual-first streetwear commerce concept built around a repeatable uniform: heavyweight material, controlled proportion, useful product information, and an editorial layer that explains how each piece behaves in use.

The demo intentionally has no backend. Cart, wishlist, comparison, recently viewed items, stock alerts, promo state, demo sessions, and completed-order context are stored in the browser with `localStorage`.

## Complete page flow

### Discovery and brand

- `/` — editorial home and collection entry points
- `/shop` — searchable, filterable, sortable catalogue
- `/collections/:slug` — durable collection landing routes
- `/lookbook` and `/lookbook/:slug` — visual stories with shoppable products
- `/journal` and `/journal/:slug` — material, construction, care, and styling education
- `/about` — positioning and working principles
- `/sustainability` — material-transparency direction and future proof points

### Product decision

- `/products/:slug` — product imagery, fit, material, measurements, care, variants, stock, quantity, restock request, wishlist, compare, related products, and recently viewed
- `/compare` — side-by-side decision support for up to three products
- `/size-guide` — measurement guidance
- `/faq` and `/contact` — objection handling and fit/support channel

### Conversion

- Global cart drawer — quick bag access from every public route
- `/cart` — complete bag review, quantity edits, promo demo, shipping estimate
- `/checkout` — contact, delivery, and simulated payment steps
- `/checkout/confirmed` — durable success state and post-purchase handoff

### Retention and service

- `/account/login` — simulated passwordless access
- `/account` — member overview
- `/account/orders` and `/account/orders/:id` — order history, details, timeline, and support actions
- `/account/wishlist` — saved products
- `/account/returns` — self-service return request
- `/account/profile` — contact, delivery, and communication preferences
- `/shipping`, `/returns`, `/privacy`, `/terms`, `/accessibility` — trust and service pages

### Operations concept

- `/admin/login` — simulated protected access
- `/admin` — performance and operations overview
- `/admin/products` — catalogue records
- `/admin/inventory` — stock by variant and low-stock states
- `/admin/orders` — fulfilment ledger
- `/admin/customers` — customer summaries and segmentation concept
- `/admin/content` — lookbook and journal publishing
- `/admin/analytics` — product and path performance
- `/admin/activity` — operator audit trail
- `/admin/settings` — storefront configuration

## Interaction and animation system

- Route transitions use short opacity and vertical movement.
- Product cards reveal decision context on hover and keyboard focus.
- Editorial blocks animate once when entering the viewport.
- The comparison tray persists as a compact action layer.
- A five-step demo guide exposes the primary customer and operations flow.
- Existing marquees, drawers, gallery transitions, micro-interactions, and toast patterns remain part of the visual system.
- `prefers-reduced-motion` disables non-essential animation and smooth scrolling.

## Backend connection points for a future phase

No backend is implemented now. The UI is structured around these eventual resources:

1. Product catalogue: products, collections, media, variants, prices, inventory, publishing state, SEO fields.
2. Identity: passwordless customer accounts, addresses, preferences, protected admin roles.
3. Commerce: carts, promo validation, shipping quotations, payment intent, orders, fulfilment, refunds.
4. Service: stock alerts, returns, contact requests, order notes, notification delivery.
5. Editorial: lookbooks, journal posts, product relationships, drafts, scheduled publishing.
6. Operations: analytics events, customer summaries, operator activity, configuration and audit records.

Every simulated control should later replace local state with an API mutation while keeping current loading, empty, validation, success, and error states.

## Demo access

- Customer: open `/account/login`, keep the prefilled email, and submit.
- Admin: open `/admin/login`, keep the prefilled credentials, and submit.
- Promo examples: `HOODIE10`, `BRUTALIST`, or `UNIFORM15`.
- Checkout never sends data or processes a payment.

## Public release checklist

- Replace demonstration imagery with commissioned or licensed assets.
- Connect real inventory, tax, shipping, payment, authentication, and notification services.
- Add production legal content and region-specific consent controls.
- Perform keyboard, screen-reader, contrast, zoom, performance, and device testing.
- Add canonical URLs, social sharing images, structured data, sitemap, robots policy, and per-product metadata from the CMS.
- Add telemetry with explicit data minimisation and consent rules.
