// Only compiled, never run: what the types should allow, and what they shouldn't.
import { ask, colorOf, h, icon, toast, useStyles } from "@phantamorphism/palette";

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
const color: string = colorOf("Ada");
useStyles(document.createElement("div").attachShadow({ mode: "open" }));
export { color, sure };
