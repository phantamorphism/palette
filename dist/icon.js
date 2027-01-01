/*! Palette 0.2.2, only ui-icon. MIT licence. Copyright (c) 2026 phantamorphism */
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

// Icons: lines on a field of 24 by 24, in the color of the text around them.

const ICONS = {
  plus: "M12 5v14M5 12h14", close: "M6 6l12 12M18 6L6 18", check: "M5 12.5l4.5 4.5L19 7", more: "M5 12h.01M12 12h.01M19 12h.01",
  left: "M14.5 6l-6 6 6 6", right: "M9.5 6l6 6-6 6", down: "M6 9.5l6 6 6-6", up: "M6 14.5l6-6 6 6", send: "M12 19V5M5.5 11.5L12 5l6.5 6.5", end: "M12 5v14M5.5 12.5L12 19l6.5-6.5",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.5 4.5", side: "M5.5 4.5h13a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM9.5 4.5v15",
  sliders: "M3.5 7.5h8M17 7.5h3.5M3.5 16.5h3.5M12.5 16.5h8M14.25 10.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5zM9.75 19.25a2.75 2.75 0 1 0 0-5.5 2.75 2.75 0 0 0 0 5.5z",
  chat: "M5.5 4.5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H11l-4.5 4v-4h-1a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z", stop: "M7 7h10v10H7z", play: "M8 5.5v13l10.5-6.5z", pause: "M8.5 6v12M15.5 6v12",
  attach: "M19.5 11.5l-7.6 7.6a4.6 4.6 0 0 1-6.5-6.5l7.9-7.9a3.1 3.1 0 0 1 4.4 4.4l-7.9 7.9a1.6 1.6 0 0 1-2.2-2.2l7-7",
  copy: "M10.5 8.5h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM5.5 15.5a2 2 0 0 1-1-1.7V6.5a2 2 0 0 1 2-2h7.3a2 2 0 0 1 1.7 1",
  out: "M14 4.5h5.5V10M19.5 4.5L11 13M10 5.5H6.5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V14", edit: "M4.5 19.5l1-4.5L16 4.5a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L9 18.5zM14 6.5l3.5 3.5",
  trash: "M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 11.7a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7M10.3 11v5M13.7 11v5",
  folder: "M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4.5l2 2.5H19A1.5 1.5 0 0 1 20.5 9.5v8A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z", page: "M6 5a1.5 1.5 0 0 1 1.5-1.5H14L18.5 8v11a1.5 1.5 0 0 1-1.5 1.5H7.5A1.5 1.5 0 0 1 6 19zM14 3.5V8h4.5",
  undo: "M8.5 5L4.5 9l4 4M4.5 9H14a5.5 5.5 0 0 1 0 11H9", history: "M4 12a8 8 0 1 0 2.6-5.9L4 8.5M4 4v4.5h4.5M12 8v4.5l3 1.8", refresh: "M19.5 5v4.5H15M4.5 19v-4.5H9M18.9 9.5A7.5 7.5 0 0 0 5.6 8M5.1 14.5A7.5 7.5 0 0 0 18.4 16",
  info: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 11v5M12 8h.01", warn: "M12 4.5l8.5 15h-17zM12 10v4.5M12 17h.01", person: "M12 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5zM4.8 20a7.3 7.3 0 0 1 14.4 0",
  agent: "M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1z", sun: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 3v1.5M12 19.5V21M3 12h1.5M19.5 12H21M5.6 5.6l1.1 1.1M17.3 17.3l1.1 1.1M5.6 18.4l1.1-1.1M17.3 6.7l1.1-1.1", moon: "M19.5 14A8 8 0 1 1 10 4.5a6.3 6.3 0 0 0 9.5 9.5z",
  // These two redrawn in lines from Phosphor Icons 2, MIT, Copyright (c) 2023 Phosphor Icons: licenses/phosphor-icons.txt.
  gear: "M10.4 5.3L10.8 3.2L13.2 3.2L13.6 5.3L15.6 6.1L17.4 4.9L19.1 6.6L17.9 8.4L18.7 10.4L20.8 10.8L20.8 13.2L18.7 13.6L17.9 15.6L19.1 17.4L17.4 19.1L15.6 17.9L13.6 18.7L13.2 20.8L10.8 20.8L10.4 18.7L8.4 17.9L6.6 19.1L4.9 17.4L6.1 15.6L5.3 13.6L3.2 13.2L3.2 10.8L5.3 10.4L6.1 8.4L4.9 6.6L6.6 4.9L8.4 6.1zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", shop: "M5.5 4.5h13l2 5v1.2a2.83 2.83 0 0 1-5.67 0 2.83 2.83 0 0 1-5.66 0 2.83 2.83 0 0 1-5.67 0V9.5zM3.5 9.5h17M5 13.3V18a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 18v-4.7",
};
const drawn = new Set();

/** Adds icons of your own, or puts yours in place of one here: { rocket: "M12 3…" }. Paths on 24 by 24, drawn as lines. */
function defineIcons(more) {
  Object.assign(ICONS, more);
  for (const ref of drawn) { const el = ref.deref(); if (!el) drawn.delete(ref); else if (el.name in more) el.draw(); }
}
/** The names there are. */
const iconNames = () => Object.keys(ICONS);
/** An icon as an element: icon("plus"). It says nothing by itself, so a button with only an icon needs an aria-label. */
const icon = (name) => h("ui-icon", { name });

const SVG = "http://www.w3.org/2000/svg";
class Icon extends Base {
  static observedAttributes = ["name"];
  #path;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `:host{display:inline-block;flex:none;width:var(--ui-size-icon,16px);height:var(--ui-size-icon,16px)}:host([hidden]){display:none}svg{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:var(--ui-stroke,1.7);stroke-linecap:round;stroke-linejoin:round}`);
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.append(this.#path = document.createElementNS(SVG, "path"));
    root.append(svg);
    drawn.add(new WeakRef(this));
  }
  connectedCallback() { catchUp(this, "name"); }
  attributeChangedCallback() { this.draw(); }
  draw() {
    const d = Object.hasOwn(ICONS, this.name) ? ICONS[this.name] : "";
    if (!d && this.name) console.warn(`ui-icon: there is no icon "${this.name}". Add it with defineIcons().`);
    this.#path.setAttribute("d", d);
    this.#path.style.fill = this.name === "stop" ? "currentColor" : "";
    // A dot is a line of no length, and wants a wider pen.
    this.#path.style.strokeWidth = this.name === "more" ? "calc(1px * var(--ui-stroke, 1.7) + .9px)" : "";
  }
}
reflect(Icon, { name: words("name") });
define("ui-icon", Icon);

export { defineIcons, icon, iconNames };
