# ROOP WEARS — Fashion E-Commerce Frontend Platform

> **"Creating customizable, Pinterest-inspired designs for students, working women, and stay-at-home moms. DM us to get an affordable customized outfit."**  
> Official Instagram: [https://www.instagram.com/roop__wears/](https://www.instagram.com/roop__wears/)

---

## 1. Project Overview

**ROOP WEARS** is a complete, multi-page, luxury-inspired frontend e-commerce storefront for a contemporary Pakistani women's clothing brand. The platform is designed with an editorial aesthetic, generous whitespace, refined typography (**Cormorant Garamond** & **DM Sans**), and a restrained luxury palette (warm ivory, pure white, soft beige, dark espresso, champagne gold, and muted taupe).

The project is built entirely in **HTML5, Vanilla CSS3, and modern Vanilla JavaScript** without heavy frameworks, allowing instant local viewing and straightforward deployment to any static host (e.g. GitHub Pages, Netlify, Vercel) or easy porting into Shopify Liquid / Next.js / Laravel backends.

---

## 2. Directory & File Architecture

```
roop-wears/
│
├── index.html                 # Homepage with editorial hero carousel, categories, new arrivals & reviews
├── shop.html                  # Full product catalog with real-time multi-facet filters & sorting
├── collections.html           # Collections landing page with 8 editorial style capsules
├── product.html               # 3-column product detail page with zoom, gallery, size validation & specs
├── new-arrivals.html          # New season arrivals listing with newest-first sorting
├── women.html                 # Women's fashion hub page connecting Eastern, Western & Co-ords
├── western-wear.html          # Dedicated Western category (Shirts, Trousers, Dresses, Blazers, Tops)
├── eastern-wear.html          # Dedicated Eastern category (Ready to Wear, Unstitched, Kurtis, Lawn, Silk)
├── co-ords.html               # Dedicated Matching Co-ord Sets category (Linen, Ribbed Knit, Satin)
├── customized-outfits.html    # Bespoke customization landing page & custom inquiry form
├── exclusive.html             # ROOP Exclusive limited-batch luxury collection showcase
├── sale.html                  # Seasonal sale page with deep burgundy styling & discount % badges
├── about.html                 # Authentic brand story, philosophy & lifestyle pillars
├── contact.html               # Contact form, direct Instagram connection & studio information
├── cart.html                  # Shopping bag with live quantity counters, delivery math & demo checkout
├── wishlist.html              # Wishlist manager with move-to-cart and localStorage persistence
├── reviews.html               # Customer reviews showcase, 5-star breakdown & instant review form
├── faq.html                   # Interactive accessible accordion FAQ
├── size-guide.html            # Size guide tables (XS–XXL in inches and cm) for all garment types
├── track-order.html           # Interactive order tracking demonstration with step-by-step timeline
│
├── css/
│   ├── style.css              # Global design tokens, typography, header, mega menu, footer, cards & toasts
│   ├── responsive.css         # Breakpoint rules (1200px, 992px, 768px, 480px, 360px)
│   └── pages.css              # Hero slider, 3-column layout, cart table, size tables & timelines
│
├── js/
│   ├── products.js            # Centralized product dataset with PKR prices, swatches & card generator
│   ├── cart.js                # Shopping cart manager with localStorage & badge synchronization
│   ├── wishlist.js            # Wishlist manager with localStorage & badge synchronization
│   ├── filters.js             # Live multi-facet filtering engine (category, size, color, price slider, chips)
│   ├── product-detail.js      # Product detail controller (URL params, image switching, zoom lightbox)
│   └── main.js                # Global header, announcement rotator, drawer, search modal & toasts
│
├── assets/
│   ├── logo.png               # Brand logo with transparent background
│   ├── logo-dark.png          # Dark espresso logo wordmark for light header
│   ├── logo-gold.png          # Champagne gold logo wordmark for dark footer
│   ├── logo-original.png      # Original uploaded brand asset
│   └── favicon.png            # High-resolution favicon
│
└── README.md                  # Complete documentation and setup manual
```

---

## 3. Key Frontend Features

1. **Brand Identity & Real Logo**:
   - Integrated the official uploaded ROOP wordmark with preserved proportions.
   - Separate light (`logo-dark.png`) and dark (`logo-gold.png`) high-contrast variants for headers and footers.
   - Favicon generated directly from the brand asset.

2. **Full Responsive Navigation**:
   - Desktop announcement bar rotating every 4 seconds.
   - Sticky header with search, wishlist counter, and live shopping bag counter.
   - Desktop Mega Menus for **Shop**, **Collections**, and **Women** with category links and featured image cards.
   - Mobile sliding navigation drawer with **Menu** and **Categories** tabs, accordion expandable rows, and quick links.

3. **Search & Instant Live Filter**:
   - Full-screen search modal with real-time matching across titles, categories, materials, and styles.
   - Quick search tag chips ("Co-ord Sets", "Linen Shirt", "Wide Leg Trousers", etc.).

4. **Multi-Facet Catalog Filtering (`js/filters.js`)**:
   - Simultaneous filtering by category, item type, size, color swatches, style occasion, and in-stock status.
   - Real-time numerical price range inputs.
   - Removable active filter chips and dynamic result counter.
   - Responsive filter drawer on mobile.

5. **3-Column Editorial Product Detail (`product.html`)**:
   - Left: Thumbnail gallery, garment specs, care advice, accordion delivery info.
   - Center: Primary high-resolution photograph with click-to-zoom lightbox and carousel controls.
   - Right: Title, PKR pricing, color selector, mandatory size selector with validation, quantity stepper, Add to Bag, Wishlist toggle, and Size Guide popup modal.
   - Dynamic related product recommendations ("You May Also Like").

6. **Local Storage Shopping Cart & Wishlist**:
   - Items persist across browsing sessions using browser `localStorage`.
   - Real-time cart calculations including subtotal, free shipping over PKR 5,000 threshold, and order total.
   - Toast notifications with quick links upon adding/removing items.
   - Frontend demonstration checkout modal outlining live backend integration steps.

7. **Customized Outfits Portal (`customized-outfits.html`)**:
   - Comprehensive bespoke inquiry form capturing name, contact method, budget in PKR, measurements, design description, and Pinterest reference links.

8. **Fixed Floating Instagram Shortcut**:
   - Desktop floating shortcut linking directly to the brand's official profile: `@roop__wears`.

---

## 4. How to Run Locally

Because this project is built with standard web technologies, you can open and run it through any local web server:

### Option A: Using Python (Recommended)
Run the following in the project root:
```bash
python -m http.server 8000
```
Then navigate to: `http://localhost:8000` in your web browser.

### Option B: Using Node / npx
```bash
npx serve .
# or
npx http-server .
```

### Option C: Direct File Opening
Double-click `index.html` to open directly in any modern web browser (Chrome, Edge, Firefox, Safari).

---

## 5. Replacing Product Photography & Content

All product photography, prices, sizes, and descriptions are centralized in **[`js/products.js`](file:///c:/Users/KDS/Desktop/roop%20wears/js/products.js)**.

To add your own high-resolution brand photography:
1. Open `js/products.js`.
2. Locate any product record, for example:
   ```javascript
   {
     id: "rw-001",
     name: "The Everyday Linen Shirt",
     category: "Western Wear",
     subcategory: "Shirts",
     price: 3490,
     images: [
       "assets/images/your-photo-front.jpg",
       "assets/images/your-photo-side.jpg",
       "assets/images/your-photo-detail.jpg"
     ],
     ...
   }
   ```
3. Place your images in `assets/images/` and replace the URLs.

---

## 6. Recommended Production Backend Integrations

When upgrading this prototype into a full-scale transactional e-commerce store, connect the following backend services:

1. **Payment Gateways in Pakistan**:
   - **Cash on Delivery (COD)** courier integration (TCS, Leopard, Call Courier, Trax).
   - **Bank Transfer & Card Processing**: PayFast, Safepay, Bank Alfalah Payment Gateway.
   - **Mobile Wallets**: JazzCash & EasyPaisa Direct APIs.

2. **Order Management & Courier Booking**:
   - TCS API or Leopard Courier Webhooks to automatically generate consignment numbers (CNs) and sync with `track-order.html`.

3. **Inquiry & Email Delivery**:
   - Connect `customized-outfits.html` and `contact.html` to an email delivery service (SendGrid, Postmark, or Formspree) or an automated WhatsApp Business API.

4. **Product & Inventory Database**:
   - Migrate `js/products.js` to a headless CMS (Sanity, Strapi) or an e-commerce backend (Shopify Storefront API, Medusa.js, or WooCommerce).

---

## 7. Quality & Standards
- Built according to modern SEO principles (meta descriptions, OpenGraph tags, semantic tags).
- Keyboard-accessible modals and accordions with Escape key handling.
- Fluid responsive design tested across 360px, 480px, 768px, 992px, 1200px, and 1440px viewport widths.
