---
title: "StrideLab — Headless Footwear Speed Audit"
client: "StrideLab Footwear"
projectType: "Performance Optimization"
services: ["Performance Optimization", "Headless Commerce"]
stack: ["Shopify Storefront API", "Core Web Vitals", "Astro"]
year: "2026"
role: "Development"
featured: false
status: "published"
description: "End-to-end Core Web Vitals diagnosis and island architecture optimization for a technical trail-running footwear brand."
deliverables:
  - "Full headless storefront trace, hydration audit, and INP bottleneck breakdown"
  - "Refactored product image preloading and partial island hydration strategy"
  - "Automated Lighthouse CI performance budget preventing future regressions"
evidence:
  - image: "../../assets/images/work/12-headless-speed-audit-1.jpg"
    alt: "Dark-bezel laptop mockup displaying StrideLab athletic trail footwear storefront with high-contrast CTA."
    caption: "StrideLab flagship PDP — sharp visual hierarchy backed by sub-second asset delivery."
  - image: "../../assets/images/work/12-headless-speed-audit-2.jpg"
    alt: "Mobile UI and performance diagnostic mockup showing instant sneaker size picker and Core Web Vitals metrics."
    caption: "Mobile size-picker responsiveness and post-audit Core Web Vitals diagnostic readout."
---

## Challenge

StrideLab had migrated to a headless storefront expecting instant speed, yet paid social traffic landed on sluggish mobile product pages. Over-eager client hydration, unthrottled tracking pixels, and oversized 360-degree shoe spin assets pushed Interaction to Next Paint (INP) past 350ms on mid-tier Android phones.

## Approach

We ran a granular performance profile across real mobile hardware traces, isolating exactly what blocked the main thread during the first two seconds of page load and what delayed size-selector taps.

## Design

No visual compromises were made to their bold athletic aesthetic. High-contrast display headers, stark black-and-red conversion triggers, and technical shoe spec readouts remained intact—while below-the-fold review feeds and heavy 3D spin viewers loaded strictly on user intent.

## Technology

Astro islands architecture paired with Shopify Storefront API, native `fetchpriority` image hints, deferred third-party analytics workers, and strict Lighthouse CI thresholds in GitHub Actions.

## Implementation

- Replaced global page hydration with selective interactive islands limited strictly to the size matrix, filter bar, and cart drawer.
- Switched shoe spin galleries from eager bundle preloads to on-click/on-intersection loading with crisp static fallback frames.
- Audited and pruned duplicate marketing tags firing synchronously on initial paint.
- Added automated CI checks capping client JavaScript budgets per route.

## Outcome

StrideLab cut mobile client JavaScript by more than half, bringing Interaction to Next Paint (INP) under 50ms and Largest Contentful Paint under 1.0s on key paid-acquisition landing pages.
