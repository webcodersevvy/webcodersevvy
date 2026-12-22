import { createMemo, createSignal, For } from "solid-js";

interface TrackOption {
  id: string;
  index: string;
  label: string;
  contactType: string;
  baseMin: number;
  baseMax: number;
  baseWeeks: [number, number];
  summary: string;
}

const TRACKS: TrackOption[] = [
  {
    id: "shopify",
    index: "S.01",
    label: "Shopify OS 2.0 Theme",
    contactType: "Shopify Theme Development",
    baseMin: 3200,
    baseMax: 5200,
    baseWeeks: [4, 6],
    summary:
      "Custom Liquid architecture, modular Theme Blocks, native Cart API drawer, and zero app bloat.",
  },
  {
    id: "headless",
    index: "S.02",
    label: "Headless Commerce",
    contactType: "Headless Commerce",
    baseMin: 5500,
    baseMax: 8500,
    baseWeeks: [5, 8],
    summary:
      "Static-first Astro or Next.js storefront wired to Shopify/Wix Storefront GraphQL APIs.",
  },
  {
    id: "framer",
    index: "S.03",
    label: "Framer / Webflow Site",
    contactType: "Webflow / Framer",
    baseMin: 2200,
    baseMax: 3800,
    baseWeeks: [2, 4],
    summary:
      "Editorial marketing system, editable CMS architecture, tactile motion, and Loom handoff.",
  },
  {
    id: "frontend",
    index: "S.04",
    label: "Frontend System",
    contactType: "Frontend Development",
    baseMin: 2800,
    baseMax: 4800,
    baseWeeks: [3, 5],
    summary:
      "Design-to-code TypeScript primitives, CSS tokens, and WCAG 2.2 AA accessible components.",
  },
  {
    id: "cwv",
    index: "S.05",
    label: "CWV Speed Audit",
    contactType: "Performance Optimization",
    baseMin: 1200,
    baseMax: 2200,
    baseWeeks: [1, 2],
    summary:
      "Script waterfall triage, font/media preloading, layout-shift fixes, and verified benchmarks.",
  },
  {
    id: "whitelabel",
    index: "S.06",
    label: "White-label Sprint",
    contactType: "White-label / Agency",
    baseMin: 2500,
    baseMax: 4500,
    baseWeeks: [2, 4],
    summary:
      "Senior NDA build capacity embedded inside your agency’s Figma, Slack, and Git workflow.",
  },
];

const TIERS = [
  {
    id: "focused",
    label: "Focused",
    mult: 1.0,
    extraWeeks: 0,
    desc: "Core flagship pages & essential flows",
  },
  {
    id: "flagship",
    label: "Flagship",
    mult: 1.38,
    extraWeeks: 2,
    desc: "Full custom system, editorial lookbooks & CMS",
  },
  {
    id: "enterprise",
    label: "Enterprise",
    mult: 1.85,
    extraWeeks: 4,
    desc: "Multi-region catalog, complex integrations & CI",
  },
];

const ADDONS = [
  { id: "webgl", label: "Custom WebGL / Shaders", min: 900, max: 1600 },
  { id: "tokens", label: "Design Token System", min: 700, max: 1200 },
  { id: "i18n", label: "Multi-currency / Locales", min: 650, max: 1100 },
  { id: "migration", label: "Catalog & SEO Migration", min: 800, max: 1400 },
];

function budgetBucket(min: number, max: number): string {
  const avg = (min + max) / 2;
  if (avg < 2000) return "Under $2k";
  if (avg < 5000) return "$2–5k";
  if (avg < 10000) return "$5–10k";
  return "$10k+";
}

