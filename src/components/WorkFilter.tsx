import { createMemo, createSignal, For, Show } from "solid-js";

export interface WorkListEntry {
  slug: string;
  title: string;
  client: string;
  type: string;
  category: string;
  year: string;
  description: string;
  stack: string[];
  coverImage?: string;
  coverSrcSet?: string;
  coverWidth?: number;
  coverHeight?: number;
  coverAlt?: string;
  kind?: "client" | "concept";
  repoUrl?: string;
}

export interface CategoryOption {
  label: string;
  count: number;
}

export interface WorkFilterProps {
  entries: WorkListEntry[];
  categories: CategoryOption[];
}

export default function WorkFilter(props: WorkFilterProps) {
  const [view, setView] = createSignal<"grid" | "index">("grid");
  const [active, setActive] = createSignal("All");
  const [query, setQuery] = createSignal("");

  const hasFilters = () => active() !== "All" || query().trim().length > 0;

  const visible = createMemo(() => {
    const cat = active();
    const q = query().trim().toLowerCase();
    return props.entries.filter((e) => {
      if (cat !== "All" && e.category !== cat) return false;
      if (!q) return true;
      const hay = [
        e.title,
        e.client,
        e.type,
        e.category,
        e.description,
        e.year,
        e.stack.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  });

  const reset = () => {
    setActive("All");
    setQuery("");
  };

  return (
    <div class="wf">
      <div class="wf-controls">
        <div class="wf-top">
          <div class="wf-views" role="group" aria-label="View mode">
            <button
              type="button"
              class={["wf-view-btn", { on: view() === "grid" }]}
              aria-pressed={view() === "grid" ? "true" : "false"}
              onClick={() => setView("grid")}
            >
              <span class="wf-dot" aria-hidden="true" />
              Grid view
            </button>
            <button
              type="button"
              class={["wf-view-btn", { on: view() === "index" }]}
              aria-pressed={view() === "index" ? "true" : "false"}
              onClick={() => setView("index")}
            >
              <span class="wf-dot" aria-hidden="true" />
              Swiss index
            </button>
          </div>

          <div class="wf-search-row">
            <label for="work-search" class="sr-only">
              Search case studies
            </label>
            <input
              id="work-search"
              type="search"
              class="wf-search"
              placeholder="Search case studies..."
              value={query()}
              onInput={(e) => setQuery(e.currentTarget.value)}
            />
            <button
              type="button"
              class="wf-reset"
              onClick={reset}
              disabled={!hasFilters()}
            >
              Reset filters
            </button>
          </div>
        </div>

        <div class="wf-cats">
          <p class="wf-label">Filter by discipline</p>
          <div class="wf-pills" role="group" aria-label="Filter work by discipline">
            <button
              type="button"
              class={["wf-pill", { on: active() === "All" }]}
              aria-pressed={active() === "All" ? "true" : "false"}
              onClick={() => setActive("All")}
            >
              <span class="wf-dot" aria-hidden="true" />
              All ({props.entries.length})
            </button>
            <For each={props.categories}>
              {(cat) => (
                <button
                  type="button"
                  class={["wf-pill", { on: active() === cat.label }]}
                  aria-pressed={active() === cat.label ? "true" : "false"}
                  onClick={() => setActive(cat.label)}
                >
                  <span class="wf-dot" aria-hidden="true" />
                  {cat.label}
                </button>
              )}
            </For>
          </div>
        </div>
      </div>

      <p class="sr-only" aria-live="polite">
        Showing {visible().length} of {props.entries.length} case studies
      </p>

      <Show
        when={visible().length > 0}
        fallback={
          <div class="wf-empty">
            <p class="eyebrow">No matching case studies</p>
            <p class="wf-empty-copy">
              No projects matched your current search or discipline filter.
            </p>
            <button type="button" class="btn btn-compact" onClick={reset}>
              Reset filters
            </button>
          </div>
        }
      >
        <Show
          when={view() === "grid"}
          fallback={
            <ul class="wf-index">
              <For each={visible()}>
                {(p, i) => (
                  <li>
                    <a class="wf-row" href={`/work/${p.slug}`}>
                      <span class="wf-idx meta" aria-hidden="true">
                        {String(i() + 1).padStart(2, "0")}
                      </span>
                      <span class="wf-rt">
                        <span class="wf-rtitle">{p.title}</span>
                        <span class="wf-rclient meta">
                          {p.client}
                          {p.kind === "concept" ? " · Concept" : ""}
                          {p.repoUrl ? " · GitHub" : ""}
                        </span>
                      </span>
                      <span class="wf-rtype meta">{p.type}</span>
                      <span class="wf-ryear meta">{p.year}</span>
                      <span class="wf-arr" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                )}
              </For>
            </ul>
          }
        >
          <ul class="wf-grid">
            <For each={visible()}>
              {(p) => (
                <li>
                  <a class="wf-card" href={`/work/${p.slug}`}>
                    <div class="wf-media">
                      <Show
                        when={p.coverImage}
                        fallback={
                          <div class="wf-placeholder meta">{p.client}</div>
                        }
                      >
                        <img
                          src={p.coverImage}
                          srcset={p.coverSrcSet}
                          sizes="(max-width: 809px) calc(100vw - 32px), (max-width: 1199px) 46vw, 31vw"
                          alt={p.coverAlt || `${p.client} — ${p.title}`}
                          width={p.coverWidth || 1200}
                          height={p.coverHeight || 900}
                          loading="lazy"
                          decoding="async"
                        />
                      </Show>
                    </div>
                    <div class="wf-body">
                      <div class="wf-meta-row meta">
                        <span class="wf-type">{p.type}</span>
                        <span class="wf-year">{p.year}</span>
                      </div>
                      <h2 class="wf-title">{p.title}</h2>
                      <p class="wf-desc">{p.description}</p>
                      <div class="wf-foot meta">
                        <span class="wf-stack">
                          {p.stack.slice(0, 4).join(" · ")}
                        </span>
                        <span class="wf-card-arr" aria-hidden="true">
                          ↗
                        </span>
                      </div>
                    </div>
                  </a>
                </li>
              )}
            </For>
          </ul>
        </Show>
      </Show>
    </div>
  );
}
