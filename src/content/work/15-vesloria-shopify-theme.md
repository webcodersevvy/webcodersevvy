---
title: "VESLORIA — Luxury Skincare OS 2.0 Theme"
client: "VESLORIA"
projectType: "Shopify Theme Development"
services: ["Web Design", "Shopify Theme Development", "Performance Optimization"]
stack: ["Shopify", "Liquid", "OS 2.0", "Theme Blocks", "CSS"]
year: "2026"
role: "Design & Development"
kind: "concept"
featured: true
status: "published"
repoUrl: "https://github.com/webcodersevvy/vesloria-shopify-theme"
description: "Custom Online Store 2.0 Shopify Liquid theme engineered from the VESLORIA Luxury Skincare Framer design system with New Customer Accounts and zero external font requests."
features:
  - "Four multi-surface Color Schemes (Pure White, Alabaster Surface, Deep Olive Clay #3D423A, Mineral Ink #161616)"
  - "New Customer Accounts ready via <shopify-account menu='customer-account-main-menu'>—omitting deprecated legacy customer templates"
  - "Theme Blocks (/blocks) & flexible-canvas.liquid supporting @theme and @app blocks (eyebrow-heading, ritual-button, pillar-card, accordion-item)"
  - "Self-hosted Boska, Switzer, and Geist Mono .woff2 fonts loaded via preload_tag and asset_url with zero RemoteAsset warnings"
  - "Clinical formulation metafields (custom.step_or_batch, custom.technical_strip, custom.key_actives_inci, custom.application_ritual)"
  - "Fluid clamp() typography and spacing tuned across 1440px Desktop, 810px Tablet, and 390px Mobile"
deliverables:
  - "Framer-to-Shopify Liquid OS 2.0 theme translation across store, formulation, and ritual pages"
  - "Structured Shopify Admin metafield architecture for skincare SKUs and collections"
  - "Theme Check verified codebase (shopify theme check --fail-level warning)"
evidence:
  - image: "../../assets/images/work/15-vesloria-shopify-theme-1.webp"
    alt: "Desktop mockup of VESLORIA Luxury Skincare Shopify theme with Alabaster and Deep Olive Clay sections."
    caption: "VESLORIA storefront — Framer design system translated to Shopify OS 2.0 Liquid."
  - image: "../../assets/images/work/15-vesloria-shopify-theme-2.jpg"
    alt: "Mobile UI mockup showing VESLORIA formulation technical strip, INCI key actives accordion, and ritual guide."
    caption: "Formulation detail view — clinical technical strip, INCI accordion, and fluid 390px layout."
---

## Challenge

Design-led skincare brands often prototype flagship experiences in Framer, then struggle to preserve exact typographic rhythm, color schemes, and clinical formulation metadata when moving into a native Shopify Liquid theme.

## Approach

VESLORIA translates a complete luxury skincare Framer design system directly into modern Shopify Online Store 2.0—adopting Shopify’s latest Theme Blocks, `color_scheme_group` presets, and New Customer Accounts standards while keeping every font self-hosted inside `assets/`.

## Design

Four calibrated color schemes alternate between Pure White (`#FFFFFF`), Alabaster (`#F6F5F2`), Deep Olive Clay (`#3D423A`), and Mineral Ink (`#161616`), pairing Boska display serifs with Switzer UI text and Geist Mono technical readouts (`SILK-MILK · pH 5.2–5.6 · AM / PM`).

## Technology

Shopify Liquid OS 2.0 JSON templates, `{% content_for 'blocks' %}` flexible canvas sections, header/footer Section Groups, `<shopify-account>` integration, and `preload_tag` font optimization passing `shopify theme check --fail-level warning`.

## Implementation

- Built dedicated JSON templates for Collections Directory, Shop All (`collection.shop-all`), Formulation Detail (`product`), Ritual Guide, and policy documents.
- Designed a `custom.*` metafield contract for formulation notes, key INCI actives, step/batch tags, and application rituals.
- Eliminated external font CDNs by preloading bundled `Boska`, `Switzer`, and `Geist Mono` `.woff2` files directly from Shopify assets.
- Tuned fluid `clamp()` tokens across Desktop (`1440px`), Tablet (`810px`), and Mobile (`390px`) breakpoints.

## Outcome

Demonstrates how a Framer-grade editorial skincare design system can live natively inside Shopify OS 2.0 with zero font-loading flicker and modern Theme Check compliance.
