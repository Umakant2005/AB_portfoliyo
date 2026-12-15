# AB Onion Traders Website

Static, responsive business website for **AB Onion Traders**, an onion trading and export company based in Solapur, Maharashtra. The site presents the company story, leadership, onion varieties, farmer-to-market process, business advantages, and contact information for wholesalers and business partners.

## Overview

The website is built with plain HTML, CSS, and JavaScript. It does not use a framework, package manager, build process, backend, or database.

### Main goals

- Present AB Onion Traders as a trusted onion trading and export partner.
- Explain the company’s relationship with farmers, wholesalers, and markets.
- Showcase onion varieties and wholesale supply capabilities.
- Provide direct contact options, Google Maps directions, and WhatsApp access.
- Create a polished visual experience with responsive layouts and motion effects.

## Website sections

The page is organized as a single scrolling landing page:

1. **Loading journey** – A full-screen farm-to-market animation showing a tractor, shop scenes, onion sacks, an India map, and delivery routes from Nashik to six cities.
2. **Hero** – Company positioning, establishment year, location, headline, introduction, product CTA, contact CTA, and key business statistics.
3. **Leadership** – Founder profile for Amol Shrishail Birajdar, including business and phone details.
4. **About / Who we are** – Company story, sourcing approach, supply-chain values, and three value highlights.
5. **The AB difference** – Animated counters for farmers, experience, and annual exports.
6. **Products** – Dynamically generated cards for five onion categories.
7. **Why AB Onion Traders** – Dynamically generated feature cards explaining the company’s strengths.
8. **How we work** – Four-step farmer-to-market process timeline.
9. **Mission** – Short mission statement focused on farmers, wholesalers, and long-term relationships.
10. **Contact** – Phone numbers, address, Google Maps link, QR code, and WhatsApp group link.
11. **Footer** – Brand summary, quick links, product links, contact information, and copyright notice.

## Features

- Responsive desktop, tablet, and mobile layouts.
- Sticky-style header behavior after scrolling.
- Mobile navigation menu with accessible `aria-expanded` state.
- Active navigation link tracking based on the visible section.
- Smooth scrolling for internal links and enquiry buttons.
- Intersection Observer reveal animations for content marked with `.reveal`.
- Animated number counters for business statistics.
- Product cards generated from the `PRODUCTS` array in `script.js`.
- Company advantage cards generated from the `FEATURES` array in `script.js`.
- English, Marathi, and Kannada hero/navigation language options.
- Reduced-motion support using `prefers-reduced-motion`.
- Loading animation skip button and Escape-key support.
- Semantic labels, image alt text, progress-bar attributes, and external-link security attributes.
- Open Graph metadata and LocalBusiness structured data in `index.html`.

## Project structure

```text
AB_Web/
├── index.html              # Page markup, metadata, sections, and structured data
├── style.css               # Complete visual design, layout, responsive rules, and animations
├── script.js               # Dynamic content and interactive behavior
├── README.md               # Project documentation
└── images/
    ├── logo.png            # AB Onion Traders logo
    ├── WOW.jpeg            # Founder portrait
    ├── Golta.jpg           # Golta onion product image
    ├── golti.jpg           # Golti onion product image
    ├── garva.jpg           # Garva onion product image
    ├── old onions.jpg      # Old onions product image
    ├── pink onion.jpg      # Pink onions product image
    ├── my-qrcode.png       # WhatsApp group QR code
    ├── farm_clean.jpg      # Loader farm scene
    ├── shop_tractor.jpg    # Loader shop scene with tractor
    ├── shop_truck.jpg      # Loader shop scene with truck
    ├── tractor.png         # Loader tractor sprite
    ├── truck.png           # Animated delivery truck image
    ├── map.png             # Loader India map artwork
    ├── sence1.png          # Additional scene artwork currently unused
    ├── sence2.png          # Additional scene artwork currently unused
    ├── sence3.png          # Additional scene artwork currently unused
    └── .DS_Store           # macOS metadata file; not used by the website
```

