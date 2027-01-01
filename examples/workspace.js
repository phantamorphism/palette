// A whole page made with the library, in plain JavaScript: documents, one of them open, and a chat beside it.
// Nothing is real: what answers is a few lines in this file.
import { ask, find, h, icon, toast } from "@phantamorphism/palette";

const $ = (id) => document.getElementById(id);
let docs = [
  { id: 1, title: "Launch plan", by: "Ada", when: "4m", folder: "", text: ["We open on 12 May with the three shops that tested it.", "Sam looks after the shops. Ada has the page and the mail. Claude keeps this plan up to date.", "The budget is the same as in spring."] },
  { id: 2, title: "Budget for the spring", by: "Sam", when: "2h", folder: "Clients", text: ["Half goes to the shops and half to the page."] },
  { id: 3, title: "Who does what", by: "Ada", when: "1d", folder: "Clients", text: ["Everybody has one thing that is theirs."] },
  { id: 4, title: "Notes from the test", by: "Claude for Ada", when: "9d", folder: "", text: ["Eleven people tried it. Nine came back the next day."] },
];
let now = docs[0];
const closed = new Set();

// ---- The side ----
const list = h("div"), key = /Mac|iP(hone|ad)/.test(navigator.platform) ? "⌘" : "Ctrl ";
const small = (name, label, run, keys) => h("button", { class: "ui-button ui-plain ui-only", "aria-label": label, "data-ui-tip": label, "data-ui-keys": keys, onclick: run }, icon(name));
$("side").append(h("div", { class: "sidehead" }, h("h2", { class: "ui-title ui-grow" }, "Documents"), small("search", "Search", search, `${key}K`), small("plus", "New document", create)), list);
$("ask-key").textContent = `${key}J`;

/** Goes to a document, or does something. */
function search() {
  const open = (d) => ({ name: d.title, icon: "page", note: d.folder, run: () => { now = d; draw(); } }), can = [{ name: "Ask for a change", icon: "chat", keys: `${key}J`, run: () => panel.show() }, { name: "New document", icon: "plus", run: create }];
  return find({ hint: "Search or do something", list: (typed) => {
    const ok = (r) => r.name.toLowerCase().includes(typed.toLowerCase()), found = docs.map(open).filter(ok), acts = can.filter(ok);
    return [...(found.length ? ["Documents", ...found] : []), ...(acts.length ? ["Actions", ...acts] : [])];
  } });
}
addEventListener("keydown", (e) => {
  if (!(e.metaKey || e.ctrlKey) || e.altKey || document.querySelector("dialog[open]")) return;
  if (e.key === "k") { e.preventDefault(); search(); } else if (e.key === "j") { e.preventDefault(); panel.toggle(); }
});

function drawList() {
  const row = (d) => h("li", {}, h("a", { class: "ui-item", href: `#${d.id}`, "aria-current": d === now, onclick: (e) => { e.preventDefault(); now = d; draw(); } }, icon("page"), h("span", { class: "ui-item-text" }, d.title), h("small", {}, d.when)));
  const folders = [...new Set(docs.map((d) => d.folder).filter(Boolean))];
  list.replaceChildren(docs.length ? h("ul", { class: "ui-list" }, docs.filter((d) => !d.folder).map(row),
    folders.map((f) => h("li", {}, h("details", { class: "ui-group", open: !closed.has(f), ontoggle: (e) => { if (e.target.open) closed.delete(f); else closed.add(f); } },
      h("summary", { class: "ui-item" }, icon("folder"), h("span", { class: "ui-item-text" }, f)), h("ul", { class: "ui-list" }, docs.filter((d) => d.folder === f).map(row)))))) : h("p", { class: "ui-label" }, "No documents yet."));
}
function draw() {
  drawList();
  $("title").textContent = now?.title ?? "";
  $("stage").replaceChildren(now ? h("article", { class: "doc" }, h("h2", { class: "ui-head" }, now.title), h("div", { class: "ui-prose" }, now.text.map((t, i) => h("p", { class: i ? null : "lead" }, t))))
    : h("div", { class: "ui-empty" }, h("h2", { class: "ui-title" }, "Pick a document, or make a new one"), h("button", { class: "ui-button ui-main", onclick: create }, "New document")));
}

