// For as long as the agent's mark isn't chosen: a strip over the screen with the candidates, and why each is what it is.
// It is not a part of the design. When one is chosen, this file, choose.css and the lines that name them go.
import { ai } from "./ai.js";

const FOR = "It marks the one in your document that isn\u2019t a person. You meet it where you ask for a change, beside everything it changed, and while it works. So it has to say: you can ask here, this was the AI, it works in your page, and it\u2019s busy or done. It shouldn\u2019t pass for a person, a pet, or another company\u2019s AI.";
export const OPTIONS = [
  { mark: "piece", name: "Piece", means: "What you ask for ends up in your page.",
    why: "The dark shape is your page, with a place open in it. The orange one is a speech bubble, cut to fit that place.",
    does: "It lifts out to think, fills the place as it writes, and when it\u2019s done the page is whole.",
    short: "You have to learn it. At first it can look like an L, or a tile with a badge." },
  { mark: "line", name: "Line", means: "A line of its own, among yours.",
    why: "The dark shape is your page, with your text in it. The orange line is the AI\u2019s, so you always see what it wrote.",
    does: "It looks for its place, grows as it writes, and when it\u2019s done it\u2019s as long as yours.",
    short: "It says text more than somebody you can ask, and it\u2019s close to a document icon." },
  { mark: "bubble", name: "Bubble", means: "Somebody you talk to.",
    why: "A speech bubble for talking, and two eyes to make it somebody.",
    does: "The eyes look up to think, follow the line as it writes, and shut when it\u2019s not connected.",
    short: "It only talks: nothing says that it works in your page. Two eyes on a round shape is also what Grok\u2019s bot has, and Claude\u2019s mascot comes close." },
  { mark: "letter", name: "Letter a", means: "Nothing more than the letter.",
    why: "The bubble, turned round, happened to make an a. It could stand for assistant, agent or Artifacts, but that came afterwards.",
    does: "What\u2019s inside turns or gets flatter, and at the real size you hardly see it.",
    short: "People here have a letter too, so it looks like somebody called A. I\u2019d drop it." },
];
const DROPPED = "Also drawn and dropped: an & for you and it, because an AI company called humans& already goes by it; a flag, because it means report; and two pointers, because they read as resize.";
const STATES = [["idle", "Waiting"], ["thinking", "Thinking"], ["writing", "Writing"], ["done", "Done"], ["asleep", "Not connected"]];

/** `pick` hears which one is looked at. Gives a function that follows a choice made somewhere else. */
export function choose(h, drawn, first, pick) {
  let now = first, open = false, at = 0;
  const strip = h("section", { class: "choose", "aria-label": "Choosing the AI\u2019s icon" }), more = h("div", { class: "choose-why", id: "choose-why", tabindex: "0", role: "region", "aria-label": "Why this icon", hidden: true });
  const mark = (state, name) => h("span", { class: "who claude" }, drawn(ai(state, name)));
  const big = h("div", { class: "choose-big", "aria-hidden": "true" }), says = h("span", { class: "choose-says" });
  function step() { const [s, t] = STATES[at % STATES.length]; big.replaceChildren(mark(s, now), mark(s, now)); says.textContent = t; }
  function draw() {
    const o = OPTIONS.find((x) => x.mark === now), focus = document.activeElement?.dataset?.choose;
    strip.replaceChildren(h("div", { class: "choose-row" }, h("strong", {}, "AI icon"), h("div", { class: "choose-all", role: "group", "aria-label": "AI icon" }, OPTIONS.map((x) => h("button", { type: "button", "data-choose": x.mark, "aria-pressed": String(x.mark === now), onclick: () => go(x.mark) }, mark("idle", x.mark), x.name)))),
      h("button", { type: "button", class: "choose-line", "data-choose": "why", "aria-expanded": String(open), "aria-controls": "choose-why", onclick: () => { open = !open; draw(); } }, h("span", {}, o.means), h("b", {}, open ? "Close" : "Why?")));
    more.hidden = !open;
    more.replaceChildren(h("div", { class: "choose-top" }, big, says), h("dl", {}, [["It means", o.means], ["Why this shape", o.why], ["While it works", o.does], ["Where it falls short", o.short]].map(([t, d]) => [h("dt", {}, t), h("dd", {}, d)])), h("h2", {}, "What the icon is for"), h("p", {}, FOR), h("p", {}, DROPPED));
    at = 0; step();
    if (focus) strip.querySelector(`[data-choose="${focus}"]`)?.focus({ preventScroll: true });
  }
  function go(m) { now = m; draw(); pick(m); }
  setInterval(() => { if (!open) return; at++; step(); }, 2200);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && open) { e.stopPropagation(); open = false; draw(); strip.querySelector(".choose-line").focus(); } }, true);
  document.body.prepend(strip, more); document.body.classList.add("choosing");
  draw();
  return (m) => { now = m; draw(); };
}
