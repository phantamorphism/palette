// A place where things are added at the end: a conversation, or what a program prints. It follows the end until somebody scrolls up to read.
import { Base, catchUp, define, h, reflect, say, styled, useStyles, words } from "./base.js";
import { icon } from "./icon.js";

class Log extends Base {
  static observedAttributes = ["label", "end-label"];
  #box; #jump; #sizes; #follows = true; #was = 0;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{position:relative;display:flex;flex-direction:column;min-height:0}:host([hidden]){display:none}
#box{flex:1;min-height:0;overflow:auto;overflow-anchor:none;overscroll-behavior:contain;border-radius:inherit}#box:focus-visible{outline-offset:-2px}#in{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--ui-gap,var(--ui-space-4));padding:var(--ui-space-3) var(--ui-space-4)}
#jump{position:absolute;bottom:10px;left:50%;translate:-50% 0;border-radius:50%;border-color:transparent;background:var(--ui-field);box-shadow:var(--ui-shadow)}`);
    this.#box = h("div", { id: "box", tabindex: "0", role: "log", onscroll: () => this.#look() }, h("div", { id: "in" }, h("slot")));
    this.#jump = h("button", { id: "jump", type: "button", class: "ui-button ui-only", hidden: true, onclick: () => { this.toEnd(); this.#box.focus({ preventScroll: true }); } }, icon("end"));
    root.append(this.#box, this.#jump);
  }
  connectedCallback() {
    catchUp(this, "label");
    this.#sizes ??= new ResizeObserver(() => { if (this.#follows) this.toEnd(); else this.#look(); });
    this.#sizes.observe(this.#box);
    this.#sizes.observe(this.#box.firstChild);
    this.attributeChangedCallback();
  }
  disconnectedCallback() { this.#sizes.disconnect(); }
  attributeChangedCallback() { this.#box.setAttribute("aria-label", this.label); this.#jump.setAttribute("aria-label", this.getAttribute("end-label") ?? "Go to the end"); }
  /** Whether it goes along with what is added. */
  get follows() { return this.#follows; }
  toEnd() { this.#box.scrollTop = this.#box.scrollHeight; this.#was = this.#box.scrollTop; this.#set(true); }
  #look() {
    const { scrollHeight, scrollTop, clientHeight } = this.#box, up = scrollTop < this.#was - 1;
    this.#was = scrollTop;
    // The news of a scroll can come after more was added, so being away from the end isn't enough: somebody has to have gone up.
    if (scrollHeight - scrollTop - clientHeight < 32) this.#set(true); else if (up) this.#set(false);
  }
  #set(on) { if (on === this.#follows) return; this.#follows = on; this.#jump.hidden = on; say(this, "ui-follow", { follows: on }); }
}
reflect(Log, { label: words("label", "Log") });
define("ui-log", Log);
