import { defineConfig, fontProviders } from "astro/config";
import solid from "@astrojs/solid-js";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";

const SITE = "https://webcodersevvy.vercel.app";

export default defineConfig({
  site: SITE,
  output: "static",
  integrations: [solid(), sitemap()],

  // Self-hosted Google Fonts via Astro's native Fonts API:
  // downloaded at build, served from /_astro/fonts with zero third-party runtime
  // requests, metric-matched fallbacks, and font-display: swap.
  fonts: [
    {
      provider: fontProviders.google(),
      name: "Bricolage Grotesque",
      cssVariable: "--font-display",
      weights: [500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "-apple-system", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Geist",
      cssVariable: "--font-body",
      weights: [400, 500],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
    },
    {
      provider: fontProviders.google(),
      name: "Geist Mono",
      cssVariable: "--font-mono",
      weights: [400],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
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
