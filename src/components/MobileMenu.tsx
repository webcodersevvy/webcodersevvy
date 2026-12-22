import { createSignal, onSettled } from "solid-js";
import { isMenuOpen, toggleMenu } from "../stores/ui";

export default function MobileMenu() {
  const [open, setOpen] = createSignal(isMenuOpen.get());

  onSettled(() => {
    setOpen(isMenuOpen.get());
    return isMenuOpen.subscribe((value) => {
      setOpen(value);
    });
  });

  return (
    <button
      id="mobile-menu-toggle"
      type="button"
      class={["mmenu-btn", { "is-open": open() }]}
      onClick={toggleMenu}
      aria-expanded={open() ? "true" : "false"}
      aria-controls="mobile-nav"
      aria-label={open() ? "Close navigation menu" : "Open navigation menu"}
    >
      <span class="mmenu-lines" aria-hidden="true">
        <span class="mmenu-line mmenu-line-top" />
        <span class="mmenu-line mmenu-line-bot" />
      </span>
      <span class="mmenu-text">{open() ? "Close" : "Menu"}</span>
    </button>
  );
}
