// Tabs. You write the buttons and, if you like, the parts they show, in here or, for tabs in the head of a panel, in that panel. Arrows, Home and End move between them.
import { Base, catchUp, define, idOf, isRtl, reflect, say, step, words } from "./base.js";

class Tabs extends Base {
  static observedAttributes = ["selected"];
  #watch;
  connectedCallback() {
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true, subtree: true });
    if (this.#home !== this) this.#watch.observe(this.#home, { childList: true });
    this.addEventListener("click", this);
    this.addEventListener("keydown", this);
    catchUp(this, "selected");
    this.#tie();
  }
  disconnectedCallback() { this.#watch.disconnect(); this.removeEventListener("click", this); this.removeEventListener("keydown", this); }
  attributeChangedCallback() { if (this.isConnected) this.#tie(); }
  /** Where its parts are. */
  get #home() { return this.slot === "tabs" && this.parentElement?.localName === "ui-panel" ? this.parentElement : this; }
  get #buttons() { return [...this.querySelectorAll(":scope > [role=tablist] > button")]; }
  /** Never adds, moves or removes anything of yours, only says what each thing is. */
  #tie() {
    const buttons = this.#buttons, set = (el, name, value) => { if (el.getAttribute(name) !== value) el.setAttribute(name, value); };
    const on = buttons.find((b) => b.value === this.selected) ?? buttons[0];
    for (const b of buttons) {
      set(b, "type", "button"); set(b, "role", "tab"); set(b, "aria-selected", String(b === on)); set(b, "tabindex", b === on ? "0" : "-1");
      const shows = this.#home.querySelector(`:scope > [data-tab="${CSS.escape(b.value)}"]`);
      if (!shows) continue;
      set(b, "aria-controls", idOf(shows)); set(shows, "role", "tabpanel"); set(shows, "aria-labelledby", idOf(b));
      if (shows.hidden !== (b !== on)) shows.hidden = b !== on;
    }
  }
  #choose(button) {
    if (button.value === (this.selected || this.#buttons[0]?.value)) return;
    this.selected = button.value;
    button.scrollIntoView({ block: "nearest", inline: "nearest" });
    say(this, "ui-select", { value: button.value });
  }
  handleEvent(e) {
    const button = e.target.closest?.("button"), buttons = this.#buttons;
    if (!buttons.includes(button)) return;
    if (e.type === "click") return this.#choose(button);
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const next = step(e.key, buttons.filter((b) => !b.disabled), button, { across: true, rtl: isRtl(this) });
    if (!next) return;
    e.preventDefault();
    next.focus();
    this.#choose(next);
  }
}
reflect(Tabs, { selected: words("selected") });
define("ui-tabs", Tabs);
