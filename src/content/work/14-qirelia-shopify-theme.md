---
title: "QIRÉLIA — Luxury Parfums OS 2.0 Theme"
client: "QIRÉLIA Parfums"
projectType: "Shopify Theme Development"
services: ["Web Design", "Shopify Theme Development", "Frontend Development"]
stack: ["Shopify", "Liquid", "OS 2.0", "JavaScript", "CSS Tokens"]
year: "2026"
role: "Design & Development"
kind: "concept"
featured: false
status: "published"
repoUrl: "https://github.com/webcodersevvy/qirelia-shopify-theme"
description: "Minimalist luxury fragrance Shopify OS 2.0 theme ('Presence, without noise.') featuring an olfactory matrix block, format comparison table, and Section Rendering bag drawer."
features:
  - "9 modular Theme Blocks including product-olfactory-matrix, product-format-selector, product-identity, and editorial typography blocks"
  - "Custom <qirelia-product-form> Custom Element parsing variant JSON payloads with live Section Rendering cart drawer updates"
  - "Interactive format-comparison-table and editorial-split sections tailored for extrait and discovery formats"
  - "Color Scheme Group system (#FFFFFF / #F7F6F4 / #141414 with #C9A96E Amber accent)"
  - "Bundled Satoshi UI typeface (.woff2) alongside Bodoni Moda display serif and Azeret Mono specifications"
  - "Predictive search, contact directory form, and full customer account template suite"
deliverables:
  - "Custom Shopify OS 2.0 theme architecture across 35 sections and 9 Theme Blocks"
  - "Vanilla JS commerce and header modules (qirelia-commerce.js, qirelia-header.js)"
  - "Tokenized base.css and tokens.css styling system with .theme-check.yml config"
evidence:
  - image: "../../assets/images/work/14-qirelia-shopify-theme-1.jpg"
    alt: "Desktop mockup of QIRÉLIA Parfums Shopify storefront showcasing flacon photography and minimalist editorial header."
    caption: "QIRÉLIA Parfums flagship — 'Presence, without noise.' editorial layout and amber accent system."
  - image: "../../assets/images/work/14-qirelia-shopify-theme-2.jpg"
    alt: "Tablet and mobile UI mockup displaying QIRÉLIA olfactory note matrix, bottle format selector, and shopping bag drawer."
    caption: "Olfactory matrix block, format selector, and Section Rendering bag drawer on tablet & mobile."
---

## Challenge

Fine perfumery depends on sensory storytelling—top, heart, and base olfactory notes, concentration ratios, and discovery-set comparisons—while keeping purchase friction minimal across mobile product pages.

## Approach

QIRÉLIA Parfums was built as a serene, architecture-driven Shopify Liquid theme where olfactory metadata and bottle format options sit cleanly inside modular Theme Blocks, paired with live Section Rendering API cart updates.

## Design

Guided by the house tagline *"PRESENCE, WITHOUT NOISE."*, the design pairs crisp white (`#FFFFFF`) and alabaster (`#F7F6F4`) surfaces with deep charcoal ink (`#141414`), hairline borders (`#E5E2DC`), and restrained `#C9A96E` amber accents.

## Technology

Shopify OS 2.0 with `color_scheme_group` theme settings, self-hosted Satoshi `.woff2` fonts (`use_satoshi_body` toggle), Bodoni Moda display headings, and lightweight custom Web Components without external JS dependencies.

## Implementation

- Built dedicated fragrance merchandising blocks (`product-olfactory-matrix.liquid`, `product-format-selector.liquid`, `product-accordion.liquid`).
- Implemented `<qirelia-product-form>` to handle variant selection, inline form errors, and concurrent `/cart.js` + `?section_id=cart-drawer` fetches.
- Added a `format-comparison-table.liquid` section so shoppers can compare extrait concentrations, travel sprays, and discovery vials side by side.
- Configured predictive search, client care directory forms, and full account flows under `.theme-check.yml` standards.

## Outcome

A refined, zero-bloat fragrance commerce concept theme uniting olfactory product architecture with crisp Liquid engineering.
