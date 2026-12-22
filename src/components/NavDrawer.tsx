import { createEffect, createSignal, onSettled } from "solid-js";
import { closeMenu, isMenuOpen } from "../stores/ui";

export interface NavLink {
  href: string;
  label: string;
}

export interface NavDrawerProps {
  links: NavLink[];
  current: string;
}

export default function NavDrawer(props: NavDrawerProps) {
  const [open, setOpen] = createSignal(isMenuOpen.get());
  const [activePath, setActivePath] = createSignal(props.current);
  let panelEl: HTMLElement | undefined;

  const isActive = (href: string) => {
    const p = activePath();
    return p === href || (href !== "/" && p.startsWith(`${href}/`));
  };

  onSettled(() => {
    // Sync initial & subsequent store updates across sibling Astro islands
    setOpen(isMenuOpen.get());
    const unsubStore = isMenuOpen.subscribe((val) => {
      setOpen(val);
    });

    // Track current route cleanly across Astro ClientRouter transitions
    const onPageLoad = () => {
      const path = window.location.pathname.replace(/\/$/, "") || "/";
      setActivePath(path);
      closeMenu();
      document.body.style.overflow = "";
    };
    const onBeforeSwap = () => {
      closeMenu();
      document.body.style.overflow = "";
    };

    // Escape key closes drawer and restores focus to the Menu button
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isMenuOpen.get()) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        document.getElementById("mobile-menu-toggle")?.focus();
        return;
      }
      if (e.key !== "Tab" || !panelEl) return;
      const focusables = Array.from(
        document.querySelectorAll<HTMLElement>(
          "#mobile-menu-toggle, #mobile-nav a, #mobile-nav button"
        )
      ).filter((el) => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    // Close automatically when viewport grows to desktop nav
    const mq = window.matchMedia("(min-width: 1024px)");
    const onResize = () => {
      if (mq.matches && isMenuOpen.get()) {
        closeMenu();
      }
    };

    document.addEventListener("astro:page-load", onPageLoad);
    document.addEventListener("astro:before-swap", onBeforeSwap);
    document.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onResize);

    return () => {
      unsubStore();
      document.removeEventListener("astro:page-load", onPageLoad);
      document.removeEventListener("astro:before-swap", onBeforeSwap);
      document.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onResize);
      document.body.style.overflow = "";
    };
  });

  createEffect(
    () => open(),
    (isOpen) => {
      document.body.style.overflow = isOpen ? "hidden" : "";
      if (panelEl) {
        if (isOpen) {
          panelEl.removeAttribute("inert");
        } else {
          panelEl.setAttribute("inert", "");
        }
      }
      if (isOpen) {
        // Delay slightly so focus lands after the drawer starts sliding in
        const t = window.setTimeout(() => {
          if (isMenuOpen.get()) {
            panelEl?.querySelector<HTMLAnchorElement>("a")?.focus();
          }
        }, 60);
        return () => window.clearTimeout(t);
      }
    }
  );

  return (
    <div
      class={["nav-drawer-slot", { "is-open": open() }]}
      aria-hidden={open() ? "false" : "true"}
    >
      <div
        class="nav-drawer-scrim"
        onClick={closeMenu}
        aria-hidden="true"
      />
      <nav
        id="mobile-nav"
        ref={(el) => {
          panelEl = el;
          if (!open()) el.setAttribute("inert", "");
        }}
        class={["nav-drawer", { "is-open": open() }]}
        aria-label="Mobile navigation"
      >
        <ul class="nav-drawer-list">
          {props.links.map((l, idx) => (
            <li
              class="nav-drawer-item"
              style={{ "--stagger": `${idx * 45 + 90}ms` }}
            >
              <a
                href={l.href}
                class="nav-drawer-link"
                onClick={closeMenu}
                aria-current={isActive(l.href) ? "page" : undefined}
              >
                <span class="nav-drawer-link-left">
                  <span class="nav-drawer-idx meta" aria-hidden="true">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span class="nav-drawer-label">{l.label}</span>
                </span>
                <span class="nav-drawer-arr" aria-hidden="true">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div class="nav-drawer-meta">
          <div class="nav-drawer-status">
            <span class="nav-drawer-dot" aria-hidden="true" />
            <span class="meta">India (IST) · Remote Global · Q1/Q2 2027</span>
          </div>
          <a
            class="btn btn-red nav-drawer-cta"
            href="/contact"
            onClick={closeMenu}
          >
            Start a project <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
