import { createEffect, createSignal, onSettled } from "solid-js";
import { isMenuOpen, toggleMenu, closeMenu } from "../stores/ui";

interface Link {
  href: string;
  label: string;
}

export default function MobileMenu(props: { links: Link[]; current: string }) {
  const [open, setOpen] = createSignal(isMenuOpen.get());
  let btn!: HTMLButtonElement;
  let panel: HTMLElement | undefined;

  onSettled(() => {
    setOpen(isMenuOpen.get());
    return isMenuOpen.subscribe((value) => {
      setOpen(value);
    });
  });

  createEffect(
    () => open(),
    (isOpen) => {
      if (isOpen) {
        document.body.style.overflow = "hidden";
        panel?.querySelector("a")?.focus();
      } else {
        document.body.style.overflow = "";
        if (panel && document.activeElement && panel.contains(document.activeElement)) {
          btn?.focus();
        }
      }
    }
  );

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      closeMenu();
      btn?.focus();
      return;
    }
    if (e.key !== "Tab" || !panel) return;
    const items = Array.from(panel.querySelectorAll("a, button"));
    if (items.length === 0) return;
    const first = items[0] as HTMLElement;
    const last = items[items.length - 1] as HTMLElement;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div class="mmenu" onKeyDown={onKeyDown}>
      <button
        type="button"
        class="mmenu-btn"
        ref={btn}
        onClick={toggleMenu}
        aria-expanded={open() ? "true" : "false"}
        aria-controls="mobile-nav"
      >
        {open() ? "Close" : "Menu"}
      </button>
      {open() && (
        <nav
          id="mobile-nav"
          class="mmenu-panel"
          aria-label="Mobile navigation"
          ref={(el) => (panel = el)}
        >
          <ul>
            {props.links.map((l) => (
              <li>
                <a
                  href={l.href}
                  onClick={closeMenu}
                  aria-current={props.current === l.href ? "page" : undefined}
                >
                  {l.label} <span class="arr" aria-hidden="true">→</span>
                </a>
              </li>
            ))}
          </ul>
          <div class="mmenu-meta">
            <p class="meta" style={{ color: "var(--ink-on-dark-muted)", margin: 0 }}>
              India (IST) · Remote Global · Q1/Q2 2027
            </p>
            <a class="btn btn-red" href="/contact" onClick={closeMenu}>
              Start a project <span aria-hidden="true">→</span>
            </a>
          </div>
        </nav>
      )}
    </div>
  );
}
