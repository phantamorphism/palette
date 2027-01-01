// A part of the page with a title that opens and closes: beside the page in a shell, or floating over its corner.
import { Base, catchUp, define, flag, focused, h, reflect, say, styled, useStyles, words } from "./base.js";
import { icon } from "./icon.js";

class Panel extends Base {
  static observedAttributes = ["open", "heading", "close-label"];
  #title; #close; #body; #before = null;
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
#foot{flex:none}::slotted([slot=footer]){margin:0 12px 12px}`);
    this.#title = h("h2");
    this.#close = h("button", { type: "button", class: "ui-button ui-plain ui-only", onclick: () => this.close() }, icon("close"));
    this.#body = h("div", { id: "body" }, h("slot"));
    root.append(h("div", { id: "head" }, this.#title, h("slot", { name: "actions" }), this.#close), this.#body, h("div", { id: "foot" }, h("slot", { name: "footer" })));
    this.addEventListener("keydown", (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return;
      e.preventDefault();
      this.close();
    });
  }
  connectedCallback() {
    catchUp(this, "heading", "open", "float", "flush");
    if (!this.hasAttribute("role")) this.setAttribute("role", "region");
    this.attributeChangedCallback("heading");
  }
  attributeChangedCallback(name, was, now) {
    if (name === "open") { if (!this.isConnected || (was === null) === (now === null)) return; say(this, now === null ? "ui-close" : "ui-open"); return; }
    if (!this.isConnected) return;
    this.#title.textContent = this.heading;
    this.#close.setAttribute("aria-label", this.getAttribute("close-label") ?? "Close");
    this.setAttribute("aria-label", this.heading);
  }
  /** Opens it and puts the keyboard in it: on what has autofocus, or else on its first field, or on Close. */
  show() {
    if (!this.open) { this.#before = focused(); this.open = true; }
    (this.querySelector("[autofocus]") ?? this.querySelector("textarea, input:not([type=hidden]), select") ?? this.#close).focus();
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
reflect(Panel, { heading: words("heading"), open: flag("open"), float: flag("float"), flush: flag("flush") });
define("ui-panel", Panel);
