// Only compiled, never run: what the types should allow, and what they shouldn't.
import { ask, colorOf, find, h, icon, toast, useStyles } from "@phantamorphism/palette";
import { icon as icon2, type UiIcon } from "@phantamorphism/palette/icon.js";
import type { UiTabs } from "@phantamorphism/palette/tabs.js";

const panel = h("ui-panel", { heading: "Chat", float: true, "onui-close": () => {} }, h("p", {}, "Hello", null, false, 3));
panel.show();
panel.float = false;
// @ts-expect-error: true or false
panel.open = "yes";
document.querySelector("ui-composer")!.addEventListener("ui-send", (e) => { const text: string = e.detail.text; toast(text, { action: { label: "Undo", run() {} } }); });
document.querySelector("ui-tabs")!.addEventListener("ui-select", (e) => { e.detail.value.trim(); });
const sure: boolean = await ask({ title: "Sure?" });
const name = await ask({ title: "Name", body: [icon("edit")], run: async (data) => String(data.get("name")) });
if (typeof name === "string") name.trim();
// @ts-expect-error: a question has a title
await ask({ text: "?" });
const row = await find({ hint: "Go to", list: async (typed) => ["Documents", { name: typed, id: 3 }] });
const id: number | undefined = row?.id;
// @ts-expect-error: a row has a name
await find({ hint: "Go to", list: () => [{ note: "Plans" }] });
await find({ hint: "Go to", list: () => [{ name: "One", id: 1 }], more: async (typed, rows) => rows.length < 9 ? ["Later", { name: typed, id: rows[0]!.id + 1 }] : [] });
h("ui-panel", { for: "filter" }).button = document.createElement("button");
h("ui-select", {}, h("select", { class: "ui-input" })).control?.value.trim();
h("ui-avatar", { name: "Ada" }).color = "var(--ui-who-3)";
const color: string = colorOf("Ada");
useStyles(document.createElement("div").attachShadow({ mode: "open" }));
const tabs: UiTabs | null = document.querySelector("ui-tabs");
tabs?.selected;
const shell = document.querySelector("ui-shell")!;
shell.fold = "peek";
shell.scrolled = shell.flush;
const alone: UiIcon = icon2("gear");
export { alone, color, id, sure };
