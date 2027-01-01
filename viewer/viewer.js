// The screen itself. Plain JavaScript over plain HTML: nothing to build, nothing to install.
// There is no server and no agent behind it. What Claude does here is written down in documents.js, but it goes through
// the same steps as anybody's change: a new state, a line in the history, and an undo.
import { ICONS } from "./icons.js";
import { ai, MARKS } from "./ai.js";
import { choose, OPTIONS } from "./choose.js";
import { DOCUMENTS, TYPES } from "./documents.js";

const $ = (id) => document.getElementById(id);
const h = (tag, props = {}, ...children) => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") el.className = v; else if (k === "html") el.innerHTML = v; else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else if (k in el && !k.includes("-") && k !== "list") el[k] = v; else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...children.flat(3).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
};
const drawn = (markup) => { const t = document.createElement("template"); t.innerHTML = markup; return t.content.firstChild; };
const icon = (name, cls = "icon") => (name in MARKS ? drawn(ai("idle", name)) : name === "ai" ? agent() : drawn(`<svg class="${cls}" viewBox="0 0 16 16" aria-hidden="true">${ICONS[name]}</svg>`));
/** The agent's mark, in the state that it is in. */
const agent = (state = "idle", cls = "") => { const el = drawn(ai(state, view.mark)); if (cls) el.classList.add(...cls.split(" ")); return el; };
const caret = () => icon("open", "caret");
const MAC = /Mac|iP(hone|ad)/.test(navigator.platform), CMD = MAC ? "⌘" : "Ctrl ";
const phone = matchMedia("(max-width: 760px)"), calm = matchMedia("(prefers-reduced-motion: reduce)");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const LOADED = Date.now();
const since = (e) => e.at ?? LOADED - e.ago * 60000;
const age = (e, long) => { const m = Math.round((Date.now() - since(e)) / 60000); const [n, u, w] = m < 60 ? [m, "m", "minute"] : m < 1440 ? [Math.round(m / 60), "h", "hour"] : [Math.round(m / 1440), "d", "day"]; return m < 1 ? (long ? "just now" : "now") : long ? `${n} ${w}${n === 1 ? "" : "s"} ago` : `${n}${u}`; };
const clock = (e) => new Date(since(e)).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
const day = (e) => { const d = new Date(since(e)), n = new Date(); const days = Math.round((new Date(n.toDateString()) - new Date(d.toDateString())) / 864e5); return days === 0 ? "Today" : days === 1 ? "Yesterday" : d.toLocaleDateString([], { weekday: "short", day: "numeric", month: "short" }); };
const cls = (who) => `who ${who.toLowerCase()}`;
const face = (p, big) => h("span", { class: `face ${cls(p.who)} ${p.kind}${big ? " big" : ""}`, "aria-hidden": "true" }, p.kind === "agent" ? agent(p.state) : p.who[0]);
const YOU = { who: "You", kind: "person" }, CLAUDE = { who: "Claude", kind: "agent", for: "you" };

// ---- What there is ----
const docs = DOCUMENTS.map((d) => ({ ...d, drafts: d.drafts ?? {}, talk: [], said: new Set() }));
const view = { doc: null, draft: null, at: null, changes: false, panel: null, folded: false, listing: true, quote: null, state: null, busy: null, doing: null, mark: new URLSearchParams(location.search).get("mark") ?? "piece" };
const shut = new Set();
/** The line of changes one is in: the document's own, or a draft's. */
const line = () => (view.draft ? view.doc.drafts[view.draft].history : view.doc.history);
const now = () => line().at(-1).state;
const last = (d) => d.history.at(-1);
const isBlank = (s) => Array.isArray(s) && s.length <= 1;

function commit(who, what, ids, state, extra = {}) { line().push({ ...who, what, ids, state, at: Date.now(), ...extra }); }

// ---- The list ----
function drawSide() {
  const keep = document.activeElement?.closest("#side")?.contains(document.activeElement) ? document.activeElement.dataset.key : null, top = document.querySelector(".shelf")?.scrollTop ?? 0;
  const row = (d) => {
    const on = d === view.doc && view.state !== "empty", drafts = Object.keys(d.drafts);
    return h("li", {},
      h("button", { class: "row", "data-key": `d:${d.name}`, "aria-current": on && !view.draft ? "page" : undefined, onclick: () => open(d) }, icon(TYPES[d.type].icon), h("span", { class: "name" }, d.title), view.busy === d ? h("span", { class: "who claude" }, h("i", { class: "busy", style: "display:block" }), h("span", { class: "sr" }, "Claude is changing it")) : h("span", { class: "age" }, age(last(d)))),
      on && drafts.length > 0 && h("ul", { class: "inside" }, drafts.map((name) => h("li", {}, h("button", { class: "row", "data-key": `d:${d.name}@${name}`, "aria-current": view.draft === name ? "page" : undefined, onclick: () => open(d, name) }, icon("branch"), h("span", { class: "name" }, name), h("span", { class: "sr" }, "draft"), h("span", { class: "age" }, age(d.drafts[name].history.at(-1))))))));
  };
  const folders = [...new Set(docs.map((d) => d.folder))];
  const under = (path) => docs.filter((d) => d.folder === path).sort((a, b) => since(last(b)) - since(last(a))).map(row);
  const fold = (path, make) => { const on = !shut.has(path); return [make({ "aria-expanded": String(on), "data-key": `f:${path}`, onclick: (e) => { shut[on ? "add" : "delete"](path); const b = e.currentTarget, list = b.closest(".group, li").querySelector(".folds"); b.setAttribute("aria-expanded", String(!on)); list.classList.toggle("shut", on); setTimeout(drawSide, 180); } }), on]; };
  const group = (path) => {
    const [label, on] = fold(path, (p) => h("button", { class: "fold", ...p }, path, caret()));
    const inner = folders.filter((f) => f.startsWith(`${path}/`)).map((f) => {
      const [head, lit] = fold(f, (p) => h("button", { class: "row folder", ...p }, icon("folder"), h("span", { class: "name" }, f.split("/").at(-1)), caret()));
      return h("li", {}, head, h("div", { class: `folds${lit ? "" : " shut"}` }, h("ul", { class: "inside" }, under(f))));
    });
    return h("section", { class: "group" }, h("div", { class: "label" }, label, tool("plus", `New in ${path}`, () => makeNew(path))), h("div", { class: `folds${on ? "" : " shut"}` }, h("ul", {}, under(path), inner)));
  };
  const none = view.state === "empty";
  const loose = docs.filter((d) => !d.folder);
  $("side").replaceChildren(
    h("header", {}, h("strong", {}, "Artifacts"), tool("search", "Search", find, { keys: `${CMD}K` }), tool("create", "New document", () => makeNew()), tool("panel", "Hide the list", () => fold_(true), { keys: "[", cls: "desk" })),
    h("div", { class: "shelf" }, none ? "" : [folders.filter((f) => f && !f.includes("/")).map(group), loose.length > 0 && h("section", { class: "group" }, h("ul", {}, loose.map(row)))]),
    h("footer", {}, h("button", { class: "row", "data-key": "me", "aria-haspopup": "menu", onclick: (e) => menu(e.currentTarget, mine(), "top") }, face(YOU), h("span", { class: "name" }, "You"), icon("more"))));
  document.querySelector(".shelf").scrollTop = top;
  if (keep) [...$("side").querySelectorAll("[data-key]")].find((b) => b.dataset.key === keep)?.focus({ preventScroll: true });
}
let theme = "auto";
const mine = () => [
  { say: "Light", icon: "sun", tick: theme === "light", run: () => paint("light") }, { say: "Dark", icon: "moon", tick: theme === "dark", run: () => paint("dark") }, { say: "Like this device", icon: "device", tick: theme === "auto", run: () => paint("auto") }, "-",
  "The agent\u2019s mark",
  ...OPTIONS.map((o) => ({ say: o.name, icon: o.mark, tick: view.mark === o.mark, run: () => { remark(o.mark); chosen(o.mark); } })), "-",
  "States that are hard to run into",
  { say: "Not connected", icon: "offline", tick: view.state === "offline", run: () => state("offline") }, { say: "Loading", icon: "loading", tick: view.state === "loading", run: () => state("loading") }, { say: "No documents", icon: "blank", tick: view.state === "empty", run: () => state("empty") },
];
/** Another candidate for the agent's mark, everywhere at once. */
function remark(m) { view.mark = m; shown = null; draw(); over.querySelector(".ai").replaceWith(agent("idle", "who claude")); }
function paint(t) { theme = t; document.documentElement.style.colorScheme = t === "auto" ? "" : t; }
function state(s) { view.state = view.state === s ? null : s; if (s === "empty") close(); if (phone.matches) view.listing = false; draw(); }
function fold_(on) { view.folded = on; document.body.classList.remove("peeking"); draw(); }

// ---- Going somewhere ----
function open(d, draft = null) {
  if (view.state) view.state = null;
  Object.assign(view, { doc: d, draft, at: null, changes: false, quote: null, listing: false });
  document.body.classList.remove("peeking");
  draw(true);
}
function panel(p) { view.panel = view.panel === p ? null : p; if (view.panel !== "history" && view.at !== null) { view.at = null; draw(true); } else draw(); }
function close() { const was = view.panel; view.panel = null; if (view.at !== null) view.at = null, draw(true); else draw(); if (was === "chat") document.querySelector(".ask")?.focus({ preventScroll: true }); if (was === "history") document.querySelector(".edited")?.focus({ preventScroll: true }); }

