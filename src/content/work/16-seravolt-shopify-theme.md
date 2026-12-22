---
title: "SERAVOLT — Modular Handbags OS 2.0 Theme"
client: "SERAVOLT"
projectType: "Shopify Theme Development"
services: ["Web Design", "Shopify Theme Development", "Interaction Design"]
stack: ["Shopify", "Liquid", "WebGL", "GSAP", "Web Components"]
year: "2026"
role: "Design & Development"
kind: "concept"
featured: true
status: "published"
repoUrl: "https://github.com/webcodersevvy/seravolt-shopify-theme"
description: "Pixel-faithful Shopify OS 2.0 Liquid build of the SERAVOLT Modular Handbags architecture featuring raw WebGL shaders, GSAP ScrollTrigger, and native Web Components."
features:
  - "Raw WebGL shader (<sv-brass-stage>) rendering an interactive architectural blueprint grid with Brushed Volt Brass cursor sheen and zero external 3D bundle weight"
  - "Native Web Components (<sv-mode-switcher>, <sv-cart-drawer>, <sv-product-form>, <sv-variant-picker>, <sv-header-menu>) powered by Section Rendering API"
  - "GSAP 3 + ScrollTrigger choreography (seravolt-motion.js) honoring prefers-reduced-motion and Shopify Theme Editor reloads"
  - "Reusable Theme Blocks with {% doc %} annotations and seravolt.* product metafields (chassis, dimensions, leather swatch)"
  - "Preconfigured GitHub Actions CI (.github/workflows/shopify-theme-check.yml) and shopify.theme.toml"
  - "Seeded Edition 01 product CSV (seravolt-edition-01-products.csv) for instant catalog setup"
deliverables:
  - "Full Shopify OS 2.0 theme with WebGL shader stage, Web Components, and GSAP motion layer"
  - "GitHub Actions Shopify Theme Check CI workflow and .theme-check.yml configuration"
  - "Edition 01 product import CSV and seravolt.* metafield schema"
evidence:
  - image: "../../assets/images/work/16-seravolt-shopify-theme-1.webp"
    alt: "Desktop mockup of SERAVOLT Modular Handbags Shopify storefront featuring WebGL brass blueprint stage and architectural typography."
    caption: "SERAVOLT flagship — raw WebGL <sv-brass-stage> architectural grid with Brushed Volt Brass sheen."
  - image: "../../assets/images/work/16-seravolt-shopify-theme-2.jpg"
    alt: "Tablet and mobile mockup displaying SERAVOLT modular handbag chassis/module picker and native sv-cart-drawer Web Component."
    caption: "Modular chassis variant picker, seravolt.* engineering specs, and native cart drawer."
---

## Challenge

Technical luxury accessories—modular leather handbags built around interchangeable chassis and hardware modules—demand an interactive, tactile web presence without bloating Shopify themes with multi-megabyte WebGL libraries like Three.js.

## Approach

SERAVOLT translates a Framer modular-handbag UI architecture into Shopify Liquid by pairing zero-dependency native Web Components with a custom raw GLSL WebGL stage (`<sv-brass-stage>`) and carefully gated GSAP ScrollTrigger motion.

## Design

Engineered around industrial luxury contrast—Obsidian Calf (`#141413`), Saddle Cognac, architectural blueprint hairlines, and Brushed Volt Brass specular highlights—with structured technical readouts (`SV-001 · 380 × 290 × 125 mm`).

## Technology

Shopify Online Store 2.0 Liquid templates, Section Rendering API, raw WebGL fragment shaders (`assets/seravolt-webgl.js`), GSAP 3 ScrollTrigger (`assets/seravolt-motion.js`), and GitHub Actions CI (`shopify-theme-check.yml`).

## Implementation

- Wrote `<sv-brass-stage>` in raw WebGL to render a cursor-reactive brushed brass anisotropic sheen over an architectural grid with zero external 3D library weight.
- Built five modular Custom Elements (`<sv-mode-switcher>`, `<sv-cart-drawer>`, `<sv-product-form>`, `<sv-variant-picker>`, `<sv-header-menu>`).
- Integrated Shopify Theme Editor lifecycle events (`shopify:section:load`) into the GSAP motion controller alongside strict `prefers-reduced-motion` fallbacks.
- Documented `seravolt.*` metafields and included `seravolt-edition-01-products.csv` for one-click product seeding.

## Outcome

A flagship concept Shopify theme bridging architectural WebGL shaders, GSAP scroll craft, and automated CI theme validation in a clean, merchant-editable Liquid codebase.
