// A select whose choices say more than their name. You bring the <select>, and it keeps the value. This draws its list, with the `data-ui-note` of each option under the name.
import { Base, define, h, step, styled, useStyles } from "./base.js";
import { follow, Letters, putBy } from "./pop.js";

class Select extends Base {
  #list; #letters = new Letters(); #end; #was = false;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    // The browser's own list would open at a press on the select, so the press goes past it, to this.
    styled(root, ":host{display:inline-block;max-width:100%;cursor:pointer}:host([hidden]){display:none}::slotted(select){pointer-events:none}");
    this.#list = h("div", { class: "ui-choices", role: "listbox", popover: "auto", ontoggle: (e) => { if (e.newState === "closed") { this.#end?.(); this.#list.removeAttribute("data-placed"); } }, onkeydown: (e) => this.#key(e), onclick: (e) => this.#take(e.target.closest("[role=option]"), true) });
    root.append(h("slot"), this.#list);
  }
  connectedCallback() { this.addEventListener("pointerdown", this); this.addEventListener("click", this); this.addEventListener("keydown", this); }
  disconnectedCallback() { this.#end?.(); this.removeEventListener("pointerdown", this); this.removeEventListener("click", this); this.removeEventListener("keydown", this); }
  /** Your select. */
  get control() { return this.querySelector("select"); }
  get open() { return this.#list.matches(":popover-open"); }
  show() { this.#show(false); }
  /** After a press the row is where the mouse is, and the ring is only for the keyboard. */
  #show(pressed) {
    const { control } = this, quiet = { preventScroll: true, ...(pressed && { focusVisible: false }) };
    if (!control || control.matches(":disabled") || this.open) return;
    const row = (option) => option.hidden ? null : h("div", { role: "option", tabindex: "-1", "aria-selected": option.selected, "aria-disabled": option.matches(":disabled") || null, "data-at": option.index, onpointermove: (e) => { if (e.pointerType === "mouse" && !option.matches(":disabled")) e.currentTarget.focus({ preventScroll: true, focusVisible: false }); } },
      h("span", {}, option.label, option.dataset.uiNote && h("small", {}, option.dataset.uiNote)));
    this.#list.replaceChildren(...[...control.children].map((el) => (el.localName === "optgroup" ? h("div", { role: "group", "aria-label": el.label }, [...el.children].map(row)) : el.localName === "option" ? row(el) : null)).filter(Boolean));
    this.#list.setAttribute("aria-label", control.getAttribute("aria-label") ?? [...control.labels].map((l) => l.textContent.trim()).join(" "));
    this.#letters.forget();
    control.focus(quiet); // it goes back there
    this.#list.showPopover();
    const place = () => { const at = control.getBoundingClientRect(); const { style } = this.#list; style.minWidth = `${at.width}px`; style.maxWidth = at.width < 280 ? "" : style.minWidth; putBy(this.#list, at); };
    place();
    this.#list.setAttribute("data-placed", ""); // and it comes from there
    this.#end = follow(() => this.control, place);
    const on = this.#list.querySelector("[aria-selected=true]") ?? this.#rows[0];
    on?.focus(quiet);
    on?.scrollIntoView({ block: "nearest" });
  }
  close() { if (this.open) this.#list.hidePopover(); }
  get #rows() { return [...this.#list.querySelectorAll("[role=option]:not([aria-disabled])")]; }
  /** As when the browser's own list is used: the select has the value, and says so. */
  #take(row, pressed = false) {
    const { control } = this;
    if (!row || row.hasAttribute("aria-disabled")) return;
    this.close();
    control.focus({ preventScroll: true, ...(pressed && { focusVisible: false }) });
    const at = Number(row.dataset.at);
    if (control.selectedIndex === at) return;
    control.selectedIndex = at;
    control.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
  }
  handleEvent(e) {
    if (e.composedPath().includes(this.#list)) return;
    // A press closes an open list before the click comes, and that click shouldn't open it again.
    if (e.type === "pointerdown") this.#was = this.open;
    else if (e.type === "click") { if (!this.#was && !e.defaultPrevented && !e.target.closest("label")) this.#show(e.detail > 0); this.#was = false; }
    else if (!e.defaultPrevented && !e.ctrlKey && !e.metaKey && [" ", "Enter", "ArrowDown", "ArrowUp", "F4"].includes(e.key)) { e.preventDefault(); this.show(); }
  }
  #key(e) {
    e.stopPropagation();
    if (e.ctrlKey || e.metaKey) return;
    const rows = this.#rows, now = this.shadowRoot.activeElement;
    if (e.key === "Tab") return this.#take(now); // and the browser goes on from the select
    if (e.key === "Escape") { e.preventDefault(); this.close(); return this.control.focus({ preventScroll: true }); }
    if (e.key === "Enter" || (e.key === " " && !this.#letters.typing)) { e.preventDefault(); return this.#take(now); }
    const next = step(e.key, rows, now);
    if (next) { e.preventDefault(); this.#letters.forget(); }
    (next ?? this.#letters.find(e, rows, now))?.focus();
  }
}
define("ui-select", Select);