function draw(turn = false) {
  const b = document.body.classList;
  b.toggle("folded", view.folded); b.toggle("paneled", !!view.panel); b.toggle("chatting", view.panel === "chat"); b.toggle("listing", view.listing); b.toggle("drafted", !!view.draft && !view.state); b.toggle("past", view.at !== null);
  document.body.style.setProperty("--l", view.folded ? "8px" : "248px"); document.body.style.setProperty("--r", view.panel && !phone.matches ? "368px" : "8px");
  drawSide(); drawSheet(turn); drawBeside(); drawDock();
}

// ---- The sheet ----
const tool = (name, label, run, { keys, pressed, cls: c = "", ...rest } = {}) => h("button", { type: "button", class: `tool ${c}`, "aria-label": label, "data-tip": label, "data-keys": keys, "aria-pressed": pressed === undefined ? undefined : String(pressed), onclick: (e) => run(e), ...rest }, icon(name));
let page = null, shown = null;
function drawSheet(turn) {
  const d = view.doc, sheet = $("sheet");
  if (view.state === "empty" || !d) { shown = null; sheet.className = "sheet"; sheet.replaceChildren(h("div", { class: "bar" }, first(), h("span", { class: "space" })), h("div", { class: "nothing" }, h("h1", {}, "No documents yet"), h("p", {}, "Make one here, or let an agent make it. It shows up in the list as soon as it exists."), h("button", { class: "button main big", onclick: () => makeNew() }, "New document"))); return; }
  const kept = document.activeElement?.closest?.(".bar") ? document.activeElement.dataset.tip : null;
  const key = `${d.name}@${view.draft}#${view.at}${view.changes}${view.state === "loading"}`;
  const bar = h("header", { class: "bar" }, first(),
    h("div", { class: "crumbs" }, d.folder && d.folder.split("/").map((f) => [h("span", {}, f), icon("right")]), d.type === "html" || d.type === "app" ? h("b", { title: d.title }, d.title) : h("h1", {}, d.title)),
    Object.keys(d.drafts).length > 0 && h("button", { class: `chip${view.draft ? "" : " desk"}`, "aria-haspopup": "menu", "aria-label": `Version: ${view.draft ?? "Main"}`, onclick: (e) => menu(e.currentTarget, versions()) }, icon("branch"), h("span", {}, view.draft ?? "Main"), caret()),
    tool("more", "More", (e) => menu(e.currentTarget, more()), { "aria-haspopup": "menu", cls: "desk" }),
    h("span", { class: "space" }),
    h("span", { class: `faces${view.busy === d ? " working" : ""}` }, [...(view.busy === d ? [{ ...CLAUDE, state: view.doing }] : []), ...(d.here ?? [])].map((p) => h("span", { role: "img", "aria-label": `${p.who} is ${p.kind === "agent" ? "working" : "here"}`, "data-tip": `${p.who} is ${p.kind === "agent" ? "changing it" : "looking at it"}` }, face(p, true)))),
    view.state === "offline" ? h("span", { class: "edited off", "data-tip": "What you change now is sent when the connection is back" }, icon("offline"), "Not connected") : view.busy === d ? h("span", { class: "edited at-work desk", role: "status" }, "Claude is changing it") : h("button", { class: "edited desk", "aria-pressed": String(view.panel === "history"), "data-tip": "History", "data-keys": "H", onclick: () => panel("history") }, `Edited ${age(line().at(-1), true)}`),
    view.at === null && tool("undo", "Undo your last change", undo, { disabled: !lastMine(), keys: `${CMD}Z` }),
    d.type === "slides" && tool("present", "Present", present, { keys: "P" }),
    tool("more", "More", (e) => menu(e.currentTarget, [{ say: "History", icon: "history", run: () => panel("history") }, ...Object.keys(d.drafts).filter((n) => n !== view.draft).map((n) => ({ say: `Draft: ${n}`, icon: "branch", run: () => open(d, n) })), ...more()]), { "aria-haspopup": "menu", cls: "phone" }));
  if (key === shown && !turn) { sheet.querySelector(".bar").replaceWith(bar); if (kept) [...bar.querySelectorAll("[data-tip]")].find((x) => x.dataset.tip === kept)?.focus({ preventScroll: true }); return; }
  shown = key;
  page = h("div", { class: "page", tabIndex: 0, role: "region", "aria-label": d.title, onscroll: onscroll });
  sheet.className = `sheet${view.state === "loading" ? "" : d.type === "sheet" ? " full" : d.type === "slides" ? " bare" : ""}`;
  sheet.replaceChildren(bar, page);
  if (view.state === "loading") { page.append(h("div", { class: "text waits", "aria-busy": "true", "aria-label": "Loading" }, [["t"], ["", 96], ["", 88], ["", 42], ["h"], ["", 92], ["", 97], ["", 61], ["h"], ["", 84], ["", 70]].map(([c, w]) => h("div", { class: c, style: w ? `width:${w}%` : "" })))); return; }
  const at = view.at ?? line().length - 1, e = line()[at], before = view.at !== null ? line()[at - 1] : view.changes ? { state: last(d).state } : null;
  drawPage({ state: view.changes ? wouldBe(d, view.draft) : e.state, before: before?.state, by: view.changes ? { ...e, of: (id) => line().findLast((x) => x.ids.includes(id)) } : e, still: view.at !== null || view.changes });
  if (view.at !== null && e.ids[0]) page.querySelector(`[data-id="${e.ids[0]}"]`)?.scrollIntoView({ block: "center" });
}
const first = () => view.listing && phone.matches ? null : h("span", { style: "display:contents" }, view.folded && tool("panel", "Show the list", () => fold_(false), { keys: "[", cls: "first desk" }), tool("back", "Documents", () => { view.panel = null; view.listing = true; draw(); }, { cls: "first phone" }));
/** On a phone the bar leaves the title to the document for as long as that shows it. */
const titled = () => { const t = page?.querySelector("h1"); $("sheet").classList.toggle("titled", !!t && page.scrollTop < t.offsetTop + t.offsetHeight - 8); };
let lately = 0;
function onscroll() { const y = page.scrollTop, end = y + page.clientHeight > page.scrollHeight - 60; if (Math.abs(y - lately) > 6 || end) { document.body.classList.toggle("down", y > lately && y > 60 && !end); lately = y; } $("sheet").classList.toggle("scrolled", page.scrollTop > 2); titled(); closeOver(); mark(); }
const versions = () => { const d = view.doc; return [{ say: "Main", icon: TYPES[d.type].icon, note: age(last(d)), tick: !view.draft, run: () => open(d) }, ...Object.entries(d.drafts).map(([name, x]) => ({ say: name, icon: "branch", note: age(x.history.at(-1)), tick: view.draft === name, run: () => open(d, name) })), "-", { say: "New draft…", icon: "plus", run: newDraft }]; };
const more = () => { const d = view.doc; return [!view.draft && { say: "New draft…", icon: "plus", run: newDraft }, !view.draft && { say: "Move to…", icon: "folder", run: () => move(d) }, view.draft && { say: "Compare with Main", icon: "compare", tick: view.changes, run: compare }, "-", { say: view.draft ? "Delete draft…" : "Delete…", icon: "remove", bad: true, run: remove }].filter(Boolean); };

/** What Main would be after merging, as Main is now. What both changed is shown as in the draft, and the merge asks. */
function wouldBe(d, name) {
  const x = d.drafts[name], mine = x.history.at(-1).state, main = last(d).state; if (d.type !== "html") return mine;
  const base = new Map(x.base.map((b) => [b.id, b])), D = new Map(mine.map((b) => [b.id, b])), same = (a, b) => JSON.stringify(a?.t) === JSON.stringify(b?.t);
  const out = main.filter((b) => D.has(b.id) || !base.has(b.id)).map((b) => (base.has(b.id) && !same(base.get(b.id), D.get(b.id)) ? D.get(b.id) : b));
  mine.forEach((b, i) => { if (!base.has(b.id)) out.splice(out.findIndex((y) => y.id === mine[i - 1]?.id) + 1, 0, b); });
  return out;
}

