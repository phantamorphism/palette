// The frame of an app: a side that folds away, the main part as a sheet on the ground, and room for a panel. On a narrow screen the side and the panel lie over the main part.
import { Base, catchUp, define, flag, h, reflect, say, styled, words } from "./base.js";

class Shell extends Base {
  static observedAttributes = ["folded", "fold"];
  #side; #main; #panel; #narrow = false; #drawer = false; #size; #opener = null; #slots;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `*{box-sizing:border-box}:host{display:block;height:100%;min-height:0;color:var(--ui-text)}:host([hidden]){display:none}
#all{position:relative;display:grid;grid-template:minmax(0,1fr)/auto minmax(0,1fr) auto;height:100%;overflow:hidden;background:var(--ui-surface)}
#side{--w:var(--ui-side,248px);grid-area:1/1;width:var(--w);min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--ui-line) transparent}#main,#panel{min-width:0;min-height:0}#panel{grid-area:1/3;pointer-events:none}::slotted([slot=panel]){pointer-events:auto}::slotted(*){box-sizing:border-box}::slotted([slot=side]){min-height:100%}
#main{grid-area:1/2;z-index:1;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);margin:var(--ui-space-2);margin-inline-start:0;overflow:hidden;border-radius:var(--ui-round-card);background:var(--ui-page);box-shadow:var(--ui-shadow-sheet)}
#shade{display:none;position:absolute;inset:0;z-index:3;background:var(--ui-shade)}@keyframes in{from{opacity:0}}@keyframes side{from{translate:calc(-100%*var(--way,1)) 0}}
:host([data-side=none]) #side{visibility:hidden;margin-inline-start:calc(-1*var(--w))}:host([data-side=none]) #main{margin-inline-start:var(--ui-space-2)}#all.bare #side{display:none}:host([data-side=strip]) #side{--w:56px;scrollbar-width:none}
.moves #side{transition:margin var(--ui-time-move) var(--ui-ease),width var(--ui-time-move) var(--ui-ease)}.moves #main{transition:margin var(--ui-time-move) var(--ui-ease)}
.over #panel{grid-area:auto;position:absolute;z-index:2;inset-block:0;inset-inline-end:0;max-width:100%}.over ::slotted([slot=panel]){box-shadow:var(--ui-shadow)}
.narrow #main{margin:0!important;border-radius:0;box-shadow:none}.narrow #side{grid-area:auto;position:absolute;z-index:4;inset-block:0;inset-inline-start:0;width:min(var(--ui-side,248px) + 40px,86%);margin:0!important;transition:none;background:var(--ui-surface);box-shadow:var(--ui-shadow)}:host(:dir(rtl)){--way:-1}.narrow.drawer #side{animation:side var(--ui-time-move) var(--ui-ease)}.narrow.drawer #shade{display:block;animation:in var(--ui-time)}.narrow #panel{inset-inline:0}.narrow ::slotted([slot=panel]){--ui-panel:100%;--from:0 24px}`);
    this.#slots = { side: h("slot", { name: "side" }), panel: h("slot", { name: "panel" }) };
    this.#side = h("div", { id: "side", part: "side" }, this.#slots.side);
    this.#main = h("div", { id: "main" }, h("slot"));
    this.#panel = h("div", { id: "panel" }, this.#slots.panel);
    root.append(h("div", { id: "all" }, this.#side, this.#main, this.#panel, h("div", { id: "shade", onclick: () => this.#shut() })));
    this.addEventListener("click", (e) => {
      const button = e.composedPath().find((el) => el.matches?.("[data-ui-fold]"));
      if (button) { this.#opener = button; this.toggle(); } else if (this.#drawer && e.composedPath().some((el) => el.matches?.("a[href], button.ui-item"))) this.#shut();
    });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape" && this.#drawer && !e.defaultPrevented) { e.preventDefault(); this.#shut(); } });
    this.#slots.side.addEventListener("slotchange", () => this.#draw());
    // What scrolls in the main part is yours. Once it has moved, a bar over it gets its line.
    this.#main.addEventListener("scroll", (e) => this.toggleAttribute("data-scrolled", e.target.scrollTop > 2), { capture: true, passive: true });
  }
  connectedCallback() {
    catchUp(this, "folded", "fold", "remember");
    if (this.remember) try { const was = localStorage.getItem(`ui-shell:${this.remember}`); if (was !== null) this.folded = was === "1"; } catch { /* then it starts as written */ }
    this.#size ??= new ResizeObserver(([{ contentRect: { width } }]) => this.#fit(width));
    this.#size.observe(this);
    this.#fit(this.clientWidth);
    // It starts where it is, and moves from then on.
    requestAnimationFrame(() => requestAnimationFrame(() => this.#side.parentNode.classList.add("moves")));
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
    this.#side.parentNode.classList.toggle("bare", !there);
    if (this.getAttribute("data-side") !== shows) this.setAttribute("data-side", shows);
    for (const b of this.querySelectorAll("[data-ui-fold]")) b.setAttribute("aria-expanded", String(shows === "open"));
    if (lost) [...this.querySelectorAll("[data-ui-fold]")].find((b) => !b.closest("[slot=side]"))?.focus();
  }
}
reflect(Shell, { folded: flag("folded"), fold: words("fold", "away"), remember: words("remember") });
define("ui-shell", Shell);
