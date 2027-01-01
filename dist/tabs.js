/*! Palette 0.2.2, only ui-tabs. MIT licence. Copyright (c) 2026 phantamorphism */
// What every part here is made with.

/** Where there is no page, as on a server that draws React, the file still loads. It only defines nothing. */
const Base = globalThis.HTMLElement ?? class {};
/** Two copies on one page, say from a plugin: the first one stays. */
const define = (name, make) => { if (globalThis.customElements && !customElements.get(name)) customElements.define(name, make); };

const PROPERTIES = new Set(["value", "checked", "selected", "indeterminate", "textContent"]);

/**
 * Makes an element. Text always goes in as text, never as markup.
 *   h("button", { class: "ui-button", "aria-pressed": on, onclick: save }, icon("check"), "Save")
 * Names are as in HTML. null, undefined and false leave something out, among the children too.
 */
function h(tag, props, ...children) {
  const el = document.createElement(tag);
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  for (const [name, value] of Object.entries(props ?? {})) {
    if (value === null || value === undefined) continue;
    if (name.startsWith("on") && typeof value === "function") el.addEventListener(name.slice(2), value);
    else if (name.startsWith("aria-") || name.startsWith("data-")) el.setAttribute(name, String(value));
    else if (PROPERTIES.has(name)) el[name] = value;
    else if (value === false) continue;
    else if (name === "style" && typeof value === "object") for (const [k, v] of Object.entries(value)) el.style.setProperty(k, v);
    else if (name === "style") el.style.cssText = value;
    else if (typeof value === "object" || typeof value === "function") el[name] = value;
    else el.setAttribute(name, value === true ? "" : value);
  }
  return el;
}

let ids = 0;
/** The element's id, which it gets if it has none. */
const idOf = (el) => (el.id ||= `ui-${(++ids).toString(36)}-${Math.random().toString(36).slice(2, 6)}`);

/** One sheet for all shadow roots of a kind, made when the first is. */
const sheets = new Map();
function styled(root, css) {
  if (!sheets.has(css)) { const sheet = new CSSStyleSheet(); sheet.replaceSync(css); sheets.set(css, sheet); }
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheets.get(css)];
}

/** Reads and writes an attribute as a property. */
const flag = (name) => ({ get() { return this.hasAttribute(name); }, set(on) { this.toggleAttribute(name, !!on); }, configurable: true, enumerable: true });
const words = (name, fallback = "") => ({ get() { return this.getAttribute(name) ?? fallback; }, set(v) { if (v === null || v === undefined) this.removeAttribute(name); else this.setAttribute(name, v); }, configurable: true, enumerable: true });
/** The same for all of an element's attributes. A property that was set before the element was defined goes in too. */
function reflect(make, attributes) { for (const [property, kind] of Object.entries(attributes)) Object.defineProperty(make.prototype, property, kind); }
function catchUp(el, ...properties) {
  for (const p of properties) if (Object.hasOwn(el, p)) { const v = el[p]; delete el[p]; el[p] = v; }
}
const say = (el, name, detail, more) => el.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, ...more }));

/** What has the keyboard, also inside shadow roots. */
function focused() { let at = document.activeElement; while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement; return at; }
const isRtl = (el) => getComputedStyle(el).direction === "rtl";

/** Moves through things that lie in a line: the next one for a key, or undefined when the key means nothing here. */
function step(key, list, now, { across = false, rtl = false } = {}) {
  const at = list.indexOf(now), [back, on] = across ? (rtl ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"]) : ["ArrowUp", "ArrowDown"];
  if (key === "Home") return list[0];
  if (key === "End") return list.at(-1);
  if (key === on) return list[(at + 1) % list.length];
  if (key === back) return list[at < 0 ? list.length - 1 : (at - 1 + list.length) % list.length];
}

const WHO = 8;
/** The same color for a name each time and in every project: a token, "var(--ui-who-3)". */
const colorOf = (name) => `var(--ui-who-${([...String(name)].reduce((sum, c) => (sum * 31 + c.codePointAt(0)) >>> 0, 7) % WHO) + 1})`;

// Tabs. You write the buttons and, if you like, the parts they show, in here or, for tabs in the head of a panel, in that panel. Arrows, Home and End move between them.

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

export {  };
