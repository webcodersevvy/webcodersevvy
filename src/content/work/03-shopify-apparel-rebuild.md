---
title: "Northfield Goods — Menswear Theme Overhaul"
client: "Northfield Goods"
projectType: "Shopify Theme Development"
services: ["Shopify Theme Development", "Performance Optimization"]
stack: ["Shopify", "Liquid", "JavaScript"]
year: "2025"
role: "Development"
featured: false
status: "published"
description: "Clean-code Shopify OS 2.0 rebuild for a heritage menswear label, streamlining variant filtering, quick-shop drawers, and multi-currency sizing."
deliverables:
  - "Refactored Liquid architecture with modular section & snippet structure"
  - "Faceted Search & Discovery filtering with instant URL state sync"
  - "Quick-shop size matrix and multi-region measurement toggle"
evidence:
  - image: "../../assets/images/work/03-shopify-apparel-rebuild-1.jpg"
    alt: "MacBook Pro mockup displaying Northfield Goods heritage menswear storefront homepage and outerwear photography."
    caption: "Desktop heritage outerwear storefront — structured collection grid and clean navigation."
  - image: "../../assets/images/work/03-shopify-apparel-rebuild-2.jpg"
    alt: "Mobile UI mockup showing Northfield Goods filter drawer and garment size/color swatch selector."
    caption: "Mobile faceted filter drawer and quick-shop size/swatch controls."
---

## Challenge

Northfield Goods carried a catalog of heavy outerwear, knitwear, and seasonal staples with complex sizing and colorways, but their legacy theme broke down on mobile. Filtering triggered full page reloads, swatch states fell out of sync with inventory, and years of agency hotfixes left the stylesheet brittle.

## Approach

Working from the brand’s existing visual guidelines, we refactored the storefront into a disciplined Shopify OS 2.0 codebase. Every template was stripped back to semantic markup, CSS custom properties, and native Shopify Search & Discovery endpoints for filtering without external search fees.

## Design

The layout emphasizes tactile garment photography, clear fabric composition callouts, and an uncluttered header that keeps focus on core categories. On mobile, sticky sort-and-filter triggers and generous 48px size buttons eliminate mis-taps during one-handed browsing.

## Technology

Pure Shopify Liquid paired with Shopify’s Section Rendering API and modular ES modules. By leaning on native Section Rendering instead of client-side SPA routing, collection filters update instantaneously while preserving server-rendered SEO crawlability.

## Implementation

- Rebuilt collection filtering using Shopify Search & Discovery + Section Rendering API for instant partial DOM swaps.
- Created a metafield-powered garment spec table with seamless CM/INCH unit toggling.
- Consolidated 14 fragmented CSS files into scoped component stylesheets loaded per section.
- Added automated stock-status disabling on variant matrices to prevent dead-end add-to-cart clicks.

## Outcome

Northfield Goods retired paid search-filter subscriptions and cut total stylesheet weight by half. Mobile shoppers experienced smooth, reload-free collection filtering, and internal staff gained a clean Git-backed theme repository with straightforward deployment previews.
