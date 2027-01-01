// What opens from a button: which button that is, what the button says about it, and staying beside it. And finding a row by its letters.
import { idOf, isRtl } from "./base.js";

/** A button can come after what it opens, get its name later, or be drawn again. One watch for a page or a shadow root tells all that wait in it. */
const watches = new Map();
function watchNames(root, look) {
  let watch = watches.get(root);
  if (!watch) {
    const looks = new Set(), eye = new MutationObserver(() => { for (const l of looks) l(); });
    eye.observe(root, { childList: true, subtree: true, attributeFilter: ["id"] });
    watches.set(root, watch = { looks, eye });
  }
  watch.looks.add(look);
  return () => { watch.looks.delete(look); if (!watch.looks.size) { watch.eye.disconnect(); watches.delete(root); } };
}

/** Puts something that floats under what it belongs to, or over it where there is no room, and never outside the window. */
export function putBy(el, at, end = false) {
  const gap = 5, edge = 8;
  el.style.maxHeight = "";
  const { width, height } = el.getBoundingClientRect(), below = innerHeight - at.bottom - gap - edge, above = at.top - gap - edge;
  const under = height <= below || below >= above, most = Math.max(under ? below : above, 80), tall = Math.min(height, most);
  const left = end !== isRtl(el) ? at.right - width : at.left;
  if (height > most) el.style.maxHeight = `${most}px`;
  el.style.top = `${under ? at.bottom + gap : at.top - gap - tall}px`;
  el.style.left = `${Math.max(edge, Math.min(left, document.documentElement.clientWidth - width - edge))}px`;
}
/** Calls `moved` whenever something on the page is somewhere else: after a scroll, in a window of another size, or because something grew or folded. Returns what ends it. */
export function follow(of, moved) {
  let frame = 0, was = "";
  const look = () => {
    const el = of();
    if (el?.isConnected) {
      const { x, y, width, height } = el.getBoundingClientRect(), now = `${[x, y, width, height, innerWidth, innerHeight]}`;
      if (was && now !== was) moved();
      was = now;
    }
    frame = requestAnimationFrame(look);
  };
  look();
  return () => cancelAnimationFrame(frame);
}

/** Ties a popover to the button that its `for` names. `kind` is what the button says it opens, and `keys` listens to the button's keys. */
export class Tie {
  #el; #kind; #keys; #button = null; #named = false; #unwatch; #end;
  constructor(el, kind, keys) { this.#el = el; this.#kind = kind; this.#keys = keys; }
  connect() { this.#unwatch?.(); this.#unwatch = watchNames(this.#el.getRootNode(), () => this.find()); queueMicrotask(() => this.find()); }
  disconnect() { this.#unwatch?.(); this.#unwatch = null; this.stay(); this.#leave(); }
  /** `for` names another one now. */
  renamed() { this.#named = true; if (this.#el.isConnected) this.find(); }
  get button() { if (!this.#button?.isConnected) this.find(); return this.#button; }
  set button(button) {
    this.#named = false;
    if (button === this.#button) return;
    this.#leave();
    this.#button = button;
    if (!button) return;
    button.popoverTargetElement = this.#el; // the browser opens and closes it, so a click on the button of something open closes it
    button.setAttribute("aria-haspopup", this.#kind);
    this.says(this.#el.matches(":popover-open"));
    if (!this.#el.hasAttribute("aria-label")) this.#el.setAttribute("aria-labelledby", idOf(button));
    if (this.#keys) button.addEventListener("keydown", this.#keys);
  }
  #leave() { if (!this.#button) return; if (this.#keys) this.#button.removeEventListener("keydown", this.#keys); this.#button.popoverTargetElement = null; this.#button = null; }
  find() {
    const name = this.#el.getAttribute("for"), button = this.#el.isConnected && name && this.#el.getRootNode().getElementById?.(name);
    // One that the page gave it stays, as long as it is there.
    if (button && (this.#named || !this.#button?.isConnected)) { this.button = button; this.#named = true; }
  }
  /** The button says whether it is open. */
  says(open) { this.#button?.setAttribute("aria-expanded", String(open)); }
  place() {
    const at = this.button?.getBoundingClientRect();
    if (at) putBy(this.#el, at, this.#el.getAttribute("align") === "end");
    this.#el.setAttribute("data-placed", "");
  }
  /** While it is open it keeps to its button. */
  follow() { this.stay(); this.#end = follow(() => this.#button, () => this.place()); }
  stay() { this.#end?.(); }
}

/** Letters typed one after the other find the next thing that starts with them. */
export class Letters {
  #typed = ""; #timer = 0;
  get typing() { return this.#typed !== ""; }
  forget() { this.#typed = ""; }
  /** The one to go to for this key, if it is a letter. A space counts once something was typed. */
  find(e, items, now) {
    if (e.key.length !== 1 || (e.key === " " && !this.#typed)) return;
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.forget(), 600);
    this.#typed += e.key.toLocaleLowerCase();
    if (e.key === " ") e.preventDefault();
    const from = this.#typed.length > 1 ? items.indexOf(now) : items.indexOf(now) + 1;
    return [...items.slice(from), ...items.slice(0, from)].find((el) => el.textContent.trim().toLocaleLowerCase().startsWith(this.#typed));
  }
}