const title = (value = "") => h("ui-field", {}, h("label", {}, "Title"), h("input", { class: "ui-input", name: "title", required: true, value, autocomplete: "off" }));
async function create() {
  const made = await ask({ title: "New document", body: title(), yes: "Make it", run: (data) => data.get("title").trim() });
  if (!made || made === true) return;
  docs.unshift(now = { id: Date.now(), title: made, by: "You", when: "now", folder: "", text: ["Ask in the chat for what should be here."] });
  draw();
}
$("rename").onclick = async () => { const to = await ask({ title: "Rename", body: title(now.title), yes: "Rename", run: (data) => data.get("title").trim() }); if (to && to !== true) { now.title = to; draw(); } };
$("remove").onclick = async () => {
  const gone = now, all = docs;
  if (!(await ask({ title: `Delete “${gone.title}”?`, text: "It disappears for everybody.", yes: "Delete", danger: true }))) return;
  docs = docs.filter((d) => d !== gone); now = docs[0] ?? null; draw();
  toast(`Deleted “${gone.title}”.`, { action: { label: "Undo", run: () => { docs = all; now = gone; draw(); } } });
};

// ---- The chat, beside the page or floating over it ----
const panel = $("chat"), log = $("log"), write = $("write");
$("talk").onclick = () => panel.toggle();
$("ask").onclick = () => panel.show();
for (const type of ["ui-open", "ui-close"]) panel.addEventListener(type, (e) => { if (e.target === panel) $("talk").setAttribute("aria-pressed", panel.open); });
$("float").onclick = () => { panel.float = !panel.float; $("float").setAttribute("aria-checked", panel.float); if (!panel.open) panel.show(); };

const message = (from, ...inside) => { const el = h("article", { class: `ui-message${from ? "" : " ui-mine"}`, "aria-label": from ?? "You" }, from && h("header", {}, h("ui-avatar", { name: from, kind: "agent", style: "--ui-avatar: 20px" }), from), ...inside); log.append(el); return el; };
let stop = null;
const wait = (ms) => new Promise((done, not) => { const t = setTimeout(done, ms); stop.signal.addEventListener("abort", () => { clearTimeout(t); not(new Error("stopped")); }, { once: true }); });
message("Helper", h("p", {}, "Say what should change, and I'll pretend to change it."));

write.addEventListener("ui-send", async ({ detail: { text } }) => {
  message(null, h("p", {}, text));
  log.toEnd();
  stop = new AbortController();
  write.busy = true;
  const doing = h("p", { class: "ui-working", role: "status" }, `Reading “${now?.title ?? "nothing"}”`);
  log.append(doing);
  try {
    await wait(900);
    doing.remove();
    const said = h("p"), el = message("Helper", said);
    el.setAttribute("aria-busy", "true");
    for (const word of `You asked: ${text}. In a real app an agent would do that now, and the document would change in front of you. Here it only shows how an answer comes in, word by word, while the log keeps to its end.`.split(/(?<= )/)) { said.append(word); await wait(35); }
    el.removeAttribute("aria-busy");
    const options = h("div", { class: "ui-row" }, ["Do it again", "That's all"].map((o) => h("button", { class: "ui-button", onclick: () => { options.remove(); write.value = o; write.send(); } }, o)));
    el.append(options);
  } catch { doing.remove(); log.append(h("p", { class: "ui-soft", style: "margin: 0" }, "Stopped.")); }
  log.querySelector("[aria-busy]")?.removeAttribute("aria-busy");
  write.busy = false;
});
write.addEventListener("ui-stop", () => stop?.abort());
draw();
