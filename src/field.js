// A field with its label, its hint and what is wrong with it, tied together for whoever can't see that they are close.
import { Base, catchUp, define, h, idOf } from "./base.js";

class Field extends Base {
  #wrong; #watch; #said = "";
  connectedCallback() {
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true });
    this.addEventListener("invalid", this, true);
    this.addEventListener("input", this);
    this.#tie();
    catchUp(this, "error");
  }
  disconnectedCallback() { this.#watch.disconnect(); this.removeEventListener("invalid", this, true); this.removeEventListener("input", this); }
  /** The input, select or textarea in it. */
  get control() { return this.querySelector("input, select, textarea"); }
  /** What is wrong, shown under the field and read out. Empty: nothing. Typing clears it. */
  get error() { return this.#said; }
  set error(text) {
    this.#said = text ? String(text) : "";
    this.#wrong ??= h("p", { "data-ui-error": "", role: "alert" });
    this.#wrong.textContent = this.#said;
    if (this.#said && !this.#wrong.isConnected) this.append(this.#wrong); else if (!this.#said) this.#wrong.remove();
    this.#tie();
  }
  #tie() {
    const { control } = this, label = this.querySelector(":scope > label"), hint = this.querySelector(":scope > small");
    if (!control) return;
    if (label && !label.contains(control) && label.htmlFor !== control.id) label.htmlFor = idOf(control); else if (label && !label.htmlFor) label.htmlFor = idOf(control);
    const by = [this.#said && this.#wrong, hint].filter(Boolean).map(idOf).join(" ");
    if (by) control.setAttribute("aria-describedby", by); else if (hint || this.#wrong) control.removeAttribute("aria-describedby");
    if (this.#said) control.setAttribute("aria-invalid", "true"); else if (this.#wrong) control.removeAttribute("aria-invalid");
  }
  handleEvent(e) {
    if (e.type === "input") { if (this.#said) this.error = ""; return; }
    // What the browser finds wrong is said here, and not in a bubble that goes away.
    e.preventDefault();
    this.error = e.target.validationMessage;
    if (e.target.form?.querySelector(":is(input, select, textarea):invalid") === e.target) e.target.focus();
  }
}
define("ui-field", Field);