// ---- Drawing what is on the page ----
const bits = (t) => t.split(/(<[^>]+>|\s+)/).filter((x) => x !== "");
/** What is different between two texts, as HTML with ins and del. By words, and tags are left alone. */
function compared(a, b) {
  const A = bits(a), B = bits(b), n = A.length, m = B.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, out = "", gone = [], come = [];
  const flush = () => { const wrap = (l, t) => { const s = l.join(""), body = s.trim(); return body && !/<\//.test(body) ? s.replace(body, () => `<${t}>${body}</${t}>`) : t === "ins" ? s : ""; }; if (gone.length || come.length) { const g = wrap(gone, "del"); out += g + (g && come.length && !/\s$/.test(g) ? " " : "") + wrap(come, "ins"); } gone = []; come = []; };
  while (i < n || j < m) { if (i < n && j < m && A[i] === B[j]) { if (/^\s+$/.test(A[i]) && (gone.length || come.length) && !(A[i + 1] === B[j + 1])) { gone.push(A[i]); come.push(B[j]); } else { flush(); out += B[j]; } i++; j++; } else if (j < m && (i === n || L[i][j + 1] >= L[i + 1][j])) come.push(B[j++]); else gone.push(A[i++]); }
  flush(); return out;
}
const numeric = (rows, c) => rows.length > 0 && rows.every((r) => /^[−-]?\$?[\d.,]+%?( \w+)?$/.test(r.t[c]));
const COLOR = (s) => s.replace(/("(?:[^"\n])*"|`[^`]*`)|(\/\/[^\n]*)|\b(import|export|from|const|return|new|await|if)\b/g, (x, q, c, k) => (q ? `<u>${q}</u>` : c ? `<i>${c}</i>` : `<b>${k}</b>`));

/** A written document. With what was there before it shows what is different. */
function drawText(state, before, by) {
  const old = before && new Map(before.map((b) => [b.id, b])), out = h("article", { class: `text ${before ? cls(by.who) : ""}` });
  let all = state;
  if (before) { all = [...state]; before.forEach((b, i) => { if (!state.some((x) => x.id === b.id)) { const prev = before.slice(0, i).findLast((x) => all.some((y) => y.id === x.id)); all.splice(all.findIndex((x) => x.id === prev?.id) + 1, 0, { ...b, dropped: true }); } }); }
  let list = null, kind = null;
  for (const b of all) {
    const mine = by?.of?.(b.id), was = old?.get(b.id), fresh = old && !was, mark = b.dropped ? "gone" : fresh ? "new" : "";
    const text = (t, o) => (was && !b.dropped && o !== t ? compared(o, t) : fresh && t ? `<ins>${t}</ins>` : t);
    const can = !before && view.at === null && !view.changes;
    const el = (tag, html, more = {}) => h(tag, { "data-id": b.id, class: `${mark} ${mine ? cls(mine.who) : ""}`, html, ...(can && { contentEditable: "true", spellcheck: false }), ...more });
    if (["li", "oi"].includes(b.k)) { if (kind !== b.k) out.append(list = h(b.k === "li" ? "ul" : "ol")); list.append(el("li", text(b.t, was?.t))); }
    else if (b.k === "th") { const rows = []; for (let i = all.indexOf(b) + 1; all[i]?.k === "tr"; i++) rows.push(all[i]); const n = b.t.map((_, c) => numeric(rows, c)); list = h("tbody"); list.n = n; out.append(h("table", {}, h("thead", {}, h("tr", { "data-id": b.id }, b.t.map((t, c) => h("th", { class: n[c] ? "n" : "" }, t)))), list)); }
    else if (b.k === "tr") list.append(h("tr", { "data-id": b.id, class: mark }, b.t.map((t, c) => h("td", { class: list.n?.[c] ? "n" : "", "data-cell": c, html: text(t, was?.t[c]), ...(can && { contentEditable: "true", spellcheck: false }) }))));
    else if (b.k === "pre") out.append(h("pre", { "data-id": b.id, class: mark, tabIndex: 0, html: COLOR(b.t) }));
    else out.append(el(b.k, text(b.t, was?.t), b.hint ? { class: "empty", "data-hint": b.hint } : {}));
    kind = b.k;
  }
  return out;
}
// Formulas: numbers, cells, + - * / ( ) and SUM. Enough for what is on the page.
function worth(rows, ref, seen = new Set()) {
  const c = ref.charCodeAt(0) - 65, r = +ref.slice(1) - 1, v = rows[r]?.[c];
  if (typeof v !== "string" || !v.startsWith("=")) return v === "" || v === undefined ? 0 : isNaN(+v) ? NaN : +v;
  if (seen.has(ref)) return NaN;
  const t = v.slice(1).match(/SUM\([A-Z]\d+:[A-Z]\d+\)|[A-Z]\d+|\d+\.?\d*|[-+*/()]/g) ?? [], next = new Set([...seen, ref]); let i = 0;
  const atom = () => { const x = t[i++]; if (x === "(") { const y = sum(); i++; return y; } if (x === "-") return -atom(); if (x?.startsWith("SUM")) { const [, a, m, , n] = /\(([A-Z])(\d+):([A-Z])(\d+)/.exec(x); let y = 0; for (let k = +m; k <= +n; k++) y += worth(rows, a + k, next); return y; } return /^[A-Z]/.test(x) ? worth(rows, x, next) : +x; };
  const times = () => { let y = atom(); while (t[i] === "*" || t[i] === "/") y = t[i++] === "*" ? y * atom() : y / atom(); return y; };
  const sum = () => { let y = times(); while (t[i] === "+" || t[i] === "-") y = t[i++] === "+" ? y + times() : y - times(); return y; };
  return sum();
}
function told(v, format) { if (v === "" || v === undefined) return ""; if (typeof v !== "number") return String(v); if (isNaN(v)) return "?"; if (format === "%") return `${Math.round(v * 1000) / 10}%`; const a = Math.abs(v), s = Number.isInteger(Math.round(a * 100) / 100) ? a.toFixed(0) : a.toFixed(2); return `${v < 0 ? "−" : ""}${format ?? ""}${format ? s : Math.round(a * 100) / 100}`; }
function drawCells(s, before, by, still) {
  const show = (r, c) => { const v = s.rows[r][c]; return told(typeof v === "string" && v.startsWith("=") ? worth(s.rows, "ABCDEFGH"[c] + (r + 1)) : v, s.cols[c][1]); };
  const bar = h("div", { class: "formula" }), n = (c) => c > 0;
  const say = (ref) => { const v = ref && s.rows[+ref.slice(1) - 1][ref.charCodeAt(0) - 65]; bar.replaceChildren(...(ref ? [h("b", {}, ref), h("code", {}, v === "" ? "" : String(v))] : [h("span", {}, "Pick a cell to see what is in it")])); };
  const go = (td, r, c) => page.querySelector(`[data-id="${"ABCDEFGH"[c]}${r + 1}"]`)?.focus();
  const type = (td, r, c, start) => {
    if (still) return;
    const input = h("input", { value: start ?? String(s.rows[r][c]), "aria-label": `Cell ${td.dataset.id}` }); let over = false;
    const done = (keep) => { if (over) return; over = true; const v = input.value.trim(), next = v !== "" && !isNaN(+v) ? +v : v; input.remove(); if (keep && next !== s.rows[r][c]) { const copy = structuredClone(s); copy.rows[r][c] = next; commit(YOU, `Changed ${s.rows[r][0]}, ${s.cols[c][0].toLowerCase()}`, [td.dataset.id], copy); redraw([td.dataset.id], YOU); } };
    input.addEventListener("keydown", (e) => { e.stopPropagation(); if (e.key === "Enter") { done(true); go(null, Math.min(r + 1, s.rows.length - 1), c); } if (e.key === "Tab") { e.preventDefault(); done(true); go(null, r, c + 1); } if (e.key === "Escape") { done(false); td.focus(); } });
    input.addEventListener("blur", () => done(true)); td.append(input); input.focus(); if (start === undefined) input.select();
  };
  say();
  return [bar, h("div", { class: `cells ${cls(by.who)}` }, h("table", {},
    h("thead", {}, h("tr", {}, h("th", { class: "at" }, h("span", { class: "sr" }, "Row")), s.cols.map(([t], c) => h("th", { class: n(c) ? "n" : "" }, h("small", {}, "ABCDEFGH"[c]), t)), h("th", { "aria-hidden": "true" }))),
    h("tbody", {}, s.rows.map((row, r) => h("tr", { class: /^=SUM/.test(row[5]) ? "sum" : "" }, h("td", { class: "at" }, r + 1), row.map((v, c) => { const ref = "ABCDEFGH"[c] + (r + 1); return h("td", { class: `${n(c) ? "n" : ""}${before && String(before.rows[r]?.[c]) !== String(v) ? " new" : ""}`, "data-id": ref, tabIndex: r + c ? -1 : 0, onfocus: () => say(ref), ondblclick: (e) => type(e.currentTarget, r, c),
      onkeydown: (e) => { const td = e.currentTarget, to = { ArrowDown: [r + 1, c], ArrowUp: [r - 1, c], ArrowRight: [r, c + 1], ArrowLeft: [r, c - 1] }[e.key]; if (e.target !== td) return; if (to) { e.preventDefault(); go(td, ...to); } else if (e.key === "Enter" || e.key === "F2") { e.preventDefault(); type(td, r, c); } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && /[\w=.-]/.test(e.key)) { e.preventDefault(); e.stopPropagation(); type(td, r, c, e.key); } } }, show(r, c)); }), h("td", { "aria-hidden": "true" }))))))];
}
const oneSlide = (s) => h("div", { class: "slide", "data-id": s.id }, h("div", { class: s.layout }, h("h2", {}, s.h), s.p && h("p", {}, s.p),
  s.cols && h("div", { class: "cols" }, s.cols.map(([t, items]) => h("div", {}, h("h3", {}, t), h("ul", {}, items.map((x) => h("li", {}, x)))))), s.rows && h("table", {}, h("tbody", {}, s.rows.map((r) => h("tr", {}, r.map((x) => h("td", {}, x))))))));
const drawSlides = (s) => h("div", { class: "deck" }, s.map((x, i) => h("section", { "aria-label": `Slide ${i + 1}` }, oneSlide(x), h("div", { class: "under" }, h("span", {}, i + 1), x.notes && h("p", {}, x.notes)))));
function drawFlow(s) {
  const down = phone.matches || (page.clientWidth || 900) < 560, w = down ? 280 : 960, tall = down ? 540 : 290, S = (t, a, ...c) => { const e = document.createElementNS("http://www.w3.org/2000/svg", t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); e.append(...c); return e; };
  const size = (n) => (n.kind === "diamond" ? [122, 64] : n.kind === "cylinder" ? [84, 50] : [Math.max(84, n.text.length * (down ? 6.6 : 7.1) + 30), 42]), at = (n) => (down ? n.down : n.across);
  const svg = S("svg", { viewBox: `0 0 ${w} ${tall}`, role: "img", "aria-label": "How an order moves: customer orders, in stock or baked tonight, packed, ready for pickup" }); if (down) svg.style.maxWidth = "360px";
  svg.append(S("defs", {}, S("marker", { id: "arrow", viewBox: "0 0 8 8", refX: 7, refY: 4, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, S("path", { class: "tip-of", d: "M0 .6 7.4 4 0 7.4z" }))));
  const labels = [];
  for (const [a, b, text, dash] of s.edges) {
    const A = s.nodes[a], B = s.nodes[b], [ax, ay] = at(A), [bx, by] = at(B), [aw, ah] = size(A), [bw, bh] = size(B); let p, l;
    if (down) { const x1 = ax, y1 = ay + ah / 2, x2 = bx, y2 = by - bh / 2 - 2, m = (y1 + y2) / 2; p = `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`; l = [(x1 + x2) / 2 + (text === "yes" ? 0 : 0), m]; }
    else { const x1 = ax + aw / 2, y1 = ay, x2 = bx - bw / 2 - 2, y2 = by, m = Math.max(34, (x2 - x1) / 2); p = `M${x1} ${y1}C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`; l = [(x1 + x2) / 2, (y1 + y2) / 2]; }
    svg.append(S("path", { class: "edge", d: p, "marker-end": "url(#arrow)", ...(dash && { "stroke-dasharray": "2 5" }) }));
    if (text) { const wide = text.length * 6.4 + 10; labels.push(S("rect", { class: "under-edge", x: l[0] - wide / 2, y: l[1] - 9, width: wide, height: 18 }), S("text", { class: "on-edge", x: l[0], y: l[1] }, text)); }
  }
  svg.append(...labels);
  for (const [id, n] of Object.entries(s.nodes)) { const [x, y] = at(n), [nw, nh] = size(n), l = x - nw / 2, t = y - nh / 2; svg.append(S("g", { "data-id": id, class: n.color ?? "" }, n.kind === "diamond" ? S("path", { class: "shape", "stroke-linejoin": "round", d: `M${x} ${t}L${x + nw / 2} ${y}L${x} ${y + nh / 2}L${l} ${y}z` }) : n.kind === "cylinder" ? S("g", {}, S("path", { class: "shape", d: `M${l} ${t + 6}v${nh - 12}c0 8 ${nw} 8 ${nw} 0v-${nh - 12}` }), S("ellipse", { class: "shape", cx: x, cy: t + 6, rx: nw / 2, ry: 6 })) : S("rect", { class: "shape", x: l, y: t, width: nw, height: nh, rx: n.kind === "round" ? nh / 2 : 8 }), S("text", { x, y: n.kind === "cylinder" ? y + 4 : y + 1 }, n.text))); }
  return h("div", { class: "flow" }, svg);
}
function drawTasks(s, before, by, still) {
  const change = (what, id, f) => { const copy = structuredClone(s); f(copy); commit(YOU, `Used the app: ${what}`, [id], copy); redraw([], YOU); };
  const left = s.filter((t) => !t.done).length, title = h("input", { class: "field", placeholder: "What needs doing", "aria-label": "What needs doing", required: true }), who = h("input", { class: "field who-field", placeholder: "Who", "aria-label": "Who" });
  return h("article", { class: `text tasks ${cls(by.who)}` }, h("h1", {}, view.doc.title), h("p", {}, left ? `${left} of ${s.length} still to do` : "All done"),
    h("ul", { style: "margin-top:18px" }, s.map((t, i) => h("li", { class: `${t.done ? "done" : ""}${before && before[i]?.done !== t.done ? " new" : ""}`, "data-id": t.id }, h("label", {}, h("input", { type: "checkbox", checked: t.done, disabled: still, onchange: () => change(`${t.done ? "opened" : "ticked off"} ${t.title}`, t.id, (c) => { c[i].done = !t.done; }) }), h("span", {}, t.title)), h("small", {}, t.who)))),
    !still && h("form", { onsubmit: (e) => { e.preventDefault(); change(`added ${title.value}`, "", (c) => c.push({ id: `k${Date.now()}`, title: title.value, who: who.value || "You", done: false })); page.querySelector(".tasks .field")?.focus(); } }, title, who, h("button", { class: "button" }, "Add")));
}
function drawPage({ state, before, by, still }) {
  const d = view.doc, kids = d.plain ? h("article", { class: "text" }, h("h1", {}, d.title), h("p", {}, d.plain)) : { html: () => drawText(state, before, by), sheet: () => drawCells(state, before, by, still), slides: () => drawSlides(state), diagram: () => drawFlow(state), app: () => (Array.isArray(state) ? drawTasks(state, before, by, still) : null) }[d.type]();
  const all = [kids].flat(); if (d.type === "sheet") { document.querySelector(".formula")?.remove(); page.before(all.shift()); }
  page.replaceChildren(h("div", { class: "paper" }, all)); page.firstChild.style.minHeight = d.type === "diagram" ? "100%" : ""; if (d.type === "diagram") page.firstChild.style.display = "grid";
  $("sheet").classList.remove("scrolled"); titled(); margin(); outline(state); reflow.disconnect(); const text = page.querySelector(".text"); if (text) reflow.observe(text);
}
/** Draws the page again where it is, and lets what is new show whose it is. */
function redraw(ids, by, from = -2) {
  const top = page?.scrollTop ?? 0, left = page?.scrollLeft ?? 0; drawPage({ state: now(), by, still: false }); page.firstChild.style.animation = "none"; page.scrollTo(left, top); shown = `${view.doc.name}@${view.draft}#${view.at}${view.changes}false`;
  const was = view.doc.type === "html" ? new Map(line().at(from)?.state.map((b) => [b.id, b.t])) : null;
  for (const id of ids) {
    const el = page.querySelector(`[data-id="${id}"]`), next = was && now().find((b) => b.id === id)?.t, old = was?.get(id); if (!el) continue; el.classList.add(...cls(by.who).split(" "));
    if (el.tagName === "TR") [...el.children].forEach((td, c) => { if (!old || old[c] !== next[c]) { td.innerHTML = `<ins class="fresh">${next[c]}</ins>`; setTimeout(() => { if (td.isConnected && document.activeElement !== td) td.innerHTML = next[c]; }, 2700); } });
    else if (was && old !== undefined && old !== next) { el.innerHTML = compared(old, next).replace(/<del>.*?<\/del> ?/g, "").replaceAll("<ins>", '<ins class="fresh">'); setTimeout(() => { if (el.isConnected && document.activeElement !== el) el.innerHTML = next; }, 2700); }
    else if (was && old === undefined && next && !next.includes?.("<ins")) { el.innerHTML = `<ins class="fresh">${next}</ins>`; setTimeout(() => { if (el.isConnected && document.activeElement !== el) el.innerHTML = next; }, 2700); }
    else el.classList.add("fresh");
  }
  draw();
}

// ---- Who was here ----
/** Beside each part, who changed it last, if that was in the last three days. Changes that lie under each other share a line. */
function margin() {
  const d = view.doc, text = page?.querySelector(".text"); text?.querySelectorAll(".by").forEach((b) => b.remove());
  if (d?.type !== "html" || !text || view.at !== null || view.state) return;
  const l = line(), who = new Map(); l.forEach((e, i) => { if (i && e.back === undefined && !e.undone) for (const id of e.ids) who.set(id, i); });
  if (view.writing) who.set(view.writing, l.push({ ...CLAUDE, what: "Changing it", ids: [], at: Date.now() }) - 1);
  let run = null; const runs = [];
  for (const el of text.querySelectorAll("[data-id]")) { const i = who.get(el.dataset.id), top = el.getBoundingClientRect().top - text.getBoundingClientRect().top, end = top + el.offsetHeight; if (i === undefined || Date.now() - since(l[i]) > 3 * 864e5) { run = null; continue; } if (run?.i === i) run.end = end; else runs.push(run = { i, top, end }); }
  for (const { i, top, end } of runs) { const e = l[i], days = (Date.now() - since(e)) / 864e5; text.append(h("button", { class: `by ${cls(e.who)}`, contentEditable: "false", style: `top:${top + 5}px;height:${end - top - 10}px;--left:${days < .15 ? 1 : (.75 - days * .2).toFixed(2)}`, "aria-label": `${e.who}, ${age(e, true)}: ${e.what}. Show this change`, "data-tip": `${e.who}, ${age(e, true)}`, onclick: () => { view.panel = "history"; look(i); if (view.at === null) draw(); } })); }
  if (view.writing) l.pop();
}

const reflow = new ResizeObserver(() => margin());

// ---- Where one is in a long one ----
let marks = [];
function outline(state) {
  document.querySelector(".outline")?.remove(); marks = [];
  if (view.doc.type !== "html" || !Array.isArray(state)) return;
  const heads = [...page.querySelectorAll("h2")].filter((x) => x.textContent); if (heads.length < 3) return;
  const list = h("ol", {}, heads.map((x) => { const b = h("button", { type: "button", onclick: () => page.scrollTo({ top: x.offsetTop - 28, behavior: calm.matches ? "auto" : "smooth" }) }, h("i"), h("span", {}, x.textContent)); b.setAttribute("aria-label", x.textContent); marks.push([x, b]); return h("li", {}, b); }));
  $("sheet").append(h("nav", { class: "outline", "aria-label": "In this document" }, list)); mark(); fitOutline();
}
function mark() { if (!marks.length) return; const end = page.scrollTop + page.clientHeight >= page.scrollHeight - 4; let on = 0; marks.forEach(([x], i) => { if (x.offsetTop < page.scrollTop + 120) on = i; }); if (end && page.scrollTop > 0) on = marks.length - 1; marks.forEach(([, b], i) => { b.classList.toggle("on", i === on); if (i === on) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); }); }
const room = () => { const W = document.documentElement.clientWidth; return phone.matches ? W : W - (view.folded || (W <= 1080 && view.panel) ? 8 : 248) - (view.panel ? 368 : 8); };
function fitOutline() { const o = document.querySelector(".outline"); if (o) o.hidden = room() < 840 || page.scrollHeight < page.clientHeight * 1.15; }

// ---- Typing in it ----
document.addEventListener("focusin", (e) => { const el = e.target.closest?.(".text [contenteditable]"); if (el && el.before === undefined) el.before = el.innerHTML; });
document.addEventListener("focusout", (e) => { const el = e.target.closest?.(".text [contenteditable]"); if (el) keepTyped(el); });
/** Only what a text may hold: no styles, no other tags. */
const clean = (el) => { const walk = (n) => [...n.childNodes].map((c) => (c.nodeType === 3 ? c.data.replaceAll("&", "&amp;").replaceAll("<", "&lt;") : ({ STRONG: "strong", B: "strong", EM: "em", I: "em", CODE: "code" })[c.tagName] ? `<${({ STRONG: "strong", B: "strong", EM: "em", I: "em", CODE: "code" })[c.tagName]}>${walk(c)}</${({ STRONG: "strong", B: "strong", EM: "em", I: "em", CODE: "code" })[c.tagName]}>` : walk(c))).join(""); return walk(el).replace(/\u00a0/g, " ").trim(); };
const short = (t) => { const w = t.trim().split(/\s+/); return (/^[^:]{2,24}:/.exec(t)?.[0].slice(0, -1) ?? w.slice(0, 4).join(" ")) + (w.length > 4 && !/^[^:]{2,24}:/.test(t) ? "…" : ""); };
function keepTyped(el) {
  const was = el.before; el.before = undefined; if (was === undefined || was === el.innerHTML || el.closest(".busying") || !el.isConnected) return;
  const id = el.closest("[data-id]").dataset.id, cell = el.dataset.cell, text = clean(el), state = now().map((b) => (b.id !== id ? b : { ...b, t: cell === undefined ? text : b.t.map((t, c) => (c === +cell ? text : t)) }));
  if (JSON.stringify(state) === JSON.stringify(now())) return;
  if (id === "title" && !view.draft) view.doc.title = el.textContent.trim() || "Untitled";
  const l = line().at(-1); if (l.who === "You" && l.typed === id && Date.now() - l.at < 60000) Object.assign(l, { state, at: Date.now(), what: `Typed in “${short(el.textContent)}”` }); else commit(YOU, `Typed in “${short(el.textContent)}”`, [id], state, { typed: id });
  draw(); margin();
}
document.addEventListener("keydown", (e) => {
  const el = e.target.closest?.(".text [contenteditable]"); if (!el) return;
  if (e.key === "Escape") { el.blur(); return; }
  if (e.key !== "Enter" || e.shiftKey) return; e.preventDefault();
  const id = el.closest("[data-id]").dataset.id, at = now().findIndex((b) => b.id === id), b = now()[at]; if (!["p", "li", "oi", "h1", "h2", "h3"].includes(b.k)) { el.blur(); return; }
  keepTyped(el); const next = { id: `n${Date.now()}`, k: ["li", "oi"].includes(b.k) ? b.k : "p", t: "" }, state = [...now()]; state.splice(at + 1, 0, next); commit(YOU, "Started a new line", [next.id], state, { typed: next.id }); redraw([], YOU); page.querySelector(`[data-id="${next.id}"]`)?.focus();
});
document.addEventListener("paste", (e) => { if (e.target.closest?.(".text [contenteditable]")) { e.preventDefault(); document.execCommand("insertText", false, e.clipboardData.getData("text/plain").replace(/\s+/g, " ")); } });

// ---- Undo, versions, drafts ----
const isMine = (e) => e.who === "You" || e.for === "you";
const lastMine = () => { if (!view.doc || view.state) return -1 > 0; const l = line(); for (let i = l.length - 1; i > 0; i--) if (isMine(l[i]) && !l[i].undone && l[i].back === undefined) return l[i]; return null; };
function undo(e, which = lastMine()) {
  if (!which) return; const l = line(), i = l.indexOf(which), prev = l[i - 1].state; let state;
  // Only what that change touched goes back. What others did after it stays.
  if (view.doc.type === "html") { const was = new Map(prev.map((b) => [b.id, b])), had = new Map(which.state.map((b) => [b.id, b])); state = now().filter((b) => was.has(b.id) || !had.has(b.id)).map((b) => (was.has(b.id) && had.has(b.id) && JSON.stringify(was.get(b.id)) !== JSON.stringify(had.get(b.id)) ? was.get(b.id) : b)); prev.forEach((b, n) => { if (!had.has(b.id) && !state.some((x) => x.id === b.id)) state.splice(state.findIndex((x) => x.id === prev[n - 1]?.id) + 1, 0, b); }); }
  else state = prev;
  which.undone = true; commit(YOU, `Took back: ${which.what}`, which.ids, state, { back: which.what }); const t = state.find?.((b) => b.id === "title")?.t; if (t && !view.draft) view.doc.title = t;
  redraw(which.ids, YOU); toast(`Took back “${which.what}”`);
}
function look(i) { view.at = i === line().length - 1 ? null : i; view.changes = false; if (phone.matches) view.panel = null; draw(true); document.querySelector('.time[aria-current="true"]')?.focus({ preventScroll: true }); }
function restore() { const e = line()[view.at]; view.at = null; commit(YOU, `Went back to ${day(e).toLowerCase()}, ${clock(e)}`, e.ids, e.state); draw(true); toast("Restored. The version before it is still in the history."); }
function compare() { view.changes = !view.changes; draw(true); }
function newDraft() { const d = view.doc; pick({ hint: "Name the draft", empty: "Letters, numbers and hyphens", list: (q) => { const name = q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); return name && !d.drafts[name] ? [{ say: `Make the draft “${name}”`, icon: "branch", run: () => { d.drafts[name] = { base: last(d).state, history: [{ ...YOU, what: "Made this draft", ids: [], state: last(d).state, at: Date.now() }] }; open(d, name); toast("This is a copy to work on. Nothing is in Main until you merge it."); } }] : name ? [{ say: `Open the draft “${name}”`, icon: "branch", run: () => open(d, name) }] : []; } }); }
function merge() {
  const d = view.doc, name = view.draft, x = d.drafts[name], base = new Map(x.base.map?.((b) => [b.id, b]) ?? []), same = (a, b) => JSON.stringify(a?.t) === JSON.stringify(b?.t), main = last(d).state, mine = x.history.at(-1).state;
  if (d.type !== "html") { commitMain(mine); return; }
  const M = new Map(main.map((b) => [b.id, b])), D = new Map(mine.map((b) => [b.id, b])), clash = [], ids = []; let edited = 0, added = 0, dropped = 0;
  for (const b of mine) { const o = base.get(b.id), m = M.get(b.id); if (!o) added++, ids.push(b.id); else if (!same(o, b)) { if (m && !same(o, m) && !same(m, b)) clash.push(b.id); else edited++, ids.push(b.id); } } for (const b of x.base) if (!D.has(b.id) && M.has(b.id)) dropped++;
  const only = (a, b) => compared(a, b).replace(/<del>.*?<\/del> ?/g, "");
  const choice = {}, sums = [edited && `${edited} edited`, added && `${added} added`, dropped && `${dropped} removed`].filter(Boolean).join(", ");
  const go = h("button", { class: "button main big", disabled: clash.length > 0, onclick: () => { let out = main.filter((b) => D.has(b.id) || !base.has(b.id)).map((b) => { const o = base.get(b.id), n = D.get(b.id); return clash.includes(b.id) ? (choice[b.id] === "draft" ? n : b) : o && n && !same(o, n) ? n : b; }); mine.forEach((b, i) => { if (!base.has(b.id)) out.splice(out.findIndex((y) => y.id === mine[i - 1]?.id) + 1, 0, b); }); box.close(); commitMain(out, [...ids, ...clash.filter((c) => choice[c] === "draft")]); } }, "Merge");
  const box = dialog("Merge into Main", h("div", { class: "form" }, h("h2", {}, `Merge ${name} into Main`), h("p", {}, sums ? `${sums[0].toUpperCase()}${sums.slice(1)} without a problem.` : "The draft changes nothing."), clash.map((id) => { const say = (b, side, t) => h("label", {}, h("input", { type: "radio", name: id, onchange: () => { choice[id] = side; go.disabled = clash.some((c) => !choice[c]); } }), h("span", {}, h("b", {}, t), h("span", { html: b.t }))); return h("div", { class: "sides", role: "group", "aria-label": "Both rewrote this" }, h("p", {}, "Both rewrote this. Which one stays?"), say({ t: only(D.get(id).t, M.get(id).t) }, "main", "Main"), say({ t: only(M.get(id).t, D.get(id).t) }, "draft", name)); }), h("div", { class: "ends" }, h("span", { class: "space" }), h("button", { class: "button big", onclick: () => box.close() }, "Cancel"), go)));
  function commitMain(state, touched = []) { delete d.drafts[name]; Object.assign(view, { draft: null, at: null, changes: false }); commit(YOU, `Merged the draft ${name}`, touched, state); draw(true); redraw(touched, YOU); toast("Merged"); }
}
function remove() {
  const d = view.doc, name = view.draft, box = dialog("Delete", h("div", { class: "form" }, h("h2", {}, name ? `Delete the draft ${name}?` : `Delete ${d.title}?`), h("p", {}, "It disappears for everybody. For 30 days it can be brought back."), h("div", { class: "ends" }, h("span", { class: "space" }), h("button", { class: "button big", autofocus: true, onclick: () => box.close() }, "Cancel"), h("button", { class: "button big bad", onclick: () => {
    box.close(); if (name) { const kept = d.drafts[name]; delete d.drafts[name]; open(d); toast("Draft deleted", "Bring it back", () => { d.drafts[name] = kept; open(d, name); }); return; }
    const at = docs.indexOf(d); docs.splice(at, 1); if (docs.length) open(docs[Math.min(at, docs.length - 1)]); else { view.doc = null; state("empty"); } toast(`${d.title} deleted`, "Bring it back", () => { docs.splice(at, 0, d); open(d); }); } }, "Delete"))));
}
function move(d) { const all = [...new Set(docs.map((x) => x.folder).filter(Boolean))].sort(); pick({ hint: `Move “${d.title}” to`, list: (q) => { const to = (f) => () => { d.folder = f; shut.delete(f); draw(); toast(`Moved to ${f ? f.replaceAll("/", " / ") : "the top"}`); }, clean = q.split("/").map((p) => p.trim()).filter(Boolean).join("/"); return [...all.filter((f) => f.toLowerCase().includes(q.toLowerCase())).map((f) => ({ say: f.replaceAll("/", " / "), icon: "folder", note: f === d.folder ? "It is here" : "", run: to(f) })), !q && d.folder && { say: "The top, in no folder", icon: "nofolder", run: to("") }, clean && !all.includes(clean) && { say: `Make the folder “${clean}”`, icon: "newfolder", run: to(clean) }].filter(Boolean); } }); }
function makeNew(folder = view.doc?.folder?.split("/")[0] ?? "") {
  let kind = "html"; const about = h("p", {}, `${TYPES.html.about}.`), title = h("input", { class: "big-field", placeholder: "Untitled", "aria-label": "Title", autocomplete: "off", autofocus: true });
  const make = (ask) => { const name = `new-${Date.now()}`, t = title.value.trim() || "Untitled"; const state = { html: [{ id: "title", k: "h1", t: t.replaceAll("<", "&lt;") }, { id: "first", k: "p", t: "", hint: "Write here, or ask for a first version below" }], sheet: { cols: [["A"], ["B"], ["C"], ["D"], ["E"], ["F"]], rows: Array.from({ length: 12 }, () => ["", "", "", "", "", ""]) }, slides: [{ id: "s1", layout: "title", h: t, p: "" }], diagram: { nodes: { start: { text: t, kind: "round", across: [480, 145], down: [140, 270] } }, edges: [] }, app: [] }[kind]; const d = { name, type: kind, title: t, folder, drafts: {}, here: [], talk: [], said: new Set(), asks: [], history: [{ ...YOU, what: "Created it", ids: [], state, at: Date.now() }] }; docs.push(d); shut.delete(folder); view.state = null; box.close(); open(d); if (ask) { view.panel = "chat"; draw(); send(`Make a first version of “${t}”`); } else page.querySelector(".text p[contenteditable]")?.focus(); };
  const box = dialog("New document", h("form", { class: "form wide", onsubmit: (e) => { e.preventDefault(); make(false); } }, title, h("div", { class: "kinds", role: "radiogroup", "aria-label": "Kind" }, Object.entries(TYPES).map(([k, t]) => h("label", {}, h("input", { type: "radio", name: "kind", value: k, checked: k === kind, onchange: () => { kind = k; about.textContent = `${t.about}.`; } }), icon(t.icon), t.label))), about,
    h("div", { class: "ends" }, h("span", { style: "color:var(--ink-3)" }, folder ? `In ${folder}` : "In no folder"), h("span", { class: "space" }), h("button", { type: "button", class: "button big", onclick: () => make(true) }, "Ask Claude to fill it"), h("button", { class: "button main big" }, "Create"))));
}
function present() {
  const all = view.draft ? now() : (line()[view.at ?? line().length - 1]).state; let i = 0; const box = h("dialog", { class: "show", "aria-label": view.doc.title });
  const put = () => box.replaceChildren(oneSlide(all[i]), h("span", { class: "count", "aria-live": "polite" }, `${i + 1} / ${all.length}`)), step = (n) => { const to = Math.max(0, Math.min(all.length - 1, i + n)); if (to !== i) { i = to; put(); } };
  box.addEventListener("keydown", (e) => { const n = { ArrowRight: 1, ArrowDown: 1, " ": 1, Enter: 1, PageDown: 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key]; if (n) { e.preventDefault(); step(n); } e.stopPropagation(); }); box.addEventListener("click", (e) => step(e.clientX < innerWidth / 3 ? -1 : 1)); box.addEventListener("close", () => { box.remove(); if (document.fullscreenElement) document.exitFullscreen(); });
  put(); document.body.append(box); box.showModal(); box.requestFullscreen?.().catch(() => {}); document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && box.open) box.close(); }, { once: false, signal: AbortSignal.timeout(3600000) }); if (phone.matches) toast("Tap to go on, swipe back to stop");
}

