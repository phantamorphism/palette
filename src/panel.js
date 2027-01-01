// A part of the page with a title that opens and closes: beside the page in a shell, floating over its corner, or small and on the button that `for` names.
import { Base, catchUp, define, flag, focused, h, reflect, say, styled, useStyles, words } from "./base.js";
import { icon } from "./icon.js";
import { Tie } from "./pop.js";

class Panel extends Base {
  static observedAttributes = ["open", "heading", "close-label", "for"];
  #head; #title; #close; #body; #before = null; #tie = new Tie(this, "dialog"); #told = false; #pressed = false;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:none;flex-direction:column;width:var(--ui-panel,360px);max-width:100%;height:100%;min-height:0;background:var(--ui-surface);color:var(--ui-text);font:var(--ui-size-text)/var(--ui-leading) var(--ui-font)}@keyframes beside{from{opacity:0;translate:var(--from,-24px 0)}}@keyframes rise{from{opacity:0;translate:0 12px}}
:host([open]){display:flex;animation:beside var(--ui-time-move) var(--ui-ease)}:host([hidden]){display:none}
:host([float]){position:fixed;z-index:20;inset:auto 18px 18px auto;width:min(var(--ui-panel,360px) + 20px,calc(100vw - 24px));height:min(620px,calc(100dvh - 36px));background:var(--ui-page);border-radius:calc(var(--ui-round-card) + 2px);box-shadow:var(--ui-shadow);overflow:hidden}:host([float][open]){animation-name:rise}
:host([float]:dir(rtl)){inset:auto auto 18px 18px}@media(max-width:560px){:host([float]){inset:0;width:100vw;max-width:none;height:100dvh;border-radius:0}}
#head{display:flex;align-items:center;gap:4px;flex:none;min-height:calc(var(--ui-size-control) + 24px);padding:12px 10px 4px 16px}#head:dir(rtl){padding:12px 16px 4px 10px}h2{flex:1;min-width:0;margin:0;font-size:var(--ui-size-title);font-weight:var(--ui-weight-strong);line-height:1.4;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#body{flex:1;min-height:0;overflow:auto;padding:0 16px 16px}:host([flush]) #body{display:flex;flex-direction:column;overflow:hidden;padding:0}:host([flush]) ::slotted(:not([slot])){flex:1;min-height:0}
#foot{flex:none}::slotted([slot=footer]){margin:0 12px 12px}
#head.tabs{padding-block-end:10px;padding-inline-start:10px}#head.tabs h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}::slotted([slot=tabs]){flex:1;min-width:0}
:host([popover]){position:fixed;inset:auto;margin:0;padding:0;border:0;width:min(23em,calc(100vw - 16px));max-width:calc(100vw - 16px);height:auto;background:var(--ui-field);border-radius:var(--ui-round-card);box-shadow:var(--ui-shadow);overflow:hidden;animation:none}:host([popover]:not(:popover-open)){display:none}:host([popover]:not([data-placed])){visibility:hidden}:host([popover][data-placed]){animation:ui-come var(--ui-time) var(--ui-ease)}
:host([popover]) #head{min-height:0;padding:8px 8px 4px 16px}:host([popover]) #head:dir(rtl){padding:8px 16px 4px 8px}:host([popover]) #head.tabs{padding-block-end:8px;padding-inline-start:8px}:host([popover]:not([heading])) #head:not(.tabs){display:none}:host([popover]:not([heading])) #head:not(.tabs)+#body{padding-top:14px}`);
    this.#title = h("h2");
    this.#close = h("button", { type: "button", class: "ui-button ui-plain ui-only", onclick: () => this.close() }, icon("close"));
    this.#body = h("div", { id: "body" }, h("slot"));
    this.#head = h("div", { id: "head" }, this.#title, h("slot", { name: "tabs", onslotchange: (e) => this.#head.classList.toggle("tabs", e.target.assignedElements().length > 0) }), h("slot", { name: "actions" }), this.#close);
    root.append(this.#head, this.#body, h("div", { id: "foot" }, h("slot", { name: "footer" })));
    this.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return;
      if (this.popover && e.target.closest?.(":popover-open") !== this) return; // it is for a menu that is open in here
      e.preventDefault();
      this.close();
    });
  }
  connectedCallback() {
    catchUp(this, "heading", "open", "float", "flush", "for", "align");
    if (this.for) this.#small();
    if (!this.hasAttribute("role")) this.setAttribute("role", "region");
    this.attributeChangedCallback("heading");
    if (this.popover) { this.#tie.connect(); this.#pop(); }
  }
  disconnectedCallback() { this.#tie.disconnect(); }
  attributeChangedCallback(name, was, now) {
    if (name === "open") {
      if (!this.isConnected || (was === null) === (now === null)) return;
      if (this.popover && !this.#told) this.#pop();
      say(this, now === null ? "ui-close" : "ui-open");
      return;
    }
    if (name === "for") { if (this.for && this.isConnected) { this.#small(); this.#tie.connect(); } this.#tie.renamed(); return; }
    if (!this.isConnected) return;
    this.#title.textContent = this.heading;
    this.#close.setAttribute("aria-label", this.getAttribute("close-label") ?? "Close");
    if (this.heading || !this.popover) this.setAttribute("aria-label", this.heading);
  }
  /** On a button it is a popover: the browser opens it over everything, and closes it at a press beside it. */
  #small() {
    if (this.popover) return;
    this.popover = "auto";
    if (!this.hasAttribute("role")) this.setAttribute("role", "dialog");
    this.addEventListener("beforetoggle", (e) => {
      if (e.target !== this) return;
      if (e.newState === "open") { this.#before ??= this.button; this.#pressed = !this.open; }
      this.#told = true; this.open = e.newState === "open"; this.#told = false;
    });
    this.addEventListener("toggle", (e) => {
      if (e.target !== this) return;
      const open = e.newState === "open";
      this.#tie.says(open);
      if (!open) { this.#tie.stay(); this.removeAttribute("data-placed"); this.#before = null; return; }
      this.#tie.follow();
      this.#tie.place();
      if (this.#pressed) this.#enter();
    });
    // Whoever goes on with the keyboard doesn't want it to lie over what comes next.
    this.addEventListener("focusout", (e) => { if (this.open && e.relatedTarget && !this.contains(e.relatedTarget) && e.relatedTarget !== this.button) this.close(); });
  }
  /** The popover follows `open`. */
  #pop() { if (this.open === this.matches(":popover-open")) return; if (this.open) { this.showPopover(); this.#tie.place(); } else this.hidePopover(); }
  /** The button it opens from. Set it yourself if that has no id. */
  get button() { return this.#tie.button; }
  set button(el) { if (el) this.#small(); this.#tie.button = el; }
  #enter() {
    const first = (what) => [...this.querySelectorAll(what)].find((el) => el.checkVisibility());
    const on = first("[autofocus]") ?? first("textarea, input:not([type=hidden]), select") ?? first(":scope > [slot=tabs] [aria-selected=true]") ?? (this.#close.checkVisibility() ? this.#close : first("button, a[href], [tabindex]"));
    if (!on) this.tabIndex = -1;
    (on ?? this).focus();
  }
  /** Opens it and puts the keyboard in it: on what has autofocus, or else on its first field, or on Close. */
  show() {
    if (!this.open) { this.#before = focused(); this.open = true; }
    this.#enter();
  }
  /** Closes it. The keyboard goes back to where it was before, if it was in here. */
  close() {
    if (!this.open) return;
    const inside = this.matches(":focus-within"), before = this.#before;
    this.open = false;
    this.#before = null;
    if (inside && before?.isConnected) before.focus();
  }
  toggle() { if (this.open) this.close(); else this.show(); }
}
reflect(Panel, { for: words("for"), align: words("align", "start"), heading: words("heading"), open: flag("open"), float: flag("float"), flush: flag("flush") });
define("ui-panel", Panel);
