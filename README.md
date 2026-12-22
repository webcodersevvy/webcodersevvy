<div align="center">

# webcodersevvy<span style="color:#E60000">.</span>

**SEWAK SINGH (`SEVVY`) — Freelance Web Designer & Developer**

*Shopify OS 2.0 · Headless Commerce · Framer & Webflow · Core Web Vitals*

<br />

[![Live Portfolio](https://img.shields.io/badge/LIVE-webcodersevvy.vercel.app-0A0A0A?style=for-the-badge&logo=vercel&logoColor=white)](https://webcodersevvy.vercel.app)
[![Version](https://img.shields.io/badge/VERSION-2.0.0-E60000?style=for-the-badge)](./package.json)
[![Astro](https://img.shields.io/badge/ASTRO-7.5-0A0A0A?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![SolidJS](https://img.shields.io/badge/SOLID-2.0-0A0A0A?style=for-the-badge&logo=solid&logoColor=white)](https://solidjs.com)
[![TypeScript](https://img.shields.io/badge/TS-6.0-0A0A0A?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Availability](https://img.shields.io/badge/STATUS-AVAILABLE_Q1%2FQ2_2027-B80000?style=for-the-badge)](https://webcodersevvy.vercel.app/contact)

<br />

[Portfolio](https://webcodersevvy.vercel.app) &nbsp;·&nbsp;
[Work Index](https://webcodersevvy.vercel.app/work) &nbsp;·&nbsp;
[Services & Scope Estimator](https://webcodersevvy.vercel.app/services) &nbsp;·&nbsp;
[Contact](https://webcodersevvy.vercel.app/contact)

</div>

---

## 01 — Overview

I’m **Sewak Singh** — known online as **Sevvy** — an independent Shopify Partner, designer, and frontend engineer based in India (IST), working remotely with founders, D2C brands, and creative agencies across the US, Europe, and Australia.

This repository powers **[webcodersevvy v2.0](https://webcodersevvy.vercel.app)** — a static-first, Swiss-precision editorial portfolio engineered for **zero layout shift**, **sub-second loads**, **WCAG 2.2 AA accessibility**, and **agentic/AI browsing readiness** (`llms.txt`, structured JSON-LD `@graph`, AI-friendly `robots.txt`).

> *Good storefronts aren’t just visually sharp. They respect the brand’s visual system and the browser’s main thread.*

---

## 02 — Services

| Track | Discipline | Focus |
| :--- | :--- | :--- |
| `S.01` | **Shopify Theme Development** | Custom OS 2.0 Liquid themes, Theme Blocks, native Web Components, zero app bloat |
| `S.02` | **Headless Commerce** | Static-first Astro / Next.js storefronts wired to Shopify & Wix Storefront GraphQL APIs |
| `S.03` | **Webflow & Framer** | Editorial marketing sites, scalable CMS systems, clean interactions & Loom handoffs |
| `S.04` | **Frontend Systems** | Token-driven CSS, TypeScript primitives, accessible keyboard-tested components |
| `S.05` | **Performance Optimization** | Core Web Vitals audits, script triage, font/media preloading, layout-shift fixes |
| `S.06` | **White-label Development** | Senior NDA engineering embedded inside agency Figma, Slack & Git workflows |

---

## 03 — Featured Concept Themes (Open Source)

| Project | Stack | Repository |
| :--- | :--- | :--- |
| **VÉLISSÉ** — Luxury Lingerie OS 2.0 Theme | Liquid · Theme Blocks · Web Components | [velisse-shopify-theme](https://github.com/webcodersevvy/velisse-shopify-theme) |
| **QIRÉLIA** — Luxury Parfums OS 2.0 Theme | Liquid · Olfactory Matrix · Section Rendering | [qirelia-shopify-theme](https://github.com/webcodersevvy/qirelia-shopify-theme) |
| **VESLORIA** — Luxury Skincare OS 2.0 Theme | Liquid · New Customer Accounts · Self-hosted Fonts | [vesloria-shopify-theme](https://github.com/webcodersevvy/vesloria-shopify-theme) |
| **SERAVOLT** — Modular Handbags OS 2.0 Theme | Liquid · Raw WebGL Shader · GSAP · CI | [seravolt-shopify-theme](https://github.com/webcodersevvy/seravolt-shopify-theme) |

---

## 04 — Architecture & Highlights (v2.0)

- **Stack:** Astro `7.5` · Solid.js `2.0` (`@solidjs/web` `2.0`) · `@astrojs/vercel` `12` · TypeScript `6.0` · Nanostores · Zod `4` · Lenis · Resend + Astro Actions
- **Design System:** Borderless monochrome Swiss surfaces (`#FFFFFF` / `#F6F6F5` / `#0A0A0A`) with selective Signal Red (`#E60000` / AA `#B80000`), `2px` small-card grids, `16px` feature grids, and **3 canonical breakpoints** (Phone default · Tablet `810px` · Desktop `1200px`).
- **Typography:** Self-hosted `Bricolage Grotesque`, `Geist`, and `Geist Mono` via Astro’s native Fonts API (zero third-party runtime font requests).
- **Interactive Islands:**
  - **Work Index (`WorkFilter.tsx`):** Grid View / Swiss Index switcher, live search, and 6 discipline filters across 15 case studies.
  - **Case Study Stage (`CaseStudyStage.tsx`):** DPR-capped WebGL2 optical sheen + orthographic Blueprint crosshair shader with `IntersectionObserver` pause and `prefers-reduced-motion` gating.
  - **Scope Estimator (`ScopeEstimator.tsx`):** Live pricing & timeline calculator that pre-fills `/contact` via query params.
  - **Animated `NavDrawer.tsx`:** Zero-CLS `position: absolute` mobile/tablet drawer sliding smoothly behind the sticky header bar.
  - **Contact Pipeline:** Astro Actions (`src/actions/index.ts`) + Resend for sub-second direct delivery with honeypot protection and Zod validation.
- **SEO & Agentic Readiness:** Full `@graph` JSON-LD across every page (`WebSite`, `Person`, `ProfessionalService`, `CollectionPage`, `CreativeWork`, `Service`, `FAQPage`, `AboutPage`, `ContactPage`, `BreadcrumbList`), canonical & OG/Twitter meta, [`/sitemap-index.xml`](https://webcodersevvy.vercel.app/sitemap-index.xml), AI-friendly [`/robots.txt`](./public/robots.txt), and [`/llms.txt`](./public/llms.txt).
- **Assets:** Official solid-black brand SVG marks self-hosted in `public/images/platforms/` (`8.7 KB` total) and optimized WebP editorial photography.

---

## 05 — Local Development

```bash
# Install dependencies
npm install

# Configure environment (for the contact form via Resend)
cp .env.example .env
# Add your RESEND_API_KEY in .env

# Start local dev server
npm run dev

# Typecheck & build production bundle
npm run build

# Preview production build
npm run preview
```

---

<div align="center">

### Let’s architect your next flagship storefront.

[webcodersevvy.vercel.app](https://webcodersevvy.vercel.app) &nbsp;·&nbsp;
[webcodersevvy@gmail.com](mailto:webcodersevvy@gmail.com) &nbsp;·&nbsp;
[GitHub](https://github.com/webcodersevvy) &nbsp;·&nbsp;
[LinkedIn](https://www.linkedin.com/in/webcodersevvy/) &nbsp;·&nbsp;
[Contra](https://contra.com/webcodersevvy/) &nbsp;·&nbsp;
[Behance](https://www.behance.net/webcodersevvy/) &nbsp;·&nbsp;
[Instagram](https://www.instagram.com/webcodersevvy/) &nbsp;·&nbsp;
[X](https://x.com/webcodersevvy)

<sub>© 2026 webcodersevvy — Sewak Singh (Sevvy) · India (IST) · Remote Global</sub>

</div>
