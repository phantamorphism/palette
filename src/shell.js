// The frame of an app: a side that folds away, the main part as a sheet on the ground, and room for a panel. On a narrow screen the side and the panel lie over the main part.
// With fold="peek" the folded side comes out over the main part while somebody is at the edge, and goes again after them.
import { Base, catchUp, define, flag, focused, h, isRtl, reflect, say, styled, words } from "./base.js";

const COME = 120, GO = 300; // so that a mouse on its way to somewhere else doesn't bring it out, and a small slip doesn't lose it
class Shell extends Base {
  static observedAttributes = ["folded", "fold"];
  #side; #main; #panel; #edge; #narrow = false; #drawer = false; #out = false; #size; #opener = null; #slots; #soon = 0; #over = false; #by = ""; #from = null;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `*{box-sizing:border-box}:host{display:block;height:100%;min-height:0;color:var(--ui-text)}:host([hidden]){display:none}
#all{position:relative;display:grid;grid-template:minmax(0,1fr)/auto minmax(0,1fr) auto;height:100%;overflow:hidden;background:var(--ui-surface)}
#side{--w:var(--ui-side,248px);grid-area:1/1;width:var(--w);min-height:0;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--ui-line) transparent}#main,#panel{min-width:0;min-height:0}#panel{grid-area:1/3;pointer-events:none}::slotted([slot=panel]){pointer-events:auto}::slotted(*){box-sizing:border-box}::slotted([slot=side]){min-height:100%}
#main{grid-area:1/2;z-index:1;display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);margin:var(--ui-space-2);margin-inline-start:0;overflow:hidden;border-radius:var(--ui-round-card);background:var(--ui-page);box-shadow:var(--ui-shadow-sheet)}
#shade{display:none;position:absolute;inset:0;z-index:3;background:var(--ui-shade)}@keyframes in{from{opacity:0}}@keyframes side{from{translate:calc(-100%*var(--way,1)) 0}}
:host([data-side=none]) #side{visibility:hidden}:host(:is([data-side=none],[data-side=peek])) #side{margin-inline-start:calc(-1*var(--w))}:host(:is([data-side=none],[data-side=peek])) #main{margin-inline-start:var(--ui-space-2)}#all.bare #side{display:none}:host([data-side=strip]) #side{--w:56px;scrollbar-width:none}
.moves #side{transition:margin var(--ui-time-move) var(--ui-ease),width var(--ui-time-move) var(--ui-ease)}.moves #main{transition:margin var(--ui-time-move) var(--ui-ease)}
:host([flush]) #main{margin:0;border-radius:0}
#edge{display:none;position:absolute;z-index:3;inset-block:0;inset-inline-start:0;width:10px;margin:0;padding:0;border:0;background:none;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}#edge::before{content:"";position:absolute;inset:calc(50% - 18px) auto auto 2px;width:4px;height:36px;border-radius:4px;background:var(--ui-mark);transition:opacity var(--ui-time),background-color var(--ui-time)}#edge:dir(rtl)::before{inset-inline:auto 2px}#edge:hover::before{background:var(--ui-soft)}#edge:focus-visible{outline:0}#edge:focus-visible::before{outline:2px solid var(--ui-focus);outline-offset:1px}
.peek #side{z-index:0}.peeks #edge{display:block}.peeks.out #edge::before{opacity:0}.peeks #side{z-index:4;margin-block:var(--ui-space-2);border-radius:var(--ui-round-card);background:var(--ui-surface);overscroll-behavior:contain}.peeks.out #side{visibility:visible;translate:calc((100% + var(--ui-space-2))*var(--way,1)) 0;box-shadow:var(--ui-shadow)}
.out.touch #shade{display:block;background:none}.peek.moves #side{transition:margin var(--ui-time-move) var(--ui-ease),translate var(--ui-time-move) var(--ui-ease),z-index var(--ui-time-move) var(--ui-ease)}.peeks.moves:not(.out) #side{transition:margin var(--ui-time-move) var(--ui-ease),translate var(--ui-time-move) var(--ui-ease),visibility var(--ui-time-move)}
@media(pointer:coarse){#edge{inset-block:calc(50% - 60px) auto;width:24px;height:120px}}@media(forced-colors:active){#edge::before{background:ButtonText}.peeks.out #side{border:1px solid}}
.over #panel{grid-area:auto;position:absolute;z-index:2;inset-block:0;inset-inline-end:0;max-width:100%}.over ::slotted([slot=panel]){box-shadow:var(--ui-shadow)}
.narrow #main{margin:0!important;border-radius:0;box-shadow:none}.narrow #side{grid-area:auto;position:absolute;z-index:4;inset-block:0;inset-inline-start:0;width:var(--ui-side-over,min(var(--ui-side,248px) + 40px,86%));max-width:100%;margin:0!important;transition:none;background:var(--ui-surface);box-shadow:var(--ui-shadow)}:host(:dir(rtl)){--way:-1}.narrow.drawer #side{animation:side var(--ui-time-move) var(--ui-ease)}.narrow.drawer #shade{display:block;animation:in var(--ui-time)}.narrow #panel{inset-inline:0}.narrow ::slotted([slot=panel]){--ui-panel:100%;--from:0 24px}`);
    this.#slots = { side: h("slot", { name: "side" }), panel: h("slot", { name: "panel" }) };
    this.#side = h("div", { id: "side", part: "side" }, this.#slots.side);
    this.#main = h("div", { id: "main" }, h("slot"));
    this.#panel = h("div", { id: "panel" }, this.#slots.panel);
    this.#edge = h("button", { id: "edge", type: "button", part: "edge", "aria-controls": "side", onclick: (e) => { this.#peek(); if (!e.detail) this.#enter(); } });
    root.append(h("div", { id: "all" }, this.#edge, this.#side, this.#main, this.#panel, h("div", { id: "shade", onclick: () => { if (this.#drawer) this.#shut(); else this.#tuck(); } })));
    this.addEventListener("click", (e) => {
      const way = e.composedPath(), button = way.find((el) => el.matches?.("[data-ui-fold]"));
      if (way.find((el) => el.localName === "ui-shell") !== this) return; // one in this one, which has seen to it
      if (button) { if (!this.#drawer) this.#opener = button; this.toggle(); return; }
      if (!this.#drawer && !this.#out) return;
      // Whoever chose something is done with it. A mouse that is still there isn't.
      if (!way.some((el) => el.matches?.("a[href], button.ui-item"))) return;
      if (this.#drawer) this.#shut(); else if (this.#by !== "mouse" && way.includes(this.#side)) this.#tuck();
    });
    this.addEventListener("keydown", (e) => { if (e.key === "Escape" && (this.#drawer || this.#out) && !e.defaultPrevented) { e.preventDefault(); if (this.#drawer) this.#shut(); else this.#tuck(); } });
    this.addEventListener("keydown", () => { this.#by = "keys"; }, true);
    this.addEventListener("pointerdown", (e) => { this.#by = e.pointerType; if (this.#out && !this.#at(e)) this.#tuck(); }, true); // the shade does it for a finger, which could be on a frame
    for (const part of [this.#edge, this.#side]) {
      part.addEventListener("pointerenter", (e) => { if (e.pointerType === "touch" || e.buttons) return; this.#over = true; clearTimeout(this.#soon); if (part === this.#edge && !this.#out) this.#soon = setTimeout(() => this.#peek(), COME); });
      part.addEventListener("pointerleave", (e) => { if (e.pointerType === "touch") return; this.#over = false; this.#later(); });
    }
    this.#side.addEventListener("focusout", () => { if (this.#out) this.#later(0); });
    // A finger presses the edge, or draws the side in from there.
    this.#edge.addEventListener("pointerdown", (e) => { this.#from = e.pointerType === "touch" ? e.clientX : null; });
    this.#edge.addEventListener("pointermove", (e) => { if (this.#from !== null && (e.clientX - this.#from) * (isRtl(this) ? -1 : 1) > 16) { this.#from = null; this.#peek(); } });
    this.#slots.side.addEventListener("slotchange", () => this.#draw());
    // What scrolls in the main part is yours. Once it has moved, a bar over it gets its line. What scrolls in a frame isn't heard here: then the page sets scrolled.
    this.#main.addEventListener("scroll", (e) => this.toggleAttribute("data-scrolled", e.target.scrollTop > 2), { capture: true, passive: true });
  }
  connectedCallback() {
    catchUp(this, "folded", "fold", "flush", "remember", "scrolled");
    if (this.remember) try { const was = localStorage.getItem(`ui-shell:${this.remember}`); if (was !== null) this.folded = was === "1"; } catch { /* then it starts as written */ }
    this.#size ??= new ResizeObserver(([{ contentRect: { width } }]) => this.#fit(width));
    this.#size.observe(this);
    this.#fit(this.clientWidth);
    // It starts where it is, and moves from then on.
    requestAnimationFrame(() => requestAnimationFrame(() => this.#side.parentNode.classList.add("moves")));
  }
  disconnectedCallback() { this.#size.disconnect(); clearTimeout(this.#soon); this.#over = this.#out = false; }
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
    if (narrow !== this.#narrow) { this.#narrow = narrow; if (!narrow) this.#open(false); this.#out = false; }
    this.#draw();
  }
  #open(on) { this.#drawer = on; this.#side.parentNode.classList.toggle("drawer", on); this.#main.inert = this.#panel.inert = on; this.#draw(); }
  #pull() { this.#open(true); this.#enter(); }
  #shut() { if (!this.#drawer) return; const back = this.querySelector("[slot=side]")?.matches(":focus-within"); this.#open(false); if (back) (this.#opener?.isConnected && this.#opener.checkVisibility() ? this.#opener : this.querySelector("[data-ui-fold]"))?.focus(); }
  /** The folded side comes out over the main part, and goes back in. */
  #peek() { clearTimeout(this.#soon); if (this.#out || !this.#side.parentNode.classList.contains("peeks")) return; this.#out = true; this.#draw(); }
  #tuck() {
    clearTimeout(this.#soon);
    if (!this.#out) return;
    const back = this.#holds();
    this.#out = false;
    if (back) this.#edge.focus({ preventScroll: true });
    this.#draw();
  }
  #enter() { (this.querySelector("[slot=side] [aria-current]:not([aria-current=false])") ?? this.querySelector("[slot=side] :is(a, button, input)"))?.focus(); }
  #at(e) { const way = e.composedPath(); return [this.#side, this.#edge, this.#side.parentNode.lastChild].some((el) => way.includes(el)); }
  /** Whether the keyboard is in the side. */
  #holds() { const side = this.querySelector("[slot=side]"); return !!side?.contains(this.getRootNode().activeElement); }
  /** Goes in, once nobody is there: no mouse, no keyboard, and no menu that was opened from it. */
  #later(wait = GO) {
    clearTimeout(this.#soon);
    this.#soon = setTimeout(() => {
      if (!this.#out || this.#over || (this.#by === "touch" && wait)) return;
      if (this.querySelector("[slot=side] :popover-open") || document.querySelector("dialog:modal")) this.#later(); else if (!this.#holds() || !focused().matches(":focus-visible")) this.#tuck();
    }, wait);
  }
  #draw() {
    const there = this.#slots.side.assignedElements().length > 0;
    const peeks = there && !this.#narrow && this.folded && this.fold === "peek", all = this.#side.parentNode;
    if (!peeks) this.#out = false;
    const shows = !there ? "none" : this.#narrow ? (this.#drawer ? "open" : "none") : !this.folded ? "open" : this.fold === "strip" ? "strip" : this.#out ? "peek" : "none";
    const lost = shows === "none" && this.querySelector("[slot=side]")?.matches(":focus-within");
    for (const [name, on] of Object.entries({ bare: !there, peek: this.fold === "peek" && !this.#narrow, peeks, out: this.#out, touch: this.#by === "touch" })) all.classList.toggle(name, on);
    this.#edge.setAttribute("aria-expanded", String(this.#out));
    this.#edge.setAttribute("aria-label", this.querySelector("[slot=side]")?.getAttribute("aria-label") ?? "Side");
    if (this.getAttribute("data-side") !== shows) this.setAttribute("data-side", shows);
    const folds = [...this.querySelectorAll("[data-ui-fold]")].filter((b) => b.closest("ui-shell") === this);
    for (const b of folds) b.setAttribute("aria-expanded", String(shows === "open"));
    if (lost) folds.find((b) => !b.closest("[slot=side]"))?.focus();
  }
}
reflect(Shell, { folded: flag("folded"), fold: words("fold", "away"), flush: flag("flush"), remember: words("remember"), scrolled: flag("data-scrolled") });
define("ui-shell", Shell);
