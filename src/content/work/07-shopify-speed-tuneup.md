---
title: "Hearth & Loom — Shopify Speed Tune-up"
client: "Hearth & Loom"
projectType: "Performance Optimization"
services: ["Performance Optimization"]
stack: ["Shopify", "Liquid", "Core Web Vitals"]
year: "2026"
role: "Development"
featured: false
status: "published"
description: "Surgical Core Web Vitals overhaul on an established Shopify home textiles store—eliminating render-blocking scripts, layout shifts, and unoptimized hero media."
deliverables:
  - "Prioritized Core Web Vitals & third-party script waterfall audit"
  - "Responsive image pipeline, preloaded critical fonts, and deferred app hooks"
  - "Before/after Web Vitals benchmark & theme maintenance checklist"
evidence:
  - image: "../../assets/images/work/07-shopify-speed-tuneup-1.jpg"
    alt: "Laptop mockup on warm oak table displaying Hearth & Loom home textiles and ceramics Shopify storefront."
    caption: "Hearth & Loom storefront after media, font, and Liquid render-path optimization."
  - image: "../../assets/images/work/07-shopify-speed-tuneup-2.jpg"
    alt: "Studio UI view comparing 99/100 Web Vitals score card alongside Hearth & Loom mobile product page."
    caption: "Core Web Vitals benchmark readout paired with the streamlined mobile PDP."
---

## Challenge

Hearth & Loom had built a loyal customer base for hand-loomed linens and stoneware ceramics, but years of seasonal marketing scripts, chat widgets, and oversized hero banners had crippled mobile speed. Pages stuttered during scroll, product galleries jumped on load, and Search Console flagged Poor LCP and CLS across top collection URLs.

## Approach

Rather than pitching an expensive full redesign, we executed a focused two-week performance sprint inside their live Shopify theme. Every script, font file, and Liquid snippet was ranked by main-thread blocking cost and visual stability impact before touching a line of code.

## Design

Preserving the brand’s warm editorial look was non-negotiable. We replaced unstyled fallback font flashes with metric-matched font descriptors, reserved explicit aspect-ratio boxes for product cards and review badges, and simplified mobile header drawers to remove DOM bloat.

## Technology

Native Shopify Liquid optimization (`fetchpriority="high"`, responsive `srcset` widths, `render` snippet isolation), self-hosted subset WOFF2 fonts, and IntersectionObserver-gated loading for below-the-fold widgets.

## Implementation

- Removed four redundant app embeds and replaced heavy jQuery carousel plugins with CSS scroll-snap + minimal native JS.
- Fixed hero LCP contention by eliminating lazy-loading on above-the-fold media and preloading the primary display face.
- Locked container dimensions on dynamic announcement bars, swatch rows, and review stars to drive CLS to `0.00`.
- Configured a lightweight script-loader gate for analytics and customer chat so interaction readiness comes first.

## Outcome

Mobile Largest Contentful Paint dropped from 4.3s to under 1.4s on 4G throttling, Cumulative Layout Shift fell to `0.00`, and Hearth & Loom cleared every Core Web Vitals threshold in Google Search Console within one crawl cycle.
