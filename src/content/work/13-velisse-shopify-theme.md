---
title: "VÉLISSÉ — Luxury Lingerie OS 2.0 Theme"
client: "VÉLISSÉ"
projectType: "Shopify Theme Development"
services: ["Web Design", "Shopify Theme Development", "Interaction Design"]
stack: ["Shopify", "Liquid", "OS 2.0", "Web Components", "CSS"]
year: "2026"
role: "Design & Development"
kind: "concept"
featured: true
status: "published"
repoUrl: "https://github.com/webcodersevvy/velisse-shopify-theme"
description: "Custom luxury lingerie and intimate apparel Shopify Online Store 2.0 theme built from scratch with Theme Blocks, Section Groups, Web Components, and self-hosted CDN typography."
features:
  - "8 reusable Theme Blocks (eyebrow, heading, text, button, accordion-item, feature-card, image, nested group) supporting @theme and @app blocks"
  - "Native Web Components (<velisse-header>, <velisse-cart-drawer>, <velisse-product-form>, <velisse-catalog-filter>, <velisse-cart-page>) with zero framework overhead"
  - "33+ editorial, merchandising, and client-care sections including Maison Opening, Nocturnal Capsule, and Complete the Look"
  - "Porcelain (#FAF8F5) & Deep Espresso (#302522) color scheme system with self-hosted Mazius Display, Switzer, and IBM Plex Mono webfonts"
  - "Metafield-driven product & collection enrichment (velisse.fit_construction, velisse.composition, velisse.colour_story)"
  - "Zero errors and zero warnings across shopify theme check and Shopify Dev MCP validate_theme"
deliverables:
  - "Complete Shopify OS 2.0 Liquid codebase (layouts, section groups, 33+ sections, 8 blocks)"
  - "48 bundled CSS, JS, font, and editorial asset files for out-of-the-box merchant preview"
  - "10 alternate page templates (philosophy, size guide, care guide, client portal, policies)"
evidence:
  - image: "../../assets/images/work/13-velisse-shopify-theme-1.webp"
    alt: "Desktop mockup of VÉLISSÉ luxury lingerie Shopify OS 2.0 storefront featuring Nuit de Calais editorial hero and Porcelain palette."
    caption: "VÉLISSÉ storefront flagship — Porcelain & Deep Espresso editorial system with Mazius Display type."
  - image: "../../assets/images/work/13-velisse-shopify-theme-2.webp"
    alt: "Tablet and mobile UI mockup displaying VÉLISSÉ product form, Colour/Size swatches, and native slide-out cart drawer."
    caption: "Native <velisse-product-form> & <velisse-cart-drawer> Web Components across mobile and tablet."
---

## Challenge

Luxury intimate apparel requires a delicate balance between editorial storytelling, garment fit transparency, and frictionless multi-variant selection—yet most stock Shopify themes rely on heavy third-party bundles and rigid section layouts that flatten tactile brands.

## Approach

VÉLISSÉ was architected as a clean-slate Shopify Online Store 2.0 concept theme. Every visual surface, customer portal flow, and interactive drawer was built directly in semantic Liquid and standards-based Custom Elements so merchants get full customizer flexibility without app bloat.

## Design

Anchored on a warm Porcelain (`#FAF8F5`), Deep Espresso (`#302522`), Champagne (`#E9DFD2`), and Soft Blush (`#F0E5E1`) color system, the layout pairs Mazius Display serif headlines with Switzer UI typography and IBM Plex Mono technical specifications for fabric composition and sizing.

## Technology

Online Store 2.0 JSON templates, `header-group.json` and `footer-group.json` Section Groups, nested `@theme` / `@app` Theme Blocks in `/blocks`, and self-hosted `.woff2` fonts served directly from `assets/` with Shopify `font_picker` overrides in `config/settings_schema.json`.

## Implementation

- Engineered five native Web Components (`velisse-components.js`) driving header navigation, cart drawer mutations, catalog filtering, and product variant updates.
- Structured rich product and collection metafields (`velisse.edition_index`, `velisse.fit_construction`, `velisse.care_instructions`, `velisse.atelier_note`).
- Bundled 48 fallback editorial and product assets so every section renders cleanly prior to catalog import.
- Validated the complete theme with `shopify theme check` and Shopify Dev MCP `validate_theme` at zero errors and zero warnings.

## Outcome

A production-ready Shopify OS 2.0 concept codebase demonstrating luxury editorial art direction, composable Theme Blocks, and zero-dependency storefront interactivity.
