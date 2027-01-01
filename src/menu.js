// A menu on a button. You write the buttons or links in it. It opens under the button that `for` names, or over it where there is no room.
import { Base, catchUp, define, reflect, say, step, words } from "./base.js";
import { Letters, Tie } from "./pop.js";

class Menu extends Base {
  static observedAttributes = ["for"];
  #tie = new Tie(this, "menu", this); #letters = new Letters(); #inside = false; #first = null; #watch;
  connectedCallback() {
    catchUp(this, "for", "align");
    if (!this.hasAttribute("popover")) this.setAttribute("popover", "auto");
    if (!this.hasAttribute("role")) this.setAttribute("role", "menu");
    this.#watch ??= new MutationObserver(() => this.#name());
    this.#watch.observe(this, { childList: true, subtree: true });
    for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.addEventListener(type, this);
    this.#name();
    this.#tie.connect();
  }
  disconnectedCallback() { this.#watch.disconnect(); this.#tie.disconnect(); for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.removeEventListener(type, this); }
  attributeChangedCallback() { this.#tie.renamed(); }

  /** The button it belongs to. Set it yourself if it has no id. */
  get button() { return this.#tie.button; }
  set button(el) { this.#tie.button = el; }
  get open() { return this.matches(":popover-open"); }
  show() { if (!this.open) this.showPopover(); }
  close() { if (this.open) this.hidePopover(); }

  get #items() { return [...this.querySelectorAll("button, a[href]")].filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true" && !el.hidden); }
  #name() {
    for (const el of this.querySelectorAll("button, a[href]")) {
      const role = !el.hasAttribute("aria-checked") ? "menuitem" : el.closest("[role=group]") && this.contains(el.closest("[role=group]")) ? "menuitemradio" : "menuitemcheckbox";
      if (el.getAttribute("role") !== role) el.setAttribute("role", role);
      if (el.tabIndex !== -1) el.tabIndex = -1;
      if (el.localName === "button" && !el.hasAttribute("type")) el.type = "button";
    }
    if (this.open) this.#tie.place();
  }

  handleEvent(e) {
    if (e.type === "beforetoggle") {
      this.#letters.forget();
      if (e.newState === "closed") this.#inside = this.matches(":focus-within"); else say(this, "ui-open");
    } else if (e.type === "toggle") {
      const open = e.newState === "open";
      this.#tie.says(open);
      if (open) {
        this.#tie.follow();
        this.#tie.place();
        const items = this.#items;
        (this.#first === "last" ? items.at(-1) : items.find((el) => el.getAttribute("aria-checked") === "true") ?? items[0])?.focus({ preventScroll: false });
      } else {
        this.#tie.stay();
        this.removeAttribute("data-placed");
        // Back to the button, unless what was chosen has taken the keyboard somewhere else.
        const now = this.getRootNode().activeElement;
        if (this.#inside && (!now || now === document.body || this.contains(now))) this.button?.focus({ preventScroll: true });
        say(this, "ui-close");
      }
      this.#first = null;
    } else if (e.type === "click") {
      const item = e.target.closest("button, a[href]");
      if (item && this.contains(item) && item.getAttribute("aria-disabled") !== "true") this.close();
    } else this.#key(e);
  }
  #key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.currentTarget !== this) {
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || this.open) return;
      e.preventDefault();
      this.#first = e.key === "ArrowUp" ? "last" : null;
      return this.show();
    }
    if (e.key === "Tab") { this.button?.focus(); this.close(); return; } // and the browser goes on from there
    const items = this.#items, now = items.find((el) => el === this.getRootNode().activeElement), next = step(e.key, items, now);
    if (next) { e.preventDefault(); this.#letters.forget(); }
    (next ?? this.#letters.find(e, items, now))?.focus();
  }
}
reflect(Menu, { for: words("for"), align: words("align", "start") });
define("ui-menu", Menu);
