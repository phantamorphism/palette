// The frame of an app: a side that folds away, the main part, and room for a panel. On a narrow screen the side and the panel lie over the main part.
import { Base, catchUp, define, flag, h, reflect, say, styled, useStyles, words } from "./base.js";

class Shell extends Base {
  static observedAttributes = ["folded", "fold"];
  #side; #main; #panel; #narrow = false; #drawer = false; #size; #opener = null; #slots;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:block;height:100%;min-height:0;color:var(--ui-text)}:host([hidden]){display:none}
#all{position:relative;display:grid;grid-template:minmax(0,1fr)/auto minmax(0,1fr) auto;height:100%;overflow:hidden}
#side{grid-area:1/1;width:var(--ui-side,264px);min-height:0;overflow:auto;border-inline-end:var(--ui-line-width) solid var(--ui-line)}#main,#panel{min-width:0;min-height:0}#panel{grid-area:1/3;pointer-events:none}::slotted([slot=panel]){pointer-events:auto}#main{grid-area:1/2;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr)}::slotted(*){box-sizing:border-box}::slotted([slot=side]){min-height:100%}
#shade{display:none;position:absolute;inset:0;z-index:3;background:var(--ui-shade)}
:host([data-side=none]) #side{display:none}:host([data-side=strip]) #side{grid-area:1/1;width:64px;scrollbar-width:none}
.over #panel{grid-area:auto;position:absolute;z-index:2;inset-block:0;inset-inline-end:0;max-width:100%}.over ::slotted([slot=panel]){box-shadow:var(--ui-shadow)}
.narrow #side{grid-area:auto;position:absolute;z-index:4;inset-block:0;inset-inline-start:0;width:min(var(--ui-side,264px) + 20px,86%);box-shadow:var(--ui-shadow)}.narrow.drawer #shade{display:block}.narrow #panel{inset-inline:0}.narrow ::slotted([slot=panel]){--ui-panel:100%}`);
    this.#slots = { side: h("slot", { name: "side" }), panel: h("slot", { name: "panel" }) };
    this.#side = h("div", { id: "side", class: "ui-side", part: "side" }, this.#slots.side);
    this.#main = h("div", { id: "main" }, h("slot"));
    this.#panel = h("div", { id: "panel" }, this.#slots.panel);
    root.append(h("div", { id: "all" }, this.#side, this.#main, this.#panel, h("div", { id: "shade", onclick: () => this.#shut() })));
    this.addEventListener("click", (e) => {
      const button = e.composedPath().find((el) => el.matches?.("[data-ui-fold]"));
      if (button) { this.#opener = button; this.toggle(); } else if (this.#drawer && e.composedPath().some((el) => el.matches?.("a[href], button.ui-item"))) this.#shut();
    });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape" && this.#drawer && !e.defaultPrevented) { e.preventDefault(); this.#shut(); } });
    this.#slots.side.addEventListener("slotchange", () => this.#draw());
  }
  connectedCallback() {
    catchUp(this, "folded", "fold", "remember");
    if (this.remember) try { const was = localStorage.getItem(`ui-shell:${this.remember}`); if (was !== null) this.folded = was === "1"; } catch { /* then it starts as written */ }
    this.#size ??= new ResizeObserver(([{ contentRect: { width } }]) => this.#fit(width));
    this.#size.observe(this);
    this.#fit(this.clientWidth);
  }
  disconnectedCallback() { this.#size.disconnect(); }
  attributeChangedCallback() { if (this.isConnected) this.#draw(); }
  /** Whether there is only room for one part at a time. */
  get narrow() { return this.#narrow; }
  /** Folds the side away or brings it back. On a narrow screen it comes over the main part. */
  toggle() {
    if (this.#narrow) { if (this.#drawer) this.#shut(); else this.#pull(); return; }
    this.folded = !this.folded;
    if (this.remember) try { localStorage.setItem(`ui-shell:${this.remember}`, this.folded ? "1" : "0"); } catch { /* then it is as written next time */ }
    say(this, "ui-fold", { folded: this.folded });
  }
  #fit(width) {
    if (!width) return;
    const narrow = width < 720, all = this.#side.parentNode;
    all.classList.toggle("narrow", narrow);
    all.classList.toggle("over", width < 1040);
    if (narrow !== this.#narrow) { this.#narrow = narrow; if (!narrow) this.#open(false); }
    this.#draw();
  }
  #open(on) { this.#drawer = on; this.#side.parentNode.classList.toggle("drawer", on); this.#main.inert = this.#panel.inert = on; this.#draw(); }
  #pull() { this.#open(true); (this.querySelector("[slot=side] [aria-current]:not([aria-current=false])") ?? this.querySelector("[slot=side] :is(a, button, input)"))?.focus(); }
  #shut() { if (!this.#drawer) return; const back = this.querySelector("[slot=side]")?.matches(":focus-within"); this.#open(false); if (back) (this.#opener?.isConnected && this.#opener.checkVisibility() ? this.#opener : this.querySelector("[data-ui-fold]"))?.focus(); }
  #draw() {
    const there = this.#slots.side.assignedElements().length > 0;
    const shows = !there ? "none" : this.#narrow ? (this.#drawer ? "open" : "none") : !this.folded ? "open" : this.fold === "strip" ? "strip" : "none";
    const lost = shows === "none" && this.querySelector("[slot=side]")?.matches(":focus-within");
    if (this.getAttribute("data-side") !== shows) this.setAttribute("data-side", shows);
    for (const b of this.querySelectorAll("[data-ui-fold]")) b.setAttribute("aria-expanded", String(shows === "open"));
    if (lost) [...this.querySelectorAll("[data-ui-fold]")].find((b) => !b.closest("[slot=side]"))?.focus();
  }
}
reflect(Shell, { folded: flag("folded"), fold: words("fold", "away"), remember: words("remember") });
define("ui-shell", Shell);
