// A face for a person, an agent or an app: its picture, or its first letter on a color that stays the same for the name.
import { Base, catchUp, colorOf, define, h, reflect, styled, words } from "./base.js";

class Avatar extends Base {
  static observedAttributes = ["name", "src"];
  #face;
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    styled(root, `:host{display:inline-grid;flex:none;width:var(--ui-avatar,26px);height:var(--ui-avatar,26px);border-radius:var(--ui-round-person,50%);overflow:hidden;user-select:none;-webkit-user-select:none}:host([hidden]){display:none}:host([kind=agent]),:host([kind=app]){border-radius:var(--ui-round-agent,24%)}
span{display:grid;place-items:center;font:var(--ui-weight-strong,600) calc(var(--ui-avatar,26px)*.46)/1 var(--ui-font,system-ui);color:color-mix(in srgb,var(--who) var(--ui-face-letter,100%),var(--ui-page,Canvas));background:color-mix(in srgb,var(--who) var(--ui-face,17%),var(--ui-page,Canvas))}img{width:100%;height:100%;object-fit:cover}`);
    this.#face = root;
  }
  connectedCallback() { catchUp(this, "name", "src", "kind"); this.#draw(); }
  attributeChangedCallback() { if (this.isConnected) this.#draw(); }
  #draw(src = this.src) {
    if (src) return this.#face.replaceChildren(h("img", { src, alt: "", onerror: () => this.#draw("") }));
    const letter = [...this.name.trim()][0]?.toLocaleUpperCase() ?? "?";
    this.#face.replaceChildren(h("span", { "aria-hidden": true, style: { "--who": colorOf(this.name) } }, letter));
  }
}
reflect(Avatar, { name: words("name"), src: words("src"), kind: words("kind", "person") });
define("ui-avatar", Avatar);