## Running locally

Because this is a static site, no dependency installation is required.

### Option 1: Open directly

Open `index.html` in a modern browser. Most features will work directly from the file system.

### Option 2: Use a local HTTP server

Using a local server is recommended for consistent asset loading and browser behavior.

With Python:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Alternatively, use the VS Code Live Server extension or any static file server.

## JavaScript data and customization

### Business configuration

The `BUSINESS` object at the top of `script.js` contains the company name, phone value, and WhatsApp verification flag. The visible phone numbers, address, map URL, and WhatsApp group URL are currently written directly in `index.html` and should be updated there when business details change.

### Products

Edit the `PRODUCTS` array in `script.js` to change product names, descriptions, or images. Each product card is created automatically in `#product-grid`.

### Company features

Edit the `FEATURES` array in `script.js` to change the six “Why choose us” cards. Each item contains an icon, title, and description.

### Languages

The `languageContent` object in `script.js` currently supports:

- `en` – English
- `mr` – Marathi
- `kn` – Kannada

The language selector currently updates the navigation, hero heading, hero description, and two hero buttons. The remaining page sections are written in the default page language.

### Loading journey

The loading sequence is implemented in the final self-invoking section of `script.js`. The following values control the experience:

- `DURATION` – Main animation duration in milliseconds.
- `HOLD_AFTER_END` – Delay before the loader closes.
- `timing` – Normalized start/end points for tractor, shop, sack, map, and delivery phases.
- `captions` – Caption text and timing points.
- `cities` – Delivery destinations, SVG route IDs, and stagger delays.

The route IDs in `cities` must match the SVG path IDs in `index.html`.

## Styling and layout

`style.css` contains:

- CSS variables for the plum, purple, cream, copper, and yellow palette.
- Local `@font-face` declarations plus fallback families.
- Shared `.container`, `.section-pad`, button, card, and typography rules.
- Desktop-first responsive breakpoints for smaller screens.
- Hero background, overlay, cards, timeline, loader, and reveal transitions.
- Mobile navigation and mobile loader adjustments.
- Reduced-motion rules that hide the loading journey when requested by the user’s system.

The hero content currently includes a **2 cm left inset** through `.hero-content { padding-left: 2cm; }`.

## External resources and integrations

- Google Fonts are loaded in `index.html` for DM Mono, DM Sans, and Manrope.
- Google Maps opens through the configured short link.
- WhatsApp opens through the configured group invitation link.
- No API keys, server endpoints, form submission service, or database are used.

## Accessibility notes

- The loader has dialog semantics and live caption content.
- The loading progress indicator exposes `role="progressbar"` and updates `aria-valuenow`.
- Navigation and menu controls include accessible labels and state attributes.
- Images include descriptive `alt` text where they convey content.
- Reduced-motion preferences are honored.
- External links use `target="_blank"` with `rel` protections where appropriate.

## Maintenance notes

- Keep image filenames synchronized with paths in `index.html`, `style.css`, and `script.js`.
- Product image filenames include spaces in two cases; preserve the exact filenames or update every reference.
- If adding more delivery cities, add both an SVG route/city in `index.html` and a matching entry in `script.js`.
- The source files should be saved as UTF-8 so multilingual text and symbols render correctly.
- Remove unused artwork only after confirming it is not needed for a future loader redesign.
- Update the copyright year and contact details when appropriate.

## Browser support

The site targets current versions of Chrome, Edge, Firefox, and Safari. It relies on modern browser APIs including `IntersectionObserver`, `requestAnimationFrame`, `matchMedia`, SVG path measurement, CSS custom properties, and CSS `clamp()`.

## License and content ownership

No software license is currently included. The AB Onion Traders branding, business copy, contact details, QR code, and supplied images should be treated as project-owned content unless separately authorized for reuse.
