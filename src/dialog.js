// Asking something, in a dialog of the browser: it keeps the keyboard inside, Escape closes it, and it goes back to where you were.
import { h, idOf } from "./base.js";

/**
 * Asks, and resolves when it is answered: false when somebody says no or closes it, else true, or what `run` gave back.
 *   if (await ask({ title: "Delete this draft?", text: "It goes for everybody.", yes: "Delete", danger: true })) …
 * With `run`, the dialog stays until that is done, and shows what it throws. It gets the FormData of the fields in `body`.
 */
export function ask({ title, text, body, yes = "OK", no = "Cancel", danger = false, run, className }) {
  return new Promise((resolve) => {
    let result = false, busy = false;
    const heading = h("h2", { class: "ui-title" }, title);
    const wrong = h("p", { class: "ui-bad", role: "alert" });
    const refuse = no && h("button", { type: "button", class: "ui-button", onclick: () => dialog.close() }, no);
    const agree = yes && h("button", { class: `ui-button ui-main${danger ? " ui-danger" : ""}` }, yes);
    const form = h("form", { onsubmit: async (e) => {
      e.preventDefault();
      if (busy) return;
      if (!run) { result = true; return dialog.close(); }
      const data = new FormData(form);
      wrong.textContent = "";
      busy = true;
      agree?.setAttribute("aria-busy", "true");
      try { result = (await run(data)) ?? true; busy = false; dialog.close(); } catch (e) { wrong.textContent = String(e?.message ?? e); } finally { busy = false; agree?.removeAttribute("aria-busy"); }
    } }, heading, text && h("p", {}, text), body, wrong, h("footer", {}, refuse, agree));
    const dialog = h("dialog", { class: `ui-dialog${className ? ` ${className}` : ""}`, oncancel: (e) => { if (busy) e.preventDefault(); }, onclose: () => { dialog.remove(); resolve(result); } }, form);
    dialog.setAttribute("aria-labelledby", idOf(heading));
    document.body.append(dialog);
    dialog.showModal();
    // Where a slip costs something, Enter shouldn't be enough.
    (form.querySelector("[autofocus]") ?? form.querySelector(":is(input, select, textarea):not([type=hidden], :disabled)") ?? (danger ? refuse : agree) ?? refuse)?.focus();
  });
}
