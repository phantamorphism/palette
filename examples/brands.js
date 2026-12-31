// One page in every brand, with a switch. A brand is a file in looks/: nothing here changes but which one counts.
import { ask, h, toast } from "@phantamorphism/palette";

const BRANDS = {
  signal: ["Signal", "Road signs. Black on yellow, square and thick, quick to find your way in. For tools that people work in all day."],
  gouache: ["Gouache", "A box of paint. Flat pink, green and aubergine, soft shapes, and everybody in a full color. For the chat, and wherever people and agents work together."],
  atlas: ["Atlas", "A plate from an atlas. A deep sea beside the page, labels the color of land, engraved letters. For documents, systems and long answers."],
  "": ["Today", "What Palette looks like without a brand, to compare."],
};
const $ = (id) => document.getElementById(id), sheets = [...document.querySelectorAll("[data-look]")], root = document.documentElement;
const get = (k) => { try { return localStorage.getItem(`examples:${k}`); } catch { return null; } }, keep = (k, v) => { try { localStorage.setItem(`examples:${k}`, v); } catch { /* only for this page then */ } };

function show(look) {
  for (const s of sheets) s.media = s.dataset.look === look ? "all" : "not all";
  [$("name").textContent, $("about").textContent] = BRANDS[look];
  $("brand").querySelector(`[value="${look}"]`).checked = true;
}
const asked = location.hash.slice(1).toLowerCase(), first = asked === "today" ? "" : asked in BRANDS && asked ? asked : get("look") in BRANDS && get("look") ? get("look") : "signal";
show(first);
$("brand").addEventListener("change", (e) => { show(e.target.value); keep("look", e.target.value); });

const dark = matchMedia("(prefers-color-scheme: dark)"), isDark = () => (root.dataset.theme ?? (dark.matches ? "dark" : "light")) === "dark", draw = () => $("theme").firstElementChild.setAttribute("name", isDark() ? "sun" : "moon");
if (get("theme")) root.dataset.theme = get("theme");
$("theme").onclick = () => { root.dataset.theme = isDark() ? "light" : "dark"; keep("theme", root.dataset.theme); };
dark.addEventListener("change", draw);
new MutationObserver(draw).observe(root, { attributeFilter: ["data-theme"] });
draw();

$("paints").append(...["side-ground", "accent", "mine", "picked", "surface", ...Array.from({ length: 8 }, (_, i) => `who-${i + 1}`)].map((name) => h("li", { style: `background: var(--ui-${name})` })));
$("faces").append(...[["Ada", "person"], ["Sam", "person"], ["Mia", "person"], ["Claude", "agent"], ["Helper", "agent"], ["Notes", "app"], ["Dice", "app"]].map(([name, kind]) => h("ui-avatar", { name, kind, style: "--ui-avatar: 34px" })));
$("docs").onclick = (e) => { const row = e.target.closest("a"); if (!row) return; e.preventDefault(); for (const a of $("docs").querySelectorAll("a")) a.setAttribute("aria-current", a === row); };
$("ask").onclick = async () => { if (await ask({ title: "Delete the draft “Shorter intro”?", text: "It goes for everybody who works on it.", yes: "Delete", danger: true })) toast("Deleted.", { action: { label: "Undo", run: () => toast("It's back.") } }); };
$("say").onclick = () => toast("Moved to Clients.", { action: { label: "Undo", run: () => toast("It's back.") } });
