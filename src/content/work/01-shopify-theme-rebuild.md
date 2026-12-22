---
title: "Vespera Atelier — OS 2.0 Editorial Rebuild"
client: "Vespera Atelier"
projectType: "Shopify Theme Development"
services: ["Web Design", "Shopify Theme Development", "Performance Optimization"]
stack: ["Shopify", "Liquid", "TypeScript", "GSAP"]
year: "2026"
role: "Design & Development"
featured: true
status: "published"
description: "Bespoke Shopify OS 2.0 flagship theme replacing an app-heavy stock template with modular editorial lookbooks and a sub-second cart drawer."
deliverables:
  - "Custom Online Store 2.0 theme built from scratch in Liquid + TypeScript"
  - "Modular editorial lookbook & shop-the-look section schema"
  - "Zero-dependency slide-out cart drawer with native Shopify Cart API"
evidence:
  - image: "../../assets/images/work/01-shopify-theme-rebuild-1.webp"
    alt: "Desktop mockup of Vespera Atelier Shopify storefront displaying editorial womenswear lookbook and collection grid."
    caption: "Desktop flagship storefront — editorial lookbook and collection architecture."
  - image: "../../assets/images/work/01-shopify-theme-rebuild-2.jpg"
    alt: "Mobile UI mockups of Vespera Atelier product page, size selector, and slide-out shopping bag drawer."
    caption: "Mobile PDP & native Cart API drawer — zero third-party cart app overhead."
---

## Challenge

Vespera Atelier had outgrown a heavily modified stock theme layered with seven third-party apps for size guides, lookbooks, slide-out cart upsells, and mega-menus. Merchandisers struggled to publish seasonal campaigns without developer help, while overlapping app scripts pushed mobile Largest Contentful Paint past four seconds.

## Approach

Instead of patching the existing codebase, we scoped a clean-slate OS 2.0 rebuild anchored around three priorities: editorial flexibility for the brand team, strict script hygiene on the main thread, and frictionless mobile purchasing. Every third-party UI widget was audited and either retired or replaced with native Liquid and lightweight vanilla TypeScript.

## Design

The visual direction leans on generous negative space, high-contrast serif display headings, and disciplined hairline borders that let garment photography carry color. Collection grids support asymmetric editorial callout blocks so lookbook imagery and shoppable SKUs live on the same rhythm without feeling like a generic catalog.

## Technology

Built on Shopify Online Store 2.0 with JSON templates, metaobject-driven lookbook sections, and a small TypeScript layer compiled with esbuild. We avoided heavy frontend frameworks entirely, relying on native Web Components for the cart drawer, variant swatches, and predictive search.

## Implementation

- Authored 18 reusable OS 2.0 sections with clear schema controls and inline editor hints.
- Replaced third-party size guide and cart upsell apps with metafield-backed native drawers.
- Implemented responsive `image_tag` sizing with explicit aspect ratios to eliminate layout shift across collection and PDP grids.
- Audited full keyboard navigation, focus trapping inside drawers, and screen-reader announcements on cart updates.

## Outcome

Vespera Atelier launched on schedule ahead of their Autumn/Winter capsule drop. Removing legacy app scripts cut JavaScript payload by more than 60%, lifting mobile Lighthouse performance into the mid-90s and enabling the merchandising team to assemble new campaign landing pages in under thirty minutes.
