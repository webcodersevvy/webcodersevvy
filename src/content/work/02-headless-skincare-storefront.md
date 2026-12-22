---
title: "Kōra Botanicals — Headless Skincare Storefront"
client: "Kōra Botanicals"
projectType: "Headless Commerce"
services: ["Web Design", "Headless Commerce", "Performance Optimization"]
stack: ["Shopify Storefront API", "Astro", "TypeScript"]
year: "2026"
role: "Design & Development"
featured: true
status: "published"
description: "Static-first Astro storefront powered by the Shopify Storefront API, uniting clinical ingredient storytelling with an interactive routine builder."
deliverables:
  - "Astro + TypeScript headless storefront integrated with Shopify Storefront API"
  - "Interactive 3-step skincare regimen builder with bundle cart mutations"
  - "Edge-cached product & ingredient glossary backed by structured metafields"
evidence:
  - image: "../../assets/images/work/02-headless-skincare-storefront-1.jpg"
    alt: "Desktop browser mockup of Kōra Botanicals headless skincare storefront showcasing serum bottles and ingredient cards."
    caption: "Desktop clinical skincare storefront — Astro static shell with Storefront API hydration."
  - image: "../../assets/images/work/02-headless-skincare-storefront-2.jpg"
    alt: "Tablet and mobile UI mockups of Kōra Botanicals routine builder and subscription regimen drawer."
    caption: "Interactive regimen builder & subscription drawer across tablet and mobile viewports."
---

## Challenge

Kōra Botanicals needed to bridge deep clinical education—active ingredient concentrations, clinical trial notes, and skin-type pairing—with rapid two-tap purchasing. Their previous Liquid setup felt rigid for multi-step routine bundling and suffered slow page transitions between educational articles and product pages.

## Approach

We separated content delivery from checkout by adopting a headless Astro architecture backed by Shopify’s GraphQL Storefront API. Marketing pages, ingredient monographs, and collection shells pre-render at the edge, while only interactive islands—the routine builder, live inventory badges, and cart drawer—hydrate on the client.

## Design

Inspired by apothecary labels and technical specification sheets, the interface pairs calm monochrome surfaces with clinical monospace metadata for pH levels, concentrations, and usage order. Clear step indicators guide first-time buyers from cleanser to SPF without overwhelming mobile screens.

## Technology

Astro handles static route generation and image optimization, querying Shopify Storefront API via typed GraphQL operations. Cart state persists seamlessly in `localStorage` with optimistic UI updates and hands off cleanly to Shopify Checkout for payment and subscription fulfillment.

## Implementation

- Engineered a typed GraphQL client with fragment caching for products, collections, and metaobject ingredient profiles.
- Built an accessible three-step routine configurator that adds paired SKUs to a single cart mutation.
- Configured webhook-triggered incremental rebuilds so price, stock, and editorial updates publish within seconds.
- Validated WCAG 2.2 AA contrast and keyboard traversal across every filter, tab panel, and drawer.

## Outcome

The headless storefront delivered near-instant navigation across educational monographs and product detail views, cutting Time to First Byte below 120ms globally. Average bundle attachment increased cleanly during the post-launch quarter as shoppers adopted the guided routine flow.