export default function ScopeEstimator() {
  const [trackId, setTrackId] = createSignal("shopify");
  const [tierId, setTierId] = createSignal("flagship");
  const [addons, setAddons] = createSignal<string[]>(["tokens"]);
  const [isAgency, setIsAgency] = createSignal(false);

  const toggleAddon = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = createMemo(() => {
    const track = TRACKS.find((t) => t.id === trackId()) || TRACKS[0];
    const tier = TIERS.find((t) => t.id === tierId()) || TIERS[1];
    const selectedAddons = ADDONS.filter((a) => addons().includes(a.id));

    const addonMin = selectedAddons.reduce((s, a) => s + a.min, 0);
    const addonMax = selectedAddons.reduce((s, a) => s + a.max, 0);
    const addonWeeks = Math.min(selectedAddons.length, 2);

    const min = Math.round((track.baseMin * tier.mult + addonMin) / 100) * 100;
    const max = Math.round((track.baseMax * tier.mult + addonMax) / 100) * 100;
    const minW = track.baseWeeks[0] + tier.extraWeeks;
    const maxW = track.baseWeeks[1] + tier.extraWeeks + addonWeeks;

    return {
      track,
      tier,
      selectedAddons,
      min,
      max,
      weeks: `${minW}–${maxW} weeks`,
    };
  });

  const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

  const contactHref = createMemo(() => {
    const est = estimate();
    const params = new URLSearchParams({
      track: est.track.contactType,
      budget: budgetBucket(est.min, est.max),
      tier: est.tier.label,
      estimate: `${fmt(est.min)}–${fmt(est.max)}`,
    });
    if (est.selectedAddons.length > 0) {
      params.set("addons", est.selectedAddons.map((a) => a.label).join(", "));
    }
    if (isAgency() || est.track.id === "whitelabel") {
      params.set("agency", "1");
    }
    return `/contact?${params.toString()}`;
  });

  return (
    <div class="est">
      <div class="est-left">
        <div class="est-group">
          <p class="est-step meta">01 — Select primary track</p>
          <div class="est-tracks" role="group" aria-label="Select primary track">
            <For each={TRACKS}>
              {(t) => (
                <button
                  type="button"
                  class="est-track"
                  classList={{ on: t.id === trackId() }}
                  aria-pressed={t.id === trackId()}
                  onClick={() => setTrackId(t.id)}
                >
                  <span class="est-track-idx meta">{t.index}</span>
                  <span class="est-track-label">{t.label}</span>
                </button>
              )}
            </For>
          </div>
        </div>

        <div class="est-group">
          <p class="est-step meta">02 — Scope depth</p>
          <div class="est-tiers" role="group" aria-label="Scope depth">
            <For each={TIERS}>
              {(tier) => (
                <button
                  type="button"
                  class="est-tier meta"
                  classList={{ on: tier.id === tierId() }}
                  aria-pressed={tier.id === tierId()}
                  onClick={() => setTierId(tier.id)}
                >
                  {tier.label}
                </button>
              )}
            </For>
          </div>
          <p class="est-desc">{estimate().tier.desc}</p>
        </div>

        <div class="est-group">
          <p class="est-step meta">03 — Optional modules</p>
          <div class="est-addons" role="group" aria-label="Optional modules">
            <For each={ADDONS}>
              {(a) => {
                const isOn = () => addons().includes(a.id);
                return (
                  <button
                    type="button"
                    class="est-addon meta"
                    classList={{ on: isOn() }}
                    aria-pressed={isOn()}
                    onClick={() => toggleAddon(a.id)}
                  >
                    <span class="est-addon-dot" aria-hidden="true" />
                    {a.label}
                  </button>
                );
              }}
            </For>
          </div>
        </div>

        <div class="est-agency">
          <div class="est-agency-copy">
            <span class="est-agency-title">
              Agency / White-label Partnership
            </span>
            <span class="est-agency-sub">
              NDA execution inside your Slack, Figma &amp; Git workflow
            </span>
          </div>
          <button
            type="button"
            class="est-toggle"
            classList={{ on: isAgency() }}
            aria-pressed={isAgency()}
            aria-label="Toggle agency white-label partnership"
            onClick={() => setIsAgency((v) => !v)}
          >
            <span class="est-knob" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div class="est-right">
        <div class="est-out">
          <div class="est-out-top meta">
            <span class="est-out-code">ESTIMATE // {estimate().track.index}</span>
            <span class="est-out-mode">
              {isAgency() || estimate().track.id === "whitelabel"
                ? "WHITE-LABEL NDA"
                : "DIRECT BRAND"}
            </span>
          </div>

          <div class="est-price-block">
            <span class="est-out-label meta">Estimated Investment</span>
            <div class="est-price" aria-live="polite">
              {fmt(estimate().min)} – {fmt(estimate().max)}
            </div>
          </div>

          <div class="est-metrics">
            <div class="est-metric">
              <span class="est-out-label meta">Projected Timeline</span>
              <span class="est-metric-val meta">{estimate().weeks}</span>
            </div>
            <div class="est-metric">
              <span class="est-out-label meta">Delivery Cadence</span>
              <span class="est-metric-val meta">Weekly Staging</span>
            </div>
          </div>

          <p class="est-summary">{estimate().track.summary}</p>

          <div class="est-included">
            <span class="est-out-label meta">Included in written scope</span>
            <div class="est-tags">
              <span class="est-tag meta">{estimate().track.label}</span>
              <span class="est-tag meta">{estimate().tier.label} Tier</span>
              <span class="est-tag meta">WCAG 2.2 AA QA</span>
              <span class="est-tag meta">14-Day Launch Warranty</span>
              <For each={estimate().selectedAddons}>
                {(a) => <span class="est-tag meta">{a.label}</span>}
              </For>
            </div>
          </div>
        </div>

        <a class="est-cta meta" href={contactHref()}>
          <span>Lock in this scope</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
