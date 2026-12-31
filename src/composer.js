// Where somebody writes a message. You bring the <textarea>. Enter sends, Shift and Enter makes a new line, and it grows with what is in it.
import { Base, catchUp, define, flag, h, reflect, say, styled, useStyles } from "./base.js";
import { icon } from "./icon.js";

class Composer extends Base {
  static observedAttributes = ["busy", "disabled", "send-label", "stop-label"];
  #frame; #send; #stop;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    useStyles(root);
    styled(root, `*{box-sizing:border-box}:host{display:block;min-width:0}:host([hidden]){display:none}#frame{border:var(--ui-line-width) solid var(--ui-edge);border-radius:var(--ui-round-card);background:var(--ui-field)}#frame.on{outline:2px solid var(--ui-focus);outline-offset:-1px}
::slotted([slot=about]){margin:8px 8px 0}#row{display:flex;align-items:center;gap:4px;padding:5px}#row i{flex:1}#row .ui-main{border-radius:calc(var(--ui-round-card) - 4px)}#row .ui-main[aria-disabled=true]{opacity:1;background:color-mix(in srgb,var(--ui-text) 9%,transparent);border-color:transparent;color:var(--ui-soft)}:host([disabled]) #frame{opacity:.55}`);
    this.#send = h("button", { type: "button", class: "ui-button ui-main ui-only", onclick: () => this.send() }, icon("send"));
    this.#stop = h("button", { type: "button", class: "ui-button ui-main ui-only", hidden: true, onclick: () => { say(this, "ui-stop"); this.input?.focus(); } }, icon("stop"));
    this.#frame = h("div", { id: "frame" }, h("slot", { name: "about" }), h("slot", { onslotchange: () => this.#look() }), h("div", { id: "row" }, h("slot", { name: "tools" }), h("i"), this.#send, this.#stop));
    root.append(this.#frame);
    this.addEventListener("input", () => this.#look());
    this.addEventListener("focusin", (e) => this.#frame.classList.toggle("on", e.target === this.input));
    this.addEventListener("focusout", () => this.#frame.classList.remove("on"));
    this.addEventListener("keydown", (e) => {
      // While letters are being put together, as in Japanese, Enter takes the word. Safari says so only with 229.
      if (e.key !== "Enter" || e.target !== this.input || e.defaultPrevented || e.shiftKey || e.isComposing || e.keyCode === 229) return;
      // A phone's keyboard has no Shift and Enter, so there Enter is a new line and the button sends.
      if (globalThis.matchMedia?.("(pointer: coarse)").matches && !e.metaKey && !e.ctrlKey) return;
      e.preventDefault();
      this.send();
    });
    // A press beside the text, but in the frame, is meant for the text.
    this.#frame.addEventListener("pointerdown", (e) => { if (e.target === this.#frame || e.target.id === "row" || e.target.localName === "i") { e.preventDefault(); this.input?.focus(); } });
  }
  connectedCallback() { catchUp(this, "busy", "disabled", "value"); this.attributeChangedCallback(); }
  attributeChangedCallback() {
    this.#send.setAttribute("aria-label", this.getAttribute("send-label") ?? "Send");
    this.#stop.setAttribute("aria-label", this.getAttribute("stop-label") ?? "Stop");
    const had = this.shadowRoot.activeElement;
    this.#send.hidden = this.busy; this.#stop.hidden = !this.busy;
    if (had?.hidden) this.input?.focus();
    this.#look();
  }
  /** Your textarea. */
  get input() { return this.querySelector("textarea"); }
  get value() { return this.input?.value ?? ""; }
  set value(text) { if (this.input) { this.input.value = text; this.#look(); } }
  /** Sends what is there, as Enter does. The text goes away, unless ui-send is told preventDefault(). Nothing goes while busy. */
  send() {
    const text = this.value.trim();
    if (!text || this.busy || this.disabled) return;
    if (say(this, "ui-send", { text }, { cancelable: true })) this.value = "";
    this.input.focus();
  }
  #look() {
    const { input } = this;
    if (!input) return;
    if (input.disabled !== this.disabled) input.disabled = this.disabled;
    if (!input.hasAttribute("rows")) input.rows = 1;
    // Not disabled, since then the keyboard would fall out of it when the text goes.
    this.#send.setAttribute("aria-disabled", String(!input.value.trim() || this.disabled));
    if (!globalThis.CSS?.supports("field-sizing", "content")) { input.style.height = "auto"; input.style.height = `${input.scrollHeight}px`; }
  }
}
reflect(Composer, { busy: flag("busy"), disabled: flag("disabled") });
define("ui-composer", Composer);
