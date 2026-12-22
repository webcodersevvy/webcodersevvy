---
title: "CartGrid — B2B Component Library"
client: "CartGrid"
projectType: "Frontend Development"
services: ["Frontend Development"]
stack: ["TypeScript", "Solid.js", "Zod"]
year: "2026"
role: "Frontend Development"
featured: false
status: "published"
description: "High-density typed frontend component library and B2B bulk-ordering matrix built with Solid.js, TypeScript, and Zod validation."
deliverables:
  - "Typed UI kit for B2B wholesale portals (order matrices, SKU search, status tables)"
  - "Client-side & schema-synchronized Zod validation for complex order forms"
  - "Accessible keyboard-first table navigation and inline error recovery"
evidence:
  - image: "../../assets/images/work/11-frontend-component-library-1.jpg"
    alt: "Desktop monitor mockup showing CartGrid B2B quick-order matrix and typed component system."
    caption: "Desktop B2B bulk-ordering matrix — high-density tabular UI built in Solid.js."
  - image: "../../assets/images/work/11-frontend-component-library-2.jpg"
    alt: "Tablet and mobile UI mockups illustrating CartGrid responsive tables, modal dialogs, and validation states."
    caption: "Responsive wholesale controls, accessible dialogs, and Zod-backed inline validation."
---

## Challenge

CartGrid powers wholesale ordering portals where retail buyers routinely key in 50+ SKU quantities in a single session. Their legacy React table lagged on large catalogs, lacked reliable keyboard flow between quantity cells, and duplicated validation logic across frontend forms and API handlers.

## Approach

We architected a lean, fine-grained reactive UI library in Solid.js backed by shared Zod schemas. By updating only individual quantity cells rather than re-rendering entire table trees, bulk order entry stayed responsive even with hundreds of line items on screen.

## Design

Inspired by industrial order sheets and financial terminals, every column aligns on tabular monospace figures, clear stock-threshold badges, and unmistakable high-contrast focus outlines so wholesale buyers can tab through orders rapidly without reaching for a mouse.

## Technology

Solid.js for surgical DOM reactivity, strict TypeScript interfaces, and shared Zod schemas driving both instant client feedback and payload verification.

## Implementation

- Engineered a keyboard-navigable SKU quantity matrix supporting arrow-key cell traversal, paste-from-CSV, and instant subtotal calculation.
- Built accessible modal dialogs, toast status announcements, and multi-step PO checkout validation.
- Shared Zod schema definitions between form state and API submission layers to eliminate validation drift.
- Delivered full component stories, edge-case states (empty, error, out-of-stock), and unit tests for validation logic.

## Outcome

CartGrid’s engineering team shipped the rebuilt wholesale portal cleanly into production, achieving instantaneous cell-input responsiveness across 500-SKU catalogs and cutting form-validation bugs across their B2B onboarding flow.
