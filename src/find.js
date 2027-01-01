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
 * With `more`, `list` gives only the first rows, and `more(typed, rows)` the ones after those, whenever the end comes near. None means that this was all.
 */
export function find({ hint, list, more, icon: drawing = "search", empty = "Nothing matches" }) {
  return new Promise((resolve) => {
    let rows = [], at = 0, turn = 0, chosen = null, typed = "", ended = true, asking = false;
    const hits = h("div", { role: "listbox", "aria-label": hint, onscroll: () => further() });
    const field = h("input", { placeholder: hint, "aria-label": hint, role: "combobox", "aria-expanded": "true", "aria-controls": idOf(hits), "aria-autocomplete": "list", autocomplete: "off", spellcheck: "false", oninput: () => fill() });
    const says = h("p", { class: "ui-unseen", role: "status" });
    const on = (i, look = true) => {
      at = i;
      [...hits.querySelectorAll("[role=option]")].forEach((el, n) => { el.setAttribute("aria-selected", String(n === i)); if (n === i) { field.setAttribute("aria-activedescendant", idOf(el)); if (look) el.scrollIntoView({ block: "nearest" }); } });
    };
    const take = (row) => { chosen = row; dialog.close(); };
    /** Draws rows after the ones that are there. */
    const draw = (all) => all.map((row) => {
      if (typeof row === "string") return h("div", { class: "ui-label", role: "presentation" }, row);
      const i = rows.push(row) - 1;
      return h("div", { class: "ui-item", role: "option", onpointermove: () => { if (at !== i) on(i, false); }, onclick: () => take(row) },
        row.icon && icon(row.icon), h("span", { class: "ui-item-text" }, marked(row.name, typed)), row.note && h("small", {}, row.note), row.keys && h("kbd", { class: "ui-key" }, row.keys));
    });
    async function fill() {
      const now = field.value.trim(), mine = ++turn;
      ended = true; // nothing comes after rows that are on their way out
      const all = await list(now);
      if (mine !== turn) return; // something else was typed while this was looked up
      typed = now;
      rows = [];
      const drawn = draw(all);
      hits.replaceChildren(...(rows.length ? drawn : [h("p", {}, empty)]));
      field.removeAttribute("aria-activedescendant");
      if (rows.length) on(0);
      says.textContent = rows.length ? "" : empty;
      ended = !more || !rows.length;
      wait(false);
      further();
    }
    const wait = (on) => { asking = on; hits.setAttribute("aria-busy", String(on)); };
    /** Near the end of what is there it asks for what comes after, until there is no more. */
    async function further() {
      if (ended || asking || hits.scrollHeight - hits.scrollTop - hits.clientHeight > 160) return;
      const mine = turn;
      wait(true);
      try {
        const all = await more(typed, rows);
        if (mine !== turn || !dialog.isConnected) return;
        ended = !all?.length;
        if (!ended) hits.append(...draw(all));
      } finally { if (mine === turn) wait(false); } // what it throws is the page's, and the next scroll asks again
      further();
    }
    field.addEventListener("keydown", (e) => {
      if (e.isComposing || !rows.length) return;
      const way = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (way) { e.preventDefault(); if (way > 0 && at === rows.length - 1 && !ended) further(); else on((at + way + rows.length) % rows.length); } else if (e.key === "Enter") { e.preventDefault(); take(rows[at]); }
    });
    const dialog = h("dialog", { class: "ui-dialog ui-find", "aria-label": hint, onclick: (e) => { if (e.target === dialog) dialog.close(); }, onclose: () => { dialog.remove(); chosen?.run?.(); resolve(chosen); } }, h("label", {}, icon(drawing), field), hits, says);
    document.body.append(dialog);
    dialog.showModal();
    field.focus();
    fill();
  });
}
