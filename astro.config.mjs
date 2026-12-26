import { defineConfig, fontProviders } from "astro/config";
import solid from "@astrojs/solid-js";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

const SITE = "https://webcodersevvy.vercel.app";

export default defineConfig({
  site: SITE,
  output: "static",
  integrations: [solid(), sitemap()],

  // Instant route switching: prefetch all internal links on hover (and top nav on load).
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },

  // Native Astro Image Optimization (Sharp):
  // responsive srcset generation, automatic width/height (zero CLS), AVIF/WebP via <Picture />.
  image: {
    layout: "constrained",
  },

  // Built-in Font Provider API (Astro 7):
  // downloads and self-hosts woff2 files at build time under /_astro/fonts with
  // zero third-party runtime requests, metric-matched optimized fallbacks, and swap display.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-display",
      weights: [500],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
      display: "swap",
      fallbacks: ["system-ui", "-apple-system", "sans-serif"],
      optimizedFallbacks: true,
    },
    {
      provider: fontProviders.google(),
      name: "Public Sans",
      cssVariable: "--font-body",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
      display: "swap",
      fallbacks: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      optimizedFallbacks: true,
    },
    {
      provider: fontProviders.google(),
      name: "Geist Mono",
      cssVariable: "--font-mono",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
      display: "swap",
      fallbacks: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      optimizedFallbacks: true,
    },
  ],

  build: {
    inlineStylesheets: "always",
  },

  vite: {
    build: {
      cssMinify: true,
    },
  },

  adapter: vercel(),
});
