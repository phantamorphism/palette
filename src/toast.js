// A message that goes away by itself. Nothing in it may be the only place where something is said or can be done.
import { h } from "./base.js";
import { icon } from "./icon.js";

let region = null, watch = null;
const there = () => region.isConnected && (region.parentNode === document.body || region.parentNode.open);
/** Over everything, and inside an open dialog, since the browser shuts off all that is outside it. */
function place() {
  region ??= h("div", { class: "ui-toasts", popover: "manual", role: "status", "aria-live": "polite" });
  const home = [...document.querySelectorAll("dialog:modal")].at(-1) ?? document.body;
  if (region.parentNode !== home) home.append(region);
  if (region.matches(":popover-open")) region.hidePopover();
  region.showPopover();
  // A dialog takes along what is in it, when it closes or when the page takes it away. What is still to be read moves on.
  watch ??= new MutationObserver(() => {
    if (there()) return;
    const left = [...region.children];
    watch.disconnect();
    if (!left.length) return;
    for (const el of left) el.style.animation = "none"; // it was there already, and only stays
    place();
    for (const el of left) el.dispatchEvent(new Event("pointerleave")); // the browser doesn't say so when it moves, and it would wait for ever
  });
  watch.disconnect();
  if (home !== document.body) watch.observe(document, { childList: true, subtree: true, attributeFilter: ["open"] });
}

/** toast("Moved.", { action: { label: "Undo", run } }). tone: "bad" for what went wrong. Returns a function that takes it away. */
export function toast(text, { tone, action, time = action || tone === "bad" ? 10_000 : 5_000 } = {}) {
  let timer = 0;
  const away = () => {
    clearTimeout(timer);
    const back = el.contains(document.activeElement);
    el.remove();
    if (back) region.querySelector("button")?.focus();
    if (!region.childElementCount) { watch.disconnect(); if (region.isConnected) region.hidePopover(); }
  };
  const wait = () => { clearTimeout(timer); if (Number.isFinite(time)) timer = setTimeout(away, time); };
  const hold = () => clearTimeout(timer);
  const el = h("div", { class: `ui-toast${tone ? ` ui-is-${tone}` : ""}`, role: tone === "bad" ? "alert" : null, onpointerenter: hold, onpointerleave: wait, onfocusin: hold, onfocusout: wait },
    h("span", {}, text),
    action && h("button", { type: "button", onclick: () => { away(); action.run(); } }, action.label),
    (action || tone === "bad") && h("button", { type: "button", "aria-label": "Close", onclick: away }, icon("close")));
  place();
  // A screen reader hears what changes in a region that is there already, so the first one waits for it.
  setTimeout(() => {
    if (!there()) place(); // the dialog has closed since
    region.append(el);
    while (region.childElementCount > 3) region.firstElementChild.remove();
  });
  wait();
  return away;
}
