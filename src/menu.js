// A menu on a button. You write the buttons or links in it. It opens under the button that `for` names, or over it where there is no room.
import { Base, catchUp, define, idOf, isRtl, reflect, say, step, words } from "./base.js";

/** A button can come after its menu, get its name later, or be drawn again. One watch for a page or a shadow root tells all the menus in it. */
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

class Menu extends Base {
  static observedAttributes = ["for"];
  #button = null; #named = false; #unwatch; #inside = false; #first = null; #watch; #typed = ""; #timer = 0; #frame = 0;
  connectedCallback() {
    catchUp(this, "for", "align");
    if (!this.hasAttribute("popover")) this.setAttribute("popover", "auto");
    if (!this.hasAttribute("role")) this.setAttribute("role", "menu");
    this.#watch ??= new MutationObserver(() => this.#tie());
    this.#watch.observe(this, { childList: true, subtree: true });
    for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.addEventListener(type, this);
    this.#tie();
    this.#unwatch = watchNames(this.getRootNode(), () => this.#find());
    queueMicrotask(() => this.#find());
  }
  disconnectedCallback() { this.#watch.disconnect(); this.#unwatch(); this.#stay(); this.#leave(); for (const type of ["beforetoggle", "toggle", "click", "keydown"]) this.removeEventListener(type, this); }
  attributeChangedCallback() { this.#named = true; if (this.isConnected) this.#find(); }

  /** The button it belongs to. Set it yourself if it has no id. */
  get button() { if (!this.#button?.isConnected) this.#find(); return this.#button; }
  set button(el) {
    this.#named = false;
    if (el === this.#button) return;
    this.#leave();
    this.#button = el;
    if (!el) return;
    el.popoverTargetElement = this; // the browser opens and closes it, so a click on the button of an open menu closes it
    el.setAttribute("aria-haspopup", "menu");
    el.setAttribute("aria-expanded", String(this.open));
    if (!this.hasAttribute("aria-label")) this.setAttribute("aria-labelledby", idOf(el));
    el.addEventListener("keydown", this);
  }
  get open() { return this.matches(":popover-open"); }
  show() { if (!this.open) this.showPopover(); }
  close() { if (this.open) this.hidePopover(); }

  #leave() { if (!this.#button) return; this.#button.removeEventListener("keydown", this); this.#button.popoverTargetElement = null; this.#button = null; }
  #find() {
    const el = this.isConnected && this.for && this.getRootNode().getElementById?.(this.for);
    // One that the page gave it stays, as long as it is there.
    if (el && (this.#named || !this.#button?.isConnected)) { this.button = el; this.#named = true; }
  }
  get #items() { return [...this.querySelectorAll("button, a[href]")].filter((el) => !el.disabled && el.getAttribute("aria-disabled") !== "true" && !el.hidden); }
  #tie() {
    for (const el of this.querySelectorAll("button, a[href]")) {
      const role = !el.hasAttribute("aria-checked") ? "menuitem" : el.closest("[role=group]") && this.contains(el.closest("[role=group]")) ? "menuitemradio" : "menuitemcheckbox";
      if (el.getAttribute("role") !== role) el.setAttribute("role", role);
      if (el.tabIndex !== -1) el.tabIndex = -1;
      if (el.localName === "button" && !el.hasAttribute("type")) el.type = "button";
    }
    if (this.open) this.#place();
  }
  #place() {
    const at = this.button?.getBoundingClientRect();
    if (!at) return this.setAttribute("data-placed", "");
    const gap = 5, edge = 8;
    this.style.maxHeight = "";
    const { width, height } = this.getBoundingClientRect(), below = innerHeight - at.bottom - gap - edge, above = at.top - gap - edge;
    const under = height <= below || below >= above, most = Math.max(under ? below : above, 80), tall = Math.min(height, most);
    const left = (this.align === "end") !== isRtl(this) ? at.right - width : at.left;
    if (height > most) this.style.maxHeight = `${most}px`;
    this.style.top = `${under ? at.bottom + gap : at.top - gap - tall}px`;
    this.style.left = `${Math.max(edge, Math.min(left, document.documentElement.clientWidth - width - edge))}px`;
    this.setAttribute("data-placed", "");
  }
  /** While it is open it keeps to its button, whatever moves that: a scroll, the window's size, or something on the page that grows or folds. */
  #follow() {
    this.#stay();
    let was = "";
    const look = () => {
      if (this.#button?.isConnected) {
        const { x, y, width, height } = this.#button.getBoundingClientRect(), now = `${[x, y, width, height, innerWidth, innerHeight]}`;
        if (was && now !== was) this.#place();
        was = now;
      }
      this.#frame = requestAnimationFrame(look);
    };
    look();
  }
  #stay() { cancelAnimationFrame(this.#frame); }

  handleEvent(e) {
    if (e.type === "beforetoggle") {
      this.#typed = "";
      if (e.newState === "closed") this.#inside = this.matches(":focus-within"); else say(this, "ui-open");
    } else if (e.type === "toggle") {
      const open = e.newState === "open";
      this.#button?.setAttribute("aria-expanded", String(open));
      if (open) {
        this.#follow();
        this.#place();
        const items = this.#items;
        (this.#first === "last" ? items.at(-1) : items.find((el) => el.getAttribute("aria-checked") === "true") ?? items[0])?.focus({ preventScroll: false });
      } else {
        this.#stay();
        this.removeAttribute("data-placed");
        // Back to the button, unless what was chosen has taken the keyboard somewhere else.
        const now = this.getRootNode().activeElement;
        if (this.#inside && (!now || now === document.body || this.contains(now))) this.#button?.focus({ preventScroll: true });
        say(this, "ui-close");
      }
      this.#first = null;
    } else if (e.type === "click") {
      const item = e.target.closest("button, a[href]");
      if (item && this.contains(item) && item.getAttribute("aria-disabled") !== "true") this.close();
    } else this.#key(e);
  }
  #key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.currentTarget === this.#button) {
      if ((e.key !== "ArrowDown" && e.key !== "ArrowUp") || this.open) return;
      e.preventDefault();
      this.#first = e.key === "ArrowUp" ? "last" : null;
      return this.show();
    }
    if (e.key === "Tab") { this.#button?.focus(); this.close(); return; } // and the browser goes on from there
    const items = this.#items, now = items.find((el) => el === this.getRootNode().activeElement);
    let next = step(e.key, items, now);
    if (!next && e.key.length === 1 && (e.key !== " " || this.#typed)) {
      clearTimeout(this.#timer);
      this.#timer = setTimeout(() => { this.#typed = ""; }, 600);
      this.#typed += e.key.toLocaleLowerCase();
      const from = this.#typed.length > 1 ? items.indexOf(now) : items.indexOf(now) + 1;
      next = [...items.slice(from), ...items.slice(0, from)].find((el) => el.textContent.trim().toLocaleLowerCase().startsWith(this.#typed));
      if (e.key === " ") e.preventDefault();
    } else if (next) { e.preventDefault(); this.#typed = ""; }
    next?.focus();
  }
}
reflect(Menu, { for: words("for"), align: words("align", "start") });
define("ui-menu", Menu);
