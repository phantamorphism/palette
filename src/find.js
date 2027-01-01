// A field, and under it what matches: to go somewhere, or to do something. The page opens it on a button or a key of its choice.
import { h, idOf } from "./base.js";
import { icon } from "./icon.js";

/** The name with what was typed in it set off. */
function marked(name, typed) {
  const at = typed ? name.toLocaleLowerCase().indexOf(typed.toLocaleLowerCase()) : -1;
  return at < 0 ? name : [name.slice(0, at), h("mark", {}, name.slice(at, at + typed.length)), name.slice(at + typed.length)];
}

/**
 * Opens it, and resolves with what was chosen, or null.
 *   await find({ hint: "Search or do something", list: (typed) => [{ name: "Launch plan", icon: "page", note: "Plans", run: open }] })
 * `list` gets what is typed, and gives the rows, now or later. A string among them is a label over the ones after it. `run` is called for the row that is chosen.
 */
export function find({ hint, list, icon: drawing = "search", empty = "Nothing matches" }) {
  return new Promise((resolve) => {
    let rows = [], at = 0, turn = 0, chosen = null;
    const hits = h("div", { role: "listbox", "aria-label": hint });
    const field = h("input", { placeholder: hint, "aria-label": hint, role: "combobox", "aria-expanded": "true", "aria-controls": idOf(hits), "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false", oninput: () => fill() });
    const says = h("p", { class: "ui-unseen", role: "status" });
    const on = (i, look = true) => {
      at = i;
      [...hits.querySelectorAll("[role=option]")].forEach((el, n) => { el.setAttribute("aria-selected", String(n === i)); if (n === i) { field.setAttribute("aria-activedescendant", idOf(el)); if (look) el.scrollIntoView({ block: "nearest" }); } });
    };
    const take = (row) => { chosen = row; dialog.close(); };
    async function fill() {
      const typed = field.value.trim(), mine = ++turn, all = await list(typed);
      if (mine !== turn) return; // something else was typed while this was looked up
      rows = all.filter((r) => typeof r !== "string");
      let n = -1;
      hits.replaceChildren(...(rows.length ? all.map((row) => {
        if (typeof row === "string") return h("div", { class: "ui-label", role: "presentation" }, row);
        const i = ++n;
        return h("div", { class: "ui-item", role: "option", onpointermove: () => { if (at !== i) on(i, false); }, onclick: () => take(row) },
          row.icon && icon(row.icon), h("span", { class: "ui-item-text" }, marked(row.name, typed)), row.note && h("small", {}, row.note), row.keys && h("kbd", { class: "ui-key" }, row.keys));
      }) : [h("p", {}, empty)]));
      field.removeAttribute("aria-activedescendant");
      if (rows.length) on(0);
      says.textContent = rows.length ? "" : empty;
    }
    field.addEventListener("keydown", (e) => {
      if (e.isComposing || !rows.length) return;
      const way = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (way) { e.preventDefault(); on((at + way + rows.length) % rows.length); } else if (e.key === "Enter") { e.preventDefault(); take(rows[at]); }
    });
    const dialog = h("dialog", { class: "ui-dialog ui-find", "aria-label": hint, onclick: (e) => { if (e.target === dialog) dialog.close(); }, onclose: () => { dialog.remove(); chosen?.run?.(); resolve(chosen); } }, h("label", {}, icon(drawing), field), hits, says);
    document.body.append(dialog);
    dialog.showModal();
    field.focus();
    fill();
  });
}
