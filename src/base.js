// What every part here is made with.

/** Where there is no page, as on a server that draws React, the file still loads. It only defines nothing. */
export const Base = globalThis.HTMLElement ?? class {};
/** Two copies on one page, say from a plugin: the first one stays. */
export const define = (name, make) => { if (globalThis.customElements && !customElements.get(name)) customElements.define(name, make); };

const PROPERTIES = new Set(["value", "checked", "selected", "indeterminate", "textContent"]);

/**
 * Makes an element. Text always goes in as text, never as markup.
 *   h("button", { class: "ui-button", "aria-pressed": on, onclick: save }, icon("check"), "Save")
 * Names are as in HTML. null, undefined and false leave something out, among the children too.
 */
export function h(tag, props, ...children) {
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
export const idOf = (el) => (el.id ||= `ui-${(++ids).toString(36)}-${Math.random().toString(36).slice(2, 6)}`);

/** One sheet for all shadow roots of a kind, made when the first is. */
const sheets = new Map();
export function styled(root, css) {
  if (!sheets.has(css)) { const sheet = new CSSStyleSheet(); sheet.replaceSync(css); sheets.set(css, sheet); }
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheets.get(css)];
}
/**
 * The library's styles inside a shadow root of yours, where a page's stylesheet doesn't reach.
 * The tokens come in by themselves, so a look and light or dark apply there too.
 */
export function useStyles(root) { styled(root, CSS_TEXT); }

/** Reads and writes an attribute as a property. */
export const flag = (name) => ({ get() { return this.hasAttribute(name); }, set(on) { this.toggleAttribute(name, !!on); }, configurable: true, enumerable: true });
export const words = (name, fallback = "") => ({ get() { return this.getAttribute(name) ?? fallback; }, set(v) { if (v === null || v === undefined) this.removeAttribute(name); else this.setAttribute(name, v); }, configurable: true, enumerable: true });
/** The same for all of an element's attributes. A property that was set before the element was defined goes in too. */
export function reflect(make, attributes) { for (const [property, kind] of Object.entries(attributes)) Object.defineProperty(make.prototype, property, kind); }
export function catchUp(el, ...properties) {
  for (const p of properties) if (Object.hasOwn(el, p)) { const v = el[p]; delete el[p]; el[p] = v; }
}
export const say = (el, name, detail, more) => el.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, ...more }));

/** What has the keyboard, also inside shadow roots. */
export function focused() { let at = document.activeElement; while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement; return at; }
export const isRtl = (el) => getComputedStyle(el).direction === "rtl";

/** Moves through things that lie in a line: the next one for a key, or undefined when the key means nothing here. */
export function step(key, list, now, { across = false, rtl = false } = {}) {
  const at = list.indexOf(now), [back, on] = across ? (rtl ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"]) : ["ArrowUp", "ArrowDown"];
  if (key === "Home") return list[0];
  if (key === "End") return list.at(-1);
  if (key === on) return list[(at + 1) % list.length];
  if (key === back) return list[at < 0 ? list.length - 1 : (at - 1 + list.length) % list.length];
}

const WHO = 8;
/** The same color for a name each time and in every project: a token, "var(--ui-who-3)". */
export const colorOf = (name) => `var(--ui-who-${([...String(name)].reduce((sum, c) => (sum * 31 + c.codePointAt(0)) >>> 0, 7) % WHO) + 1})`;
