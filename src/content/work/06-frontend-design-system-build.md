---
title: "Formwork Digital — Frontend Design System"
client: "Formwork Digital"
projectType: "Frontend Development"
services: ["Frontend Development", "Interaction Design"]
stack: ["TypeScript", "Solid.js", "Vanilla CSS"]
year: "2025"
role: "Frontend Development"
featured: false
status: "published"
description: "Token-driven UI primitive library and living documentation system built for an agency delivering multi-brand commerce storefronts."
deliverables:
  - "Design token architecture covering color, fluid type, spacing, and motion"
  - "24 accessible Solid.js + TypeScript UI primitives (drawers, dialogs, accordions, forms)"
  - "Interactive documentation portal with live keyboard & contrast verification"
evidence:
  - image: "../../assets/images/work/06-frontend-design-system-build-1.jpg"
    alt: "Desktop display showing Formwork UI design system documentation with color tokens, type scale, and button states."
    caption: "Design token and interactive primitive specification portal."
  - image: "../../assets/images/work/06-frontend-design-system-build-2.jpg"
    alt: "Split-screen UI mockup illustrating accessible form validation states, responsive grid tokens, and focus-ring specs."
    caption: "Form validation states, focus-ring tokens, and responsive grid primitives."
---

## Challenge

Formwork Digital was rebuilding the same navigation drawers, variant selectors, modals, and form controls from scratch on every client engagement. Inconsistent accessibility coverage and diverging CSS overrides slowed down QA and inflated maintenance across active retainers.

## Approach

We partnered with their design lead to extract a shared foundation of unstyled, token-driven primitives. Rather than shipping a bloated runtime framework, every component was designed to weigh a few kilobytes, theme purely via CSS custom properties, and enforce WCAG 2.2 AA behavior by default.

## Design

The documentation site itself demonstrates the system’s architectural clarity: crisp monochrome surfaces, visible 2px focus rings, tabular spacing references, and live interactive sandboxes showing default, hover, focus, disabled, and error states side by side.

## Technology

Built with TypeScript, Solid.js for fine-grained reactive islands, and zero-runtime Vanilla CSS custom properties. Automated schema checks validate token contracts before package builds.

## Implementation

- Authored focus-trap, roving tabindex, and Escape/ARIA handling across drawers, comboboxes, and disclosure groups.
- Structured a three-tier CSS token pipeline (primitive, semantic, component) so rebranding takes minutes.
- Kept total minified gzipped core bundle under 12KB for storefront island hydration.
- Provided copy-ready usage patterns and automated accessibility checklists for client handoffs.

## Outcome

Formwork Digital adopted the system across four consecutive client builds, cutting initial UI scaffolding time substantially and eliminating recurring keyboard-trap and focus-order defects during pre-launch QA.
