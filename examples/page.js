// Only for the examples: which look, light or dark, and where in the page you are.
import { h } from "@phantamorphism/palette";

const LOOKS = { "": "Its own look", signal: "Signal", gouache: "Gouache", atlas: "Atlas", artifacts: "As artifacts", cell: "As Cell", "system-models": "As System models" };
const get = (k) => { try { return localStorage.getItem(`examples:${k}`) ?? ""; } catch { return ""; } }, keep = (k, v) => { try { localStorage.setItem(`examples:${k}`, v); } catch { /* only for this page then */ } };

const link = document.getElementById("look"), pick = document.getElementById("looks"), button = document.getElementById("theme");
const paint = (look) => { link.disabled = !look; if (look) link.href = `../../looks/${look}.css`; };
pick.append(...Object.entries(LOOKS).map(([value, name]) => h("option", { value }, name)));
pick.value = get("look") in LOOKS ? get("look") : "";
pick.onchange = () => { keep("look", pick.value); paint(pick.value); };
paint(pick.value);

const isDark = () => (document.documentElement.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";
const show = () => button.firstElementChild.setAttribute("name", isDark() ? "sun" : "moon");
if (get("theme")) document.documentElement.dataset.theme = get("theme");
button.onclick = () => { const next = isDark() ? "light" : "dark"; document.documentElement.dataset.theme = next; keep("theme", next); show(); };
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", show);
show();

const rows = [...document.querySelectorAll('ui-shell[remember=examples] > [slot=side] a[href^="#"]')];
if (rows.length) {
  const seen = new IntersectionObserver((all) => { for (const { isIntersecting, target } of all) if (isIntersecting) for (const a of rows) a.setAttribute("aria-current", String(a.hash === `#${target.id}`)); }, { root: document.querySelector(".scroll"), rootMargin: "-10% 0px -80% 0px" });
  for (const part of document.querySelectorAll(".part")) seen.observe(part);
}
