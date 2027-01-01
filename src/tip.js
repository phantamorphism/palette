// What a button with only a drawing is called, for whoever uses a mouse or the keyboard: data-ui-tip="History", and data-ui-keys="H" if a key does the same.
// It only repeats what aria-label says already, so a screen reader doesn't hear it twice, and a finger misses nothing.
import { h } from "./base.js";

const WAIT = 450;
let bubble = null, soon = 0, last = 0;
const named = (e) => e.composedPath().find((el) => el.matches?.("[data-ui-tip]"));
function hush() {
  clearTimeout(soon);
  if (bubble?.matches(":popover-open")) { bubble.hidePopover(); last = performance.now(); }
}
function tell(el) {
  if (!el.isConnected || !el.dataset.uiTip || (el.getAttribute("aria-expanded") === "true" && !el.hasAttribute("data-ui-fold"))) return;
  bubble ??= h("div", { class: "ui-tip", popover: "manual", "aria-hidden": "true" });
  // Beside an open dialog the browser shuts off everything, and in front of it only what is in it shows.
  const home = el.closest("dialog") ?? document.body;
  if (bubble.parentNode !== home) home.append(bubble);
  bubble.replaceChildren(el.dataset.uiTip, ...(el.dataset.uiKeys ? [h("kbd", {}, el.dataset.uiKeys)] : []));
  if (!bubble.matches(":popover-open")) bubble.showPopover();
  const at = el.getBoundingClientRect(), { width, height } = bubble.getBoundingClientRect();
  bubble.style.left = `${Math.max(8, Math.min(at.left + at.width / 2 - width / 2, innerWidth - width - 8))}px`;
  bubble.style.top = `${at.bottom + height + 14 > innerHeight ? at.top - height - 6 : at.bottom + 6}px`;
}
// One for the page, also when this file is loaded twice.
if (globalThis.document && !document[Symbol.for("ui-tip")]) {
  document[Symbol.for("ui-tip")] = true;
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch") return;
    const el = named(e);
    if (!el) return hush();
    clearTimeout(soon);
    // The next one along comes at once.
    soon = setTimeout(() => tell(el), bubble?.matches(":popover-open") || performance.now() - last < 300 ? 0 : WAIT);
  });
  document.addEventListener("focusin", (e) => { const el = named(e); if (el?.matches(":focus-visible")) tell(el); else hush(); });
  document.addEventListener("focusout", hush);
  for (const type of ["pointerdown", "scroll"]) document.addEventListener(type, hush, { capture: true, passive: true });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hush(); }, true);
}