// ---- Beside the sheet: chat and history ----
function drawBeside() {
  const el = $("beside"), p = view.state === "empty" ? null : view.panel, was = el.hidden ? null : el.dataset.p; document.querySelector(".shade")?.remove();
  el.hidden = !p; if (!p) { el.replaceChildren(); return; } if (phone.matches && p === "history") el.before(h("button", { class: "shade", "aria-label": "Close", tabIndex: -1, onclick: close }));
  el.dataset.p = p; const kept = was === p ? el.querySelector(".times")?.scrollTop : 0;
  const tab = (k, t) => h("button", { role: "tab", "aria-selected": String(p === k), tabIndex: p === k ? 0 : -1, onclick: () => { if (p !== k) panel(k); }, onkeydown: (e) => { if (["ArrowLeft", "ArrowRight"].includes(e.key)) { panel(k === "chat" ? "history" : "chat"); el.querySelector('[aria-selected="true"]').focus(); } } }, t);
  el.replaceChildren(h("header", {}, h("div", { class: "tabs", role: "tablist" }, tab("chat", "Chat"), tab("history", "History")), tool("close", "Close", close, { keys: "Esc" })), p === "chat" ? drawTalk() : drawTimes());
  if (kept) el.querySelector(".times").scrollTop = kept; const log = el.querySelector(".log"); if (log) log.scrollTop = log.scrollHeight; if (was) el.style.animation = "none"; else el.style.animation = "";
}
function drawTimes() {
  const l = line(), on = view.at ?? l.length - 1; let d = null; const out = h("div", { class: "times" });
  [...l].map((e, i) => [e, i]).reverse().forEach(([e, i]) => { if (day(e) !== d) out.append(h("h3", {}, d = day(e))); out.append(h("button", { class: "time", "aria-current": String(i === on), onclick: () => look(i) }, face(e), h("b", {}, e.who, e.for && h("span", { class: "for" }, ` for ${e.for}`)), h("small", {}, clock(e)), h("span", { class: "what" }, e.what))); });
  out.addEventListener("keydown", (e) => { const n = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!n) return; e.preventDefault(); const all = [...out.querySelectorAll(".time")], i = all.findIndex((b) => b.getAttribute("aria-current") === "true"); all[i + n]?.click(); });
  return out;
}
function drawTalk() {
  const d = view.doc, left = view.draft ? [] : d.asks.filter((a) => !d.said.has(a.say));
  const asks = view.busy ? null : left.length > 0 && h("div", { class: "asks" }, h("p", { class: "asks-label" }, "On this page it can do"), left.map((a) => h("button", { onclick: () => send(a.say) }, a.say)));
  return h("div", { class: "log", role: "log", "aria-label": "Messages" }, d.talk.length ? null : h("div", { class: "hello" }, agent("idle", "who claude alive"), "Claude changes the document while you watch, and Undo takes it back."), d.talk.map((m) => m.el ?? say(m)), asks);
}
function say(m) {
  if (m.from === "you") return h("div", { class: "mine" }, m.quote && h("q", {}, `“${m.quote.length > 90 ? `${m.quote.slice(0, 90)}…` : m.quote}”`), m.text);
  if (m.doing) return h("div", { class: "doing who claude", role: "status" }, agent(m.state), m.doing);
  return h("div", { class: "says" }, m.text && h("p", { class: "theirs" }, m.text), m.did && h("div", { class: `did who claude${m.did.undone ? " undone" : ""}` }, icon("pencil"), h("span", {}, m.did.what), h("button", { class: "button plain", onclick: () => { const el = page.querySelector(`[data-id="${m.did.ids[0]}"]`); if (phone.matches) close(); el?.scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" }); redraw(m.did.ids, CLAUDE, Math.max(0, line().indexOf(m.did) - 1)); } }, "Show"), !m.did.undone && h("button", { class: "button plain", onclick: () => undo(null, m.did) }, "Undo")));
}
let turnOf = 0;
async function send(text) {
  const d = view.doc, ask = !view.draft && d.asks.find((a) => a.say === text), mine = ++turnOf; if (view.busy || !text.trim()) return;
  d.talk.push({ from: "you", text, quote: view.quote?.text }); setQuote(null); const doing = { from: "claude", state: "thinking", doing: `Reading ${d.title}` }; d.talk.push(doing); view.busy = ask ? d : { }; view.doing = "thinking"; draw();
  await wait(700); const stop = () => mine !== turnOf; if (stop()) return finish("Stopped.");
  if (!ask) return finish(d.asks.length && !view.draft ? "There is no agent behind this page, so I can only do what is offered below. In Artifacts I would do this now." : "There is no agent behind this page, so nothing happens here. In Artifacts I would do this now.");
  doing.doing = "Changing it"; doing.state = view.doing = "writing"; if (view.doc === d) { drawSheet(); drawBeside(); if (view.panel !== "chat") drawDock(); }
  const at = d.history.at(-1).state, state = ask.state ? ask.state(structuredClone(at)) : at.flatMap((b) => [ask.set?.[b.id] === undefined ? b : { ...b, t: typeof ask.set[b.id] === "function" ? ask.set[b.id](b.t) : ask.set[b.id] }, ...(ask.after?.[b.id] ?? [])]), ids = ask.ids ?? [...Object.keys(ask.set ?? {}), ...Object.values(ask.after ?? {}).flat().map((b) => b.id)];
  if (view.doc === d && !view.draft && view.at === null) await write(d, at, state, ids, stop); view.writing = null; if (stop()) { if (view.doc === d) redraw([], YOU); return finish("Stopped. Nothing was changed."); }
  const e = { ...CLAUDE, what: ask.what, ids, state, at: Date.now() }; d.history.push(e); d.said.add(ask.say); view.busy = null; if (view.doc === d && !view.draft && view.at === null) redraw(ids, CLAUDE); doing.state = "done"; doing.doing = "Done"; if (view.doc === d) drawBeside(); await wait(750); finish(ask.reply, e);
  function finish(reply, did) { d.talk.splice(d.talk.indexOf(doing), 1, { from: "claude", text: reply, did }); view.busy = null; draw(); if (did && view.doc === d && phone.matches) reveal(page.querySelector(`[data-id="${did.ids[0]}"]`)); if (view.panel !== "chat" && did && view.doc === d) toast(did.what, "Undo", () => undo(null, did)); }
}
/** Brings a part to where one can see it: on a phone that ends where the chat begins. */
function reveal(el) {
  const box = el?.getBoundingClientRect(), p = page.getBoundingClientRect(), end = phone.matches && view.panel ? $("beside").getBoundingClientRect().top - 16 : p.bottom - 120; if (!box || (box.top > p.top + 24 && box.bottom < end)) return false;
  page.scrollTo({ top: page.scrollTop + box.top - p.top - Math.max(24, (end - p.top - box.height) * .45), behavior: calm.matches ? "auto" : "smooth" }); return true;
}
/** Claude's hand in a written document: the pen goes to the place, takes out what goes and writes what comes, word by word. */
async function write(d, from, to, ids, stop) {
  if (d.type !== "html" || calm.matches) { await wait(500); return; }
  for (const id of ids) {
    const a = from.find((b) => b.id === id), b = to.find((x) => x.id === id); let el = page.querySelector(`[data-id="${id}"]`), old = "", text = "";
    if (!a) { const prev = page.querySelector(`[data-id="${to[to.indexOf(b) - 1].id}"]`); el = h(prev.tagName, { "data-id": id }); prev.after(el); text = b.t; }
    else if (Array.isArray(b.t)) { const c = b.t.findIndex((t, i) => t !== a.t[i]); el = el.children[c]; [old, text] = [a.t[c], b.t[c]]; } else [old, text] = [a.t, b.t];
    if (!el) continue; view.writing = id; el.classList.add("who", "claude", "busying"); margin(); el.contentEditable = "false"; if (reveal(el)) await wait(350);
    const A = bits(old), B = bits(text); let s = 0, e = 0; while (s < A.length && A[s] === B[s] && s < B.length) s++; while (e < A.length - s && e < B.length - s && A.at(-1 - e) === B.at(-1 - e)) e++;
    const fitPen = () => { const pen = el.querySelector(".pen"); pen?.classList.toggle("late", pen.getBoundingClientRect().right > page.getBoundingClientRect().right - 60); };
    const put = (mid) => { el.innerHTML = `${B.slice(0, s).join("")}${mid ? `<ins>${mid}</ins>` : ""}<span class="pen" data-name="Claude"></span>${e ? B.slice(-e).join("") : ""}`; fitPen(); };
    el.innerHTML = `${A.slice(0, s).join("")}<span class="pen" data-name="Claude"></span>${A.slice(s).join("")}`; fitPen(el); await wait(620); let mid = A.slice(s, A.length - e);
    while (mid.length) { if (stop()) return; mid.pop(); put(mid.join("")); await wait(28); } for (let i = 1; i <= B.length - s - e; i++) { if (stop()) return; put(B.slice(s, s + i).join("")); await wait(46); } await wait(520);
  }
}

// ---- The dock ----
function drawDock() {
  const el = $("dock"), d = view.doc, chat = view.panel === "chat", words = el.querySelector("textarea"), typed = words?.value ?? view.typed ?? "", focused = document.activeElement === words && words;
  document.body.classList.toggle("away", !d || ["empty", "loading"].includes(view.state) || (phone.matches && view.panel === "history"));
  if (view.at !== null) { const e = line()[view.at]; el.replaceChildren(h("div", { class: "then" }, face(e), h("span", {}, phone.matches ? day(e) : `${day(e)}, ${clock(e)}`), h("button", { class: "button plain", onclick: () => look(line().length - 1) }, "Back to now"), h("button", { class: "button main", onclick: restore }, "Restore"))); }
  else if (view.draft && !chat) el.replaceChildren(h("div", { class: "then" }, icon("branch"), h("span", { style: "margin-inline-start:4px" }, "Draft"), h("button", { class: "button plain", onclick: () => panel("chat") }, "Ask"), h("button", { class: "button plain", "aria-pressed": String(view.changes), onclick: compare }, "Changes"), h("button", { class: "button main", onclick: merge }, "Merge…")));
  else if (!chat) el.replaceChildren(h("button", { class: "ask", onclick: () => { panel("chat"); focusWords(); } }, agent(view.busy === d ? view.doing : view.state === "offline" ? "asleep" : "idle", "who claude alive"), h("span", {}, view.busy === d ? "Claude is changing it" : "Ask for a change"), h("kbd", { class: "desk" }, `${CMD}J`)));
  else {
    const area = h("textarea", { rows: 1, placeholder: "What should change?", "aria-label": "Message to Claude", value: typed, oninput: () => { view.typed = area.value; go.disabled = !area.value.trim(); }, onkeydown: (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); go.click(); } } });
    const go = view.busy ? h("button", { type: "button", class: "send", "aria-label": "Stop", "data-tip": "Stop", onclick: () => { turnOf++; } }, icon("stop")) : h("button", { class: "send", "aria-label": "Send", disabled: !typed.trim() }, icon("send")), q = view.quote;
    el.replaceChildren(h("form", { class: "write", onsubmit: (e) => { e.preventDefault(); const t = area.value; if (!t.trim() || view.busy) return; view.typed = area.value = ""; send(t); focusWords(); } }, area, h("div", { class: "foot" }, h("span", { class: `about${q ? " quoted" : ""}` }, icon(q ? "quote" : TYPES[d.type].icon), h("span", {}, q ? q.text : d.title), q && tool("close", "Leave it out", () => { setQuote(null); drawDock(); focusWords(); })), h("span", { class: "space" }), go)));
    if (focused) { area.focus(); area.setSelectionRange(typed.length, typed.length); }
  }
  place();
}
const focusWords = () => $("dock").querySelector("textarea")?.focus({ preventScroll: true });
/** The dock is one thing in two places, so it moves there instead of going away and coming back. */
function place() {
  fitOutline(); const el = $("dock"), chat = view.panel === "chat", W = document.documentElement.clientWidth, narrow = phone.matches, over = W <= 1080 && view.panel; const l = narrow ? 0 : view.folded || over ? 8 : 248, r = narrow ? 0 : view.panel ? 368 : 8;
  const wide = narrow ? W - 32 : view.at !== null ? 420 : view.draft ? 372 : 340, free = W - l - r, width = chat ? (narrow ? W - 24 : 344) : Math.min(wide, free - 32);
  Object.assign(el.style, { width: `${width}px`, left: `${chat ? (narrow ? 12 : W - 368 + 12) : l + (free - width) / 2}px`, bottom: narrow ? "" : chat ? "12px" : "24px" });
  $("toast").style.bottom = !narrow && !chat && free < 980 ? "80px" : ""; $("beside").style.paddingBottom = chat ? `${el.offsetHeight + (narrow ? 28 : 16)}px` : ""; const log = document.querySelector(".log"); if (log) log.scrollTop = log.scrollHeight;
}
new ResizeObserver(() => { if (view.panel === "chat") $("beside").style.paddingBottom = `${$("dock").offsetHeight + (phone.matches ? 28 : 16)}px`; }).observe($("dock"));

// ---- What is selected goes along with a question ----
const over = h("div", { class: "over", popover: "manual" }, h("button", { class: "button", onpointerdown: (e) => e.preventDefault(), onclick: () => askAbout() }, agent("idle", "who claude"), "Ask for a change", h("kbd", { class: "desk" }, `${CMD}J`)));
document.body.append(over);
const closeOver = () => { if (over.matches(":popover-open")) over.hidePopover(); };
function setQuote(q) { view.quote = q; if (globalThis.CSS?.highlights) { CSS.highlights.delete("asked"); if (q?.range) CSS.highlights.set("asked", new Highlight(q.range)); } }
const picked = () => { const s = getSelection(); if (!s.rangeCount || s.isCollapsed || !page?.contains(s.anchorNode) || !page.contains(s.focusNode) || view.at !== null || view.changes) return null; const text = s.toString().replace(/\s+/g, " ").trim(); return text ? { text, range: s.getRangeAt(0).cloneRange() } : null; };
function askAbout() { const q = picked(); closeOver(); if (q) { setQuote(q); getSelection().removeAllRanges(); } if (view.panel !== "chat") panel("chat"); else drawDock(); focusWords(); }
let overTimer = 0; const offerOver = () => { clearTimeout(overTimer); overTimer = setTimeout(() => { const q = picked(); if (!q) return closeOver(); const r = q.range.getBoundingClientRect(); if (!over.matches(":popover-open")) over.showPopover(); const w = over.offsetWidth, below = r.top < 110 || matchMedia("(pointer: coarse)").matches; over.style.left = `${Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2))}px`; over.style.top = `${below ? r.bottom + 10 : r.top - over.offsetHeight - 8}px`; }, 160); };
document.addEventListener("pointerup", offerOver); document.addEventListener("keyup", (e) => { if (e.shiftKey || e.key === "Shift") offerOver(); }); document.addEventListener("selectionchange", () => { if (getSelection().isCollapsed) closeOver(); });

// ---- Menus, dialogs, search ----
function menu(from, items, side) {
  if (from.getAttribute("aria-expanded") === "true") return; const el = h("div", { class: "menu", popover: "auto", role: "menu" }, items.map((i) => (i === "-" ? h("hr") : typeof i === "string" ? h("p", {}, i) : h("button", { role: "menuitem", tabIndex: -1, class: i.bad ? "bad-text" : "", onclick: () => { el.hidePopover(); i.run(); } }, icon(i.icon), h("span", {}, i.say), i.note && h("small", {}, i.note), i.tick !== undefined && (i.tick ? icon("check", "icon tick") : h("span", { style: "flex:none;width:14px" }))))));
  hush(); document.body.append(el); const r = from.getBoundingClientRect(); el.showPopover(); const w = el.offsetWidth, t = el.offsetHeight, right = r.left + w > innerWidth - 8; el.style.left = `${Math.max(8, right ? r.right - w : r.left)}px`; el.style.top = side === "top" || r.bottom + t + 8 > innerHeight ? `${Math.max(8, r.top - t - 6)}px` : `${r.bottom + 6}px`; el.style.setProperty("--from", `${side === "top" ? "bottom" : "top"} ${right ? "right" : "left"}`);
  from.setAttribute("aria-expanded", "true"); const all = [...el.querySelectorAll("button")]; all[0]?.focus({ focusVisible: false });
  el.addEventListener("keydown", (e) => { const i = all.indexOf(document.activeElement), to = { ArrowDown: all[(i + 1) % all.length], ArrowUp: all.at(i - 1), Home: all[0], End: all.at(-1) }[e.key]; e.stopPropagation(); if (to) { e.preventDefault(); to.focus(); } else if (e.key === "Tab") el.hidePopover(); else if (e.key.length === 1) all.find((b) => b.textContent.toLowerCase().startsWith(e.key.toLowerCase()))?.focus(); });
  el.addEventListener("toggle", (e) => { if (e.newState === "closed") { from.removeAttribute("aria-expanded"); if (!document.activeElement || document.activeElement === document.body || el.contains(document.activeElement)) (from.isConnected ? from : [...document.querySelectorAll("[data-tip]")].find((b) => b.dataset.tip === from.dataset.tip))?.focus({ preventScroll: true }); el.remove(); } });
}
function dialog(label, body) { const el = h("dialog", { class: "box", "aria-label": label }, body); hush(); closeOver(); document.body.append(el); el.addEventListener("click", (e) => { if (e.target === el) el.close(); }); el.addEventListener("keydown", (e) => e.stopPropagation()); el.addEventListener("close", () => el.remove()); el.showModal(); return el; }
/** One field and what matches it. It finds documents, moves them, and names drafts. */
function pick({ hint, list, empty = "Nothing matches" }) {
  let at = 0, items = []; const hits = h("div", { class: "hits", role: "listbox", id: "hits", "aria-label": hint }), field = h("input", { class: "find", placeholder: hint, "aria-label": hint, role: "combobox", "aria-expanded": "true", "aria-controls": "hits", autocomplete: "off", spellcheck: false, autofocus: true });
  const on = (i) => { at = i; [...hits.querySelectorAll(".hit")].forEach((b, n) => { b.setAttribute("aria-selected", String(n === i)); if (n === i) { b.scrollIntoView({ block: "nearest" }); field.setAttribute("aria-activedescendant", b.id); } }); };
  const bold = (t) => { const q = field.value.trim(), i = q ? t.toLowerCase().indexOf(q.toLowerCase()) : -1; return i < 0 ? [t] : [t.slice(0, i), h("mark", {}, t.slice(i, i + q.length)), t.slice(i + q.length)]; };
  const fill = () => { const all = list(field.value.trim()); items = all.filter((i) => typeof i !== "string"); let n = -1; hits.replaceChildren(...(items.length ? all.map((i) => { if (typeof i === "string") return h("p", {}, i); const k = ++n; return h("button", { class: "hit", id: `hit${k}`, role: "option", tabIndex: -1, onpointermove: () => { if (at !== k) on(k); }, onclick: () => { box.close(); i.run(); } }, icon(i.icon), h("span", {}, bold(i.say)), i.note && h("small", {}, bold(i.note)), i.keys ? h("kbd", {}, i.keys) : h("kbd", { class: "go desk" }, "↵")); }) : [h("p", { class: "none" }, empty)])); on(0); };
  field.addEventListener("input", fill); field.addEventListener("keydown", (e) => { const n = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (n && items.length) { e.preventDefault(); on((at + n + items.length) % items.length); } else if (e.key === "Enter" && items[at]) { e.preventDefault(); box.close(); items[at].run(); } });
  const box = dialog(hint, h("div", { style: "display:contents" }, h("label", { class: "finds" }, icon(hint.startsWith("Move") ? "folder" : hint.startsWith("Name") ? "branch" : "search"), field), hits)); fill();
}
function find() {
  const act = () => [view.doc && { say: "Ask for a change", icon: "ai", keys: `${CMD}J`, run: () => { if (view.panel !== "chat") panel("chat"); focusWords(); } }, { say: "New document", icon: "create", run: () => makeNew() }, view.doc && { say: "History", icon: "history", keys: "H", run: () => { if (view.panel !== "history") panel("history"); } }, view.doc && !view.draft && { say: "New draft…", icon: "plus", run: newDraft }, view.doc && { say: "Move to…", icon: "folder", run: () => move(view.doc) }, { say: getComputedStyle(document.documentElement).colorScheme.includes("dark") && theme === "dark" ? "Light colors" : "Dark colors", icon: theme === "dark" ? "sun" : "moon", run: () => paint(theme === "dark" ? "light" : "dark") }].filter(Boolean);
  pick({ hint: "Search or do something", list: (q) => { const ok = (t) => t.toLowerCase().includes(q.toLowerCase()), found = docs.filter((d) => ok(d.title) || ok(d.folder)).sort((a, b) => since(last(b)) - since(last(a))).map((d) => ({ say: d.title, icon: TYPES[d.type].icon, note: d.folder.replaceAll("/", " / "), run: () => open(d) })), can = act().filter((a) => ok(a.say)); return [...(found.length ? ["Documents", ...found] : []), ...(can.length ? ["Actions", ...can] : [])]; } });
}
let toastTimer = 0; function toast(text, act, run) { clearTimeout(toastTimer); $("toast").replaceChildren(h("span", {}, text), act ? h("button", { class: "button plain", onclick: () => { $("toast").classList.remove("on"); run(); } }, act) : ""); $("toast").classList.add("on"); toastTimer = setTimeout(() => $("toast").classList.remove("on"), 5000); }

// ---- What a drawing is called ----
let tipTimer = 0, tipped = 0; const hush = () => { clearTimeout(tipTimer); if ($("tip").matches(":popover-open")) { $("tip").hidePopover(); tipped = Date.now(); } };
function hintAt(el) { if (!el.isConnected || el.getAttribute("aria-expanded") === "true") return; const t = $("tip"); t.replaceChildren(el.dataset.tip, el.dataset.keys ? h("kbd", {}, el.dataset.keys) : ""); if (!t.matches(":popover-open")) t.showPopover(); const r = el.getBoundingClientRect(), w = t.offsetWidth; t.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2))}px`; t.style.top = r.bottom + 40 > innerHeight ? `${r.top - 34}px` : `${r.bottom + 6}px`; }
if (matchMedia("(hover: hover)").matches) document.addEventListener("pointerover", (e) => { const el = e.target.closest?.("[data-tip]"); if (el) { clearTimeout(tipTimer); tipTimer = setTimeout(() => hintAt(el), $("tip").matches(":popover-open") || Date.now() - tipped < 300 ? 0 : 450); } else hush(); });
document.addEventListener("focusin", (e) => { const el = e.target.closest?.("[data-tip]"); if (el && el.matches(":focus-visible")) hintAt(el); else hush(); }); document.addEventListener("pointerdown", hush, true);

// ---- Keys, and the window ----
document.addEventListener("keydown", (e) => {
  const cmd = MAC ? e.metaKey : e.ctrlKey, typing = e.target.closest?.("input, textarea, [contenteditable=true]"), k = e.key.toLowerCase();
  if (cmd && k === "k") { e.preventDefault(); find(); } else if (cmd && k === "j") { e.preventDefault(); if (view.doc && view.at === null && !view.state) { if (view.panel === "chat" && !picked()) close(); else askAbout(); } }
  else if (cmd && k === "z" && !typing && !e.shiftKey) { e.preventDefault(); undo(); } else if (e.key === "Escape" && !e.defaultPrevented && !document.querySelector(".menu")) { if (view.quote) { setQuote(null); drawDock(); } else if (view.panel && !typing?.isContentEditable) close(); }
  else if (!typing && !cmd && !e.altKey && !e.ctrlKey && !e.metaKey) { if (k === "[") fold_(!view.folded); else if (k === "h" && view.doc) panel("history"); else if (k === "p" && view.doc?.type === "slides") present(); }
});
const peek = h("div", { class: "peek", onpointerenter: () => document.body.classList.add("peeking") }); document.body.append(peek); $("side").addEventListener("pointerleave", () => { if (!document.querySelector(".menu")) document.body.classList.remove("peeking"); });
let still = 0; addEventListener("resize", () => { document.body.classList.add("still"); clearTimeout(still); still = setTimeout(() => document.body.classList.remove("still"), 120); place(); margin(); }); phone.addEventListener("change", () => draw(true));
setInterval(() => { if (!document.querySelector(".menu, dialog") && !document.activeElement?.closest?.("#side, .bar")) { drawSide(); if (!view.state) drawSheet(false); } }, 30000);

document.body.classList.add("still"); if (!phone.matches) view.listing = false;
open(docs[0]); if (phone.matches) { view.listing = false; draw(); }
const chosen = choose(h, drawn, view.mark, remark);
requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove("still")));
globalThis.viewer = { view, open: (name, draft) => open(docs.find((d) => d.name === name), draft), panel, paint };
