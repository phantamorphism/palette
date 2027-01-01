// The examples, tried in a real browser with a real keyboard.
//   npx playwright install chromium     once, or CHROME=/path/to/a/chrome
//   BROWSER=webkit npm test             the same in another one that Playwright has
//   FIREFOX=/path/to/firefox npm test   the same in the Firefox that people have
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { buildSync } from "esbuild";
import playwright from "playwright";

const root = path.join(import.meta.dirname, ".."), port = Number(process.env.PORT ?? 8781), home = `http://localhost:${port}/dist/examples/`;
let server, browser;

before(async () => {
  server = spawn(process.execPath, [path.join(root, "examples/serve.js")], { env: { ...process.env, PORT: port }, stdio: ["ignore", "pipe", "inherit"] });
  await new Promise((ready, not) => { server.stdout.once("data", ready); server.once("exit", () => not(new Error("The examples didn't start."))); });
  // For the test with React only.
  buildSync({ entryPoints: [path.join(root, "test/react.tsx")], bundle: true, format: "esm", jsx: "automatic", outfile: path.join(root, "dist/examples/react-test.js"), define: { "process.env.NODE_ENV": '"development"' } });
  fs.writeFileSync(path.join(root, "dist/examples/react-test.html"), `<!doctype html><html lang="en"><title>React</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../palette.css"><body class="ui"><div id="root"></div><script type="module" src="../palette.js"></script><script type="module" src="react-test.js"></script>`);
  const { BROWSER, CHROME, FIREFOX } = process.env;
  if (FIREFOX) browser = await playwright.firefox.launch({ channel: "moz-firefox", executablePath: FIREFOX });
  else browser = await playwright[BROWSER ?? "chromium"].launch(CHROME ? { executablePath: CHROME, args: ["--no-sandbox"] } : {});
});
after(async () => { await browser?.close(); server?.kill(); for (const f of ["react-test.js", "react-test.html"]) fs.rmSync(path.join(root, "dist/examples", f), { force: true }); });

/** A page of its own for each test. Anything that it complains about fails the test. */
async function open(t, url = "", options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options }), page = await context.newPage(), said = [];
  page.setDefaultTimeout(5000);
  page.on("pageerror", (e) => said.push(e.message));
  page.on("console", (m) => { if (["error", "warning"].includes(m.type())) said.push(m.text()); });
  t.after(async () => { await context.close(); assert.deepEqual(said, []); });
  await page.goto(home + url);
  await page.waitForFunction(() => customElements.get(location.pathname.endsWith("alone.html") ? "ui-tabs" : "ui-composer"));
  return page;
}
/** What has the keyboard, in shadow roots too, by its name. */
const focused = (page) => page.evaluate(() => { let el = document.activeElement; while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement; return el.getAttribute("aria-label") ?? (el.textContent.trim() || el.id || el.localName); });
const keys = async (page, ...all) => { for (const k of all) await page.keyboard.press(k); };

const axe = fs.readFileSync(path.join(root, "node_modules/axe-core/axe.min.js"), "utf8");
for (const look of ["", "artifacts", "cell", "system-models"]) for (const colorScheme of ["light", "dark"]) test(`axe finds nothing: ${look || "its own look"}, ${colorScheme}`, async (t) => {
  for (const url of ["", "workspace.html"]) {
    const page = await open(t, url, { colorScheme, reducedMotion: "reduce" });
    await page.evaluate((l) => localStorage.setItem("examples:look", l), look);
    await page.reload();
    await page.waitForLoadState("load");
    if (url) await page.click("#talk"); else await page.evaluate(() => { for (const d of document.querySelectorAll("details")) d.open = true; });
    await page.evaluate(axe);
    const found = await page.evaluate(async () => (await axe.run(document, { rules: { "page-has-heading-one": { enabled: true } } })).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 4).map((n) => `${n.target.join(" ")} (${n.any[0]?.message ?? ""})`).join("; ")}`));
    assert.deepEqual(found, [], url);
  }
});

test("menu: opens with the keyboard, moves, finds by letter, and goes back to its button", async (t) => {
  const page = await open(t), button = page.locator("#doc-more"), menu = page.locator("ui-menu[for=doc-more]");
  await button.focus();
  assert.equal(await button.getAttribute("aria-expanded"), "false");
  await keys(page, "ArrowDown");
  await page.waitForFunction(() => document.activeElement.textContent.trim() === "Rename");
  assert.equal(await button.getAttribute("aria-expanded"), "true");
  await keys(page, "ArrowDown", "ArrowDown"); // past Undo, which is off
  assert.equal(await focused(page), "Delete");
  await keys(page, "ArrowDown");
  assert.equal(await focused(page), "Rename");
  await keys(page, "m");
  assert.equal(await focused(page), "Move to a folder");
  await keys(page, "Escape");
  await menu.waitFor({ state: "hidden" });
  assert.equal(await focused(page), "Document");
  await keys(page, "Enter");
  await page.waitForFunction(() => document.activeElement.textContent.trim() === "Rename");
  await keys(page, "Tab");
  await menu.waitFor({ state: "hidden" });
  assert.equal(await focused(page), "Sort");
});

test("menu: a second click on its button closes it, and it stays inside the window", async (t) => {
  const page = await open(t, "workspace.html", { viewport: { width: 420, height: 300 } }), menu = page.locator("ui-menu");
  await page.click("#more");
  await menu.waitFor();
  const box = await menu.boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= 420 && box.y >= 0 && box.y + box.height <= 300, JSON.stringify(box));
  await page.click("#more");
  await menu.waitFor({ state: "hidden" });
});

test("menu: stays at its button when the window changes its size", async (t) => {
  const page = await open(t, "", { reducedMotion: "reduce" }), button = page.locator("#doc-more"), menu = page.locator("ui-menu[for=doc-more]"), x = async (el) => (await el.boundingBox()).x;
  await button.click();
  await menu.waitFor();
  const before = await x(button);
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1, `${a} and ${b}`); // Firefox puts things between two pixels
  near(await x(menu), before);
  await page.setViewportSize({ width: 600, height: 800 });
  await page.waitForFunction((was) => document.getElementById("doc-more").getBoundingClientRect().x !== was, before);
  await page.waitForTimeout(100);
  assert.ok(await menu.isVisible());
  near(await x(menu), await x(button));
});

test("menu: letters from before it was closed, or from before an arrow, don't count", async (t) => {
  const page = await open(t);
  await page.focus("#doc-more");
  await keys(page, "ArrowDown");
  const first = () => page.waitForFunction(() => document.activeElement.textContent.trim() === "Rename");
  await first();
  await keys(page, "m", "Escape", "ArrowDown");
  await first();
  await keys(page, "d");
  assert.equal(await focused(page), "Delete");
  await keys(page, "Home", "d");
  assert.equal(await focused(page), "Delete");
});

test("menu: its button can come later, get its name later, and be replaced by another", async (t) => {
  const page = await open(t);
  const said = await page.evaluate(async () => {
    const { h, useStyles } = await import("@phantamorphism/palette"), out = [], wait = () => new Promise((r) => setTimeout(r, 30));
    const inside = h("div").attachShadow({ mode: "open" });
    useStyles(inside);
    document.body.append(inside.host);
    for (const home of [document.body, inside]) {
      const menu = h("ui-menu", { for: "late" }, h("button", {}, "Item"));
      const press = async (button) => { await wait(); button.click(); await wait(); out.push(menu.open && button.getAttribute("aria-expanded") === "true" && menu.button === button); button.click(); await wait(); out.push(menu.open); };
      home.append(menu);
      await wait();
      const first = h("button", { id: "late" }, "First"), second = h("button", {}, "Second"), own = h("button", {}, "Own");
      home.append(h("p", {}, first));
      await press(first);
      first.replaceWith(second);
      await wait();
      second.id = "late";
      await press(second);
      // One that the page gives it stays, whatever else has the name.
      menu.button = own;
      home.append(own);
      second.replaceWith(h("button", { id: "late" }, "Third"));
      await press(own);
      menu.remove(); own.remove();
    }
    return out;
  });
  assert.deepEqual(said, Array(6).fill([true, false]).flat());
});

test("menu: one of a group is chosen, and says so", async (t) => {
  const page = await open(t);
  await page.click("#sort");
  await page.getByRole("menuitemradio", { name: "Name" }).click();
  await page.locator("#sorts").waitFor({ state: "hidden" });
  await page.click("#sort");
  await page.waitForFunction(() => document.activeElement.textContent.trim() === "Name");
  assert.equal(await page.getByRole("menuitemradio", { name: "Name" }).getAttribute("aria-checked"), "true");
});

test("tabs: arrows, Home and End choose, and only the chosen part shows", async (t) => {
  const page = await open(t), tab = (name) => page.getByRole("tab", { name });
  await tab("Workers").focus();
  await keys(page, "ArrowRight");
  assert.equal(await focused(page), "Windows");
  assert.equal(await tab("Windows").getAttribute("aria-selected"), "true");
  assert.ok(await page.getByRole("tabpanel", { name: "Windows" }).isVisible());
  assert.ok(!(await page.locator("[data-tab=workers]").isVisible()));
  await keys(page, "End"); assert.equal(await focused(page), "Logs");
  await keys(page, "ArrowRight"); assert.equal(await focused(page), "Workers");
  await page.evaluate(() => { document.documentElement.dir = "rtl"; });
  await keys(page, "ArrowLeft"); assert.equal(await focused(page), "Windows");
});

test("ask: no by default when it is dangerous, Escape is no, and the keyboard goes back", async (t) => {
  const page = await open(t);
  await page.focus("#ask-delete");
  await keys(page, "Enter");
  const dialog = page.getByRole("dialog", { name: "Delete the draft “Shorter intro”?" });
  await dialog.waitFor();
  assert.equal(await focused(page), "Cancel");
  await keys(page, "Escape");
  await dialog.waitFor({ state: "detached" });
  assert.equal(await focused(page), "Delete a draft");
  assert.equal(await page.locator(".ui-toast").count(), 0);
});

test("ask with run: says what is wrong, stays, and then goes on", async (t) => {
  const page = await open(t);
  await page.click("#ask-name");
  assert.equal(await page.evaluate(() => document.activeElement.name), "name");
  await keys(page, "Enter");
  assert.ok(await page.locator("dialog [data-ui-error]").textContent()); // the browser's own words for an empty field
  await page.keyboard.type("Plans");
  assert.equal(await page.locator("dialog [data-ui-error]").count(), 0);
  await keys(page, "Enter");
  await page.locator("dialog .ui-bad", { hasText: "There is a folder “Plans” already." }).waitFor();
  await page.fill("dialog input", "Ideas");
  await keys(page, "Enter");
  await page.getByText("Made the folder “Ideas”.").waitFor();
  assert.equal(await page.locator("dialog").count(), 0);
});

test("ask: what is in a title stays text", async (t) => {
  const page = await open(t);
  const answer = page.evaluate(async () => { const { ask } = await import("@phantamorphism/palette"); return ask({ title: "<img src=x onerror=alert(1)>", text: "<b>b</b>" }); });
  await page.getByRole("dialog", { name: "<img src=x onerror=alert(1)>" }).waitFor();
  assert.equal(await page.locator("dialog :is(img, b)").count(), 0);
  await page.getByRole("button", { name: "OK" }).click();
  assert.equal(await answer, true);
});

test("field: label, hint and what is wrong belong to the input", async (t) => {
  const page = await open(t), input = page.getByLabel("Name of the draft");
  const described = () => input.evaluate((el) => (el.getAttribute("aria-describedby") ?? "").split(" ").map((id) => document.getElementById(id)?.textContent).join(" | "));
  assert.equal(await described(), "In lower case, with hyphens.");
  await input.fill("main");
  await keys(page, "Enter");
  assert.equal(await described(), "“main” is the document itself. Choose another name. | In lower case, with hyphens.");
  assert.equal(await input.getAttribute("aria-invalid"), "true");
  await page.keyboard.type("2");
  assert.equal(await input.getAttribute("aria-invalid"), null);
  assert.equal(await described(), "In lower case, with hyphens.");
  await input.fill("");
  await page.getByRole("button", { name: "Make the draft" }).click();
  assert.equal(await input.evaluate((el) => el === document.activeElement), true);
});

test("one of a few: arrows choose", async (t) => {
  const page = await open(t);
  await page.getByRole("radio", { name: "All" }).focus();
  await keys(page, "ArrowRight");
  assert.ok(await page.getByRole("radio", { name: "Apps" }).isChecked());
});

test("toast: can be pressed inside a dialog, and waits while the keyboard is on it", async (t) => {
  const page = await open(t);
  await page.evaluate(async () => {
    const { ask, toast } = await import("@phantamorphism/palette");
    ask({ title: "Open" });
    window.away = toast("Moved.", { time: 300, action: { label: "Undo", run: () => { window.undone = true; } } });
  });
  const undo = page.locator(".ui-toast button", { hasText: "Undo" });
  await undo.focus();
  await page.waitForTimeout(600);
  await undo.click();
  assert.equal(await page.evaluate(() => window.undone), true);
  assert.equal(await page.locator(".ui-toast").count(), 0);
});

test("toast: stays when the dialog that it came in goes, however it goes", async (t) => {
  const page = await open(t), shown = page.locator(".ui-toast");
  for (const way of ["answer", "run", "close", "remove"]) {
    await page.evaluate(async (way) => {
      const { ask, h, toast } = await import("@phantamorphism/palette");
      const say = () => toast(`After ${way}`, { time: 1500, action: { label: "Undo", run: () => { window.undone = way; } } });
      if (way === "run") return void ask({ title: "Open", run: async () => { say(); } });
      const dialog = way === "answer" ? null : document.body.appendChild(h("dialog", { class: "ui-dialog" }, "Open"));
      if (dialog) dialog.showModal(); else ask({ title: "Open" });
      say();
      window.leave = () => dialog?.[way]();
    }, way);
    if (way !== "run") await shown.waitFor();
    if (way === "answer" || way === "run") await page.getByRole("button", { name: "OK" }).click(); else await page.evaluate(() => window.leave());
    await page.waitForTimeout(100);
    assert.ok(await shown.isVisible(), way);
    assert.equal(await shown.evaluate((el) => !!el.closest("dialog")), false, way);
    await shown.getByRole("button", { name: "Undo" }).click();
    assert.equal(await page.evaluate(() => window.undone), way);
    assert.equal(await shown.count(), 0);
  }
  await page.mouse.move(5, 5); // off it, or it waits
  await page.evaluate(async () => { const { ask, toast } = await import("@phantamorphism/palette"); ask({ title: "Open" }); toast("Short", { time: 400, action: { label: "Undo", run() {} } }); });
  await shown.getByRole("button", { name: "Undo" }).focus();
  await keys(page, "Escape");
  await shown.waitFor({ state: "detached" }); // and it still goes by itself
});

test("what is hidden doesn't show, in every example", async (t) => {
  const page = await open(t);
  const shows = await page.evaluate(() => {
    // Beside the shell, which hides what is hidden in it anyway.
    const all = document.body.appendChild(document.createElement("div"));
    all.append(...[...document.querySelectorAll(".live > :not(script)")].map((el) => el.cloneNode(true)));
    for (const el of all.querySelectorAll("*")) el.hidden = true;
    return [...all.querySelectorAll(":not(svg *, .icons, .icons *)")].filter((el) => getComputedStyle(el).display !== "none").map((el) => `${el.localName}.${el.className} in ${el.parentElement.localName}.${el.parentElement.className}`);
  });
  assert.deepEqual([...new Set(shows)], []);
});

test("find: what is typed narrows it, arrows and Enter choose, Escape leaves, and the keyboard goes back", async (t) => {
  const page = await open(t), field = page.getByRole("combobox", { name: "Search or do something" }), picked = () => page.locator(".ui-find [aria-selected=true]").textContent();
  await page.focus("#find-open");
  await keys(page, "Enter");
  await field.waitFor();
  assert.equal(await page.locator(".ui-find [role=option]").count(), 5);
  await keys(page, "ArrowUp"); // round to the last one
  assert.match(await picked(), /^Show the history/);
  await keys(page, "ArrowDown");
  assert.match(await picked(), /^Launch plan/);
  assert.equal(await field.getAttribute("aria-activedescendant"), await page.locator("[role=option][aria-selected=true]").getAttribute("id"));
  await page.keyboard.type("DO");
  assert.deepEqual(await page.locator(".ui-find .ui-item-text").allTextContents(), ["Who does what", "New document"]);
  await keys(page, "ArrowDown", "Enter");
  await page.getByText("Chose “New document”.").waitFor();
  assert.equal(await focused(page), "Search or do something");
  await keys(page, "Enter");
  await page.keyboard.type("zebra");
  await page.locator(".ui-find").getByText("Nothing matches").first().waitFor();
  await keys(page, "Enter"); // nothing to choose, so nothing happens
  assert.equal(await page.locator(".ui-find").count(), 1);
  await keys(page, "Escape");
  await page.locator("#found", { hasText: "Closed without choosing." }).waitFor();
  assert.equal(await page.locator(".ui-find").count(), 0);
});

test("find: an answer that comes late doesn't replace a newer one", async (t) => {
  const page = await open(t);
  await page.evaluate(async () => {
    const { find } = await import("../palette.js");
    find({ hint: "Slow", list: (typed) => new Promise((done) => { setTimeout(() => done([{ name: `for ${typed || "nothing"}` }]), typed === "a" ? 300 : 20); }) });
  });
  await page.keyboard.type("ab", { delay: 30 });
  await page.getByRole("option", { name: "for ab" }).waitFor();
  await page.waitForTimeout(400);
  assert.deepEqual(await page.locator(".ui-find [role=option]").allTextContents(), ["for ab"]);
});

test("tip: comes with the mouse and with the keyboard, goes with Escape, and stays inside the window", async (t) => {
  const page = await open(t, "workspace.html"), tip = page.locator(".ui-tip");
  await page.hover("#more");
  await tip.waitFor();
  assert.equal(await tip.textContent(), "More");
  await keys(page, "Escape");
  await tip.waitFor({ state: "hidden" });
  await page.mouse.move(640, 500);
  await page.getByRole("button", { name: "Search", exact: true }).focus();
  await keys(page, "Tab", "Shift+Tab"); // not the other way round: it is the first thing on the page, and in Firefox the one before it isn't on the page
  await tip.waitFor();
  assert.match(await tip.textContent(), /^Search.*K$/);
  const box = await tip.boundingBox();
  assert.ok(box.x >= 0 && box.y >= 0, JSON.stringify(box));
  await keys(page, "Enter"); // it opens what the button opens, and the tip goes
  await page.locator(".ui-find").waitFor();
  await tip.waitFor({ state: "hidden" });
});

/** What only a finger does. Playwright can't play one in the Firefox that people have. */
const finger = { skip: process.env.FIREFOX ? "no finger here" : false };

test("on a phone everything that can be pressed is 44 high, and no field makes it zoom in", finger, async (t) => {
  const page = await open(t, "", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const small = await page.evaluate(() => [...document.querySelectorAll(".live :is(.ui-button, .ui-input, .ui-ask, .ui-item, [role=tab])")].filter((el) => el.checkVisibility() && el.getBoundingClientRect().height < 43.5).map((el) => `${el.textContent.trim() || el.ariaLabel} ${el.getBoundingClientRect().height}`));
  assert.deepEqual(small, []);
  const zooms = await page.evaluate(() => [...document.querySelectorAll(".live :is(input:not([type=checkbox], [type=radio]), select, textarea)")].filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16).length);
  assert.equal(zooms, 0);
});

test("panel: the keyboard goes in and comes back, and Escape closes it", async (t) => {
  const page = await open(t, "workspace.html");
  await page.focus("#talk");
  await keys(page, "Enter");
  assert.equal(await focused(page), "Message");
  assert.equal(await page.getAttribute("#talk", "aria-pressed"), "true");
  await keys(page, "Escape");
  assert.ok(!(await page.locator("#chat").isVisible()));
  assert.equal(await focused(page), "Chat");
});

test("shell: folds, says so, and remembers", async (t) => {
  const page = await open(t, "workspace.html"), fold = page.getByRole("button", { name: "Documents", exact: true });
  assert.equal(await fold.getAttribute("aria-expanded"), "true");
  await fold.click();
  assert.ok(!(await page.locator("nav#side").isVisible()));
  await page.reload();
  await page.waitForFunction(() => document.querySelector("ui-shell").dataset.side === "none");
  assert.equal(await fold.getAttribute("aria-expanded"), "false");
  await fold.click();
  assert.ok(await page.locator("nav#side").isVisible());
});

test("shell: a strip still says the names", async (t) => {
  const page = await open(t);
  await page.locator("#small-shell [data-ui-fold]").click();
  assert.equal(await page.evaluate(() => document.querySelector("#small-shell").dataset.side), "strip");
  assert.ok(await page.locator("#small-shell").getByRole("link", { name: /Notes/ }).isVisible());
});

test("shell: in one that is in another, a button folds only its own", async (t) => {
  const page = await open(t), state = () => page.evaluate(() => [...document.querySelectorAll("ui-shell[remember], #small-shell")].map((el) => [el.dataset.side, el.querySelector("[data-ui-fold]").getAttribute("aria-expanded")].join()));
  assert.deepEqual(await state(), ["open,true", "open,true"]);
  await page.locator("#small-shell [data-ui-fold]").click();
  assert.deepEqual(await state(), ["open,true", "strip,false"]);
  await page.locator("ui-shell[remember] > .main > header [data-ui-fold]").click();
  assert.deepEqual(await state(), ["none,false", "strip,false"]);
});

test("shell on a phone: the side comes over the page, Escape and a choice close it", async (t) => {
  const page = await open(t, "workspace.html", { viewport: { width: 390, height: 780 } }), fold = page.locator("[data-ui-fold]"), side = page.locator("nav#side");
  assert.ok(!(await side.isVisible()));
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
  await fold.click();
  assert.ok(await side.isVisible());
  assert.match(await focused(page), /Launch plan/);
  await keys(page, "Escape");
  assert.ok(!(await side.isVisible()));
  assert.equal(await focused(page), "Documents");
  await fold.click();
  await side.getByRole("link", { name: /Who does what/ }).click();
  assert.ok(!(await side.isVisible()));
  assert.equal(await page.textContent("#title"), "Who does what");
  await page.click("#talk");
  const box = await page.locator("#chat").boundingBox();
  assert.deepEqual([box.x, box.width], [0, 390]);
});

test("shell: flush runs up to the edges, and a page can say that its frame has scrolled", async (t) => {
  const page = await open(t), shell = page.locator("#edge-shell"), line = () => shell.evaluate((el) => getComputedStyle(el.querySelector(".ui-bar"), "::after").opacity);
  await shell.scrollIntoViewIfNeeded();
  const [all, main] = await shell.evaluate((el) => [el, el.shadowRoot.getElementById("main")].map((e) => { const { x, y, width, height } = e.getBoundingClientRect(); return [x, y, width, height].map(Math.round); }));
  assert.deepEqual(main, all);
  const other = await page.locator("#small-shell").evaluate((el) => el.shadowRoot.getElementById("main").getBoundingClientRect().top - el.getBoundingClientRect().top);
  assert.equal(other, 8);
  assert.equal(await line(), "0");
  await shell.evaluate((el) => el.querySelector("iframe").contentWindow.scrollTo(0, 200));
  await page.waitForFunction(() => document.getElementById("edge-shell").scrolled && getComputedStyle(document.querySelector("#edge-shell .ui-bar"), "::after").opacity === "1");
  await shell.evaluate((el) => el.querySelector("iframe").contentWindow.scrollTo(0, 0));
  await page.waitForFunction(() => !document.getElementById("edge-shell").hasAttribute("data-scrolled"));
});

const side = (page) => page.evaluate(() => document.getElementById("edge-shell").dataset.side);
const becomes = (page, want) => page.waitForFunction((w) => { const el = document.getElementById("edge-shell"); return el.dataset.side === w && el.querySelector("nav").checkVisibility({ visibilityProperty: true }) === (w !== "none"); }, want);

test("shell: a mouse at the edge brings the folded side out, and it goes when the mouse does", async (t) => {
  const page = await open(t), shell = page.locator("#edge-shell");
  await page.evaluate(() => { location.hash = "#shell-edge"; }); // where its links lead, so that nothing moves under the mouse
  const { x, y } = await shell.boundingBox(), main = () => shell.evaluate((el) => el.shadowRoot.getElementById("main").getBoundingClientRect().x);
  await page.mouse.move(x + 400, y + 100);
  assert.equal(await side(page), "none");
  // Only on its way somewhere else.
  await page.mouse.move(x + 4, y + 100);
  await page.mouse.move(x + 300, y + 100);
  await page.waitForTimeout(250);
  assert.equal(await side(page), "none");
  await page.mouse.move(x + 4, y + 100);
  await becomes(page, "peek");
  assert.equal(await main(), x); // over the main part, which stays where it is
  await page.waitForTimeout(400);
  const old = page.locator("#edge-shell").getByRole("link", { name: "Old town" });
  await old.click();
  await page.waitForTimeout(400);
  assert.equal(await side(page), "peek"); // the mouse is still there
  await page.mouse.move(x + 400, y + 100);
  await becomes(page, "none");
  // The button in it keeps it there.
  await page.mouse.move(x + 4, y + 100);
  await becomes(page, "peek");
  await page.waitForTimeout(400);
  await page.getByRole("button", { name: "Keep the maps open" }).click();
  await becomes(page, "open");
  await page.mouse.move(x + 400, y + 100);
  await page.waitForTimeout(500);
  assert.equal(await side(page), "open");
  assert.ok((await main()) > x + 150);
});

test("shell: the keyboard brings the folded side out from its edge, and Escape or leaving puts it back", async (t) => {
  const page = await open(t);
  await page.evaluate(() => { document.getElementById("edge-shell").scrollIntoView(); document.getElementById("edge-shell").shadowRoot.getElementById("edge").focus(); });
  assert.equal(await focused(page), "Maps");
  assert.equal(await side(page), "none");
  await keys(page, "Enter");
  await becomes(page, "peek");
  assert.equal(await focused(page), "Harbour");
  await page.waitForTimeout(400);
  assert.equal(await side(page), "peek");
  await keys(page, "Escape");
  await becomes(page, "none");
  assert.equal(await page.evaluate(() => document.getElementById("edge-shell").shadowRoot.activeElement?.id), "edge");
  await keys(page, "Space");
  await becomes(page, "peek");
  await keys(page, "Tab");
  assert.equal(await focused(page), "Old town");
  await keys(page, "Tab"); // past its end
  await becomes(page, "none");
  assert.equal(await focused(page), "Maps");
  assert.ok(await page.evaluate(() => document.activeElement.hasAttribute("data-ui-fold")));
});

test("shell: a finger presses the edge or pulls the side out, and a choice or a press elsewhere puts it back", finger, async (t) => {
  const page = await open(t, "", { viewport: { width: 1100, height: 800 }, hasTouch: true, isMobile: true }), shell = page.locator("#edge-shell");
  await shell.scrollIntoViewIfNeeded();
  const { x, y, height } = await shell.boundingBox(), tap = (dx, dy) => page.touchscreen.tap(x + dx, y + dy);
  await tap(10, height / 2);
  await becomes(page, "peek");
  await page.waitForTimeout(500);
  assert.equal(await side(page), "peek");
  await tap(500, height / 2);
  await becomes(page, "none");
  await page.evaluate(() => { const edge = document.getElementById("edge-shell").shadowRoot.getElementById("edge"), at = (type, clientX) => edge.dispatchEvent(new PointerEvent(type, { pointerType: "touch", clientX, bubbles: true, composed: true })); at("pointerdown", 400); at("pointermove", 405); window.early = document.getElementById("edge-shell").dataset.side; at("pointermove", 430); });
  assert.equal(await page.evaluate(() => window.early), "none");
  await becomes(page, "peek");
  await page.waitForTimeout(400);
  await shell.getByRole("link", { name: "Old town" }).tap();
  await becomes(page, "none");
});

test("shell on a phone: the side can have all of the width, and its own button closes it", async (t) => {
  const page = await open(t, "", { viewport: { width: 390, height: 780 } }), shell = page.locator("#edge-shell");
  await shell.scrollIntoViewIfNeeded();
  const fold = shell.getByRole("button", { name: "Maps", exact: true });
  await fold.click();
  await becomes(page, "open");
  await page.waitForTimeout(400);
  const widths = await shell.evaluate((el) => [el, el.shadowRoot.getElementById("side")].map((e) => Math.round(e.getBoundingClientRect().width)));
  assert.equal(widths[1], widths[0]);
  await shell.getByRole("button", { name: "Keep the maps open" }).click();
  await becomes(page, "none");
  assert.equal(await focused(page), "Maps");
  assert.ok(await page.evaluate(() => document.activeElement.hasAttribute("data-ui-fold")));
});

test("composer and log: Enter sends, Shift and Enter doesn't, Stop stops, and the log keeps to its end until somebody scrolls up", async (t) => {
  const page = await open(t, "workspace.html", { viewport: { width: 1280, height: 460 } }), atEnd = () => page.evaluate(() => { const b = document.querySelector("ui-log").shadowRoot.getElementById("box"); return b.scrollHeight - b.scrollTop - b.clientHeight < 3; });
  await page.evaluate(() => { for (let i = 0; i < 12; i++) document.querySelector("ui-log").append(Object.assign(document.createElement("p"), { textContent: `Earlier ${i}` })); });
  await page.click("#talk");
  await page.waitForTimeout(100);
  assert.ok(await atEnd());
  const small = (await page.locator("ui-composer").boundingBox()).height;
  await page.keyboard.type("First line");
  await keys(page, "Shift+Enter");
  await page.keyboard.type("second line");
  assert.ok((await page.locator("ui-composer").boundingBox()).height > small);
  await keys(page, "Enter");
  assert.equal(await page.locator(".ui-mine p").textContent(), "First line\nsecond line");
  assert.equal(await page.evaluate(() => document.querySelector("ui-composer").value), "");
  const stop = page.getByRole("button", { name: "Stop" });
  await stop.waitFor();
  await page.keyboard.type("too early");
  await keys(page, "Enter");
  assert.equal(await page.locator(".ui-mine").count(), 1);
  await page.locator(".ui-message:not(.ui-mine)").nth(1).waitFor();
  await page.waitForTimeout(500);
  assert.ok(await atEnd());
  await page.locator("ui-log").hover();
  await page.mouse.wheel(0, -400);
  const jump = page.getByRole("button", { name: "Go to the end" });
  await jump.waitFor();
  await page.waitForTimeout(300);
  assert.ok(!(await atEnd()));
  await jump.click();
  assert.ok(await atEnd());
  // On a slow machine the answer can be over by now. Then what was typed too early is the next question, and that is stopped.
  await page.getByRole("textbox", { name: "Message" }).press("Enter");
  await stop.click();
  await page.getByText("Stopped.").waitFor();
  assert.equal(await focused(page), "Message");
});

test("log: keeps to its end when much comes at once", async (t) => {
  const page = await open(t);
  const follows = await page.evaluate(async () => {
    const log = document.getElementById("lines"), add = () => log.append(...Array.from({ length: 5 }, (_, i) => Object.assign(document.createElement("div"), { textContent: `more ${i}` })));
    for (let i = 0; i < 30; i++) { add(); log.toEnd(); add(); await new Promise((r) => (i % 2 ? requestAnimationFrame(r) : setTimeout(r))); }
    await new Promise((r) => setTimeout(r, 100));
    const box = log.shadowRoot.getElementById("box");
    return [log.follows, box.scrollHeight - box.scrollTop - box.clientHeight < 3];
  });
  assert.deepEqual(follows, [true, true]);
});

test("composer: Enter that ends a word being put together doesn't send", async (t) => {
  const page = await open(t);
  await page.focus("#write textarea");
  await page.keyboard.type("にほ");
  await page.evaluate(() => document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", isComposing: true, bubbles: true, cancelable: true })));
  assert.equal(await page.textContent("#sent"), "Nothing sent yet.");
});

test("inside a shadow root of somebody else, with the page's look", async (t) => {
  const page = await open(t);
  const [color, accent, menu] = await page.evaluate(async () => {
    const { h, useStyles } = await import("@phantamorphism/palette");
    const root = document.querySelector("main, .scroll").appendChild(h("div")).attachShadow({ mode: "open" });
    useStyles(root);
    root.append(h("button", { class: "ui-button ui-main", id: "in" }, "In"), h("ui-menu", { for: "in" }, h("button", {}, "Item")));
    await new Promise((r) => setTimeout(r));
    const probe = document.body.appendChild(h("i", { style: { background: "var(--ui-accent)" } }));
    root.getElementById("in").click();
    await new Promise((r) => setTimeout(r, 100));
    return [getComputedStyle(root.getElementById("in")).backgroundColor, getComputedStyle(probe).backgroundColor, root.activeElement?.textContent];
  });
  assert.equal(color, accent);
  assert.equal(menu, "Item");
});

test("icons: their lines are as thick as the token says", async (t) => {
  const page = await open(t);
  const lines = await page.evaluate(async () => {
    const { h, icon } = await import("@phantamorphism/palette"), out = [];
    for (const stroke of [null, "1", "2.5"]) for (const name of ["gear", "more"]) { const el = document.body.appendChild(h("span", { style: stroke ? { "--ui-stroke": stroke } : null }, icon(name))); out.push(parseFloat(getComputedStyle(el.firstChild.shadowRoot.querySelector("path")).strokeWidth).toFixed(1)); el.remove(); }
    return out;
  });
  assert.deepEqual(lines, ["1.7", "2.6", "1.0", "1.9", "2.5", "3.4"]);
});

test("icons and tabs work in a page that loads only them", async (t) => {
  const page = await open(t, "alone.html");
  assert.deepEqual(await page.evaluate(() => ["ui-icon", "ui-tabs", "ui-menu", "ui-shell"].map((n) => !!customElements.get(n))), [true, true, false, false]);
  await page.getByRole("tab", { name: "Stalls" }).focus();
  await keys(page, "ArrowRight");
  assert.ok(await page.getByText("Two ways out").isVisible());
  assert.ok(await page.evaluate(() => [...document.querySelectorAll("ui-icon")].every((i) => i.shadowRoot.querySelector("path").getAttribute("d"))));
  // And the whole of it can come later, without harm.
  await page.evaluate(() => import("../palette.js"));
  assert.ok(await page.evaluate(() => !!customElements.get("ui-menu")));
});

test("the tokens can stand on one part, and in a shadow root, of a page that has none or others", async (t) => {
  const page = await open(t, "", { colorScheme: "light" });
  const got = await page.evaluate(async () => {
    const { h, useStyles } = await import("@phantamorphism/palette"), out = {};
    const look = (el) => { const s = getComputedStyle(el); return [s.backgroundColor, s.color, s.borderRadius, s.minHeight].join(" "); }, button = () => h("button", { class: "ui-button ui-main" }, "Save");
    const right = document.body.appendChild(button());
    out.right = look(right);
    const dark = document.body.appendChild(h("div", { "data-theme": "dark" }, button()));
    out.dark = look(dark.firstChild);
    const inside = (props) => { const host = h("div", props), root = host.attachShadow({ mode: "open" }); useStyles(root); root.append(button()); return host; };
    const all = h("div", { style: { "--ui-accent": "#ff0000", "--ui-round-button": "1px" } }, button(), h("div", { class: "ui-tokens" }, button()), h("div", { class: "ui-tokens", "data-theme": "dark" }, button()), inside({}), inside({ class: "ui-tokens" }), inside({ class: "ui-tokens", "data-theme": "dark" }));
    document.body.append(all);
    const read = () => [...all.children].map((el) => look(el.matches("button") ? el : el.shadowRoot?.querySelector("button") ?? el.firstChild));
    out.others = read();
    for (const el of document.querySelectorAll("link[rel=stylesheet]")) el.remove();
    all.removeAttribute("style");
    out.none = [getComputedStyle(all).getPropertyValue("--ui-accent"), ...read().slice(3)];
    return out;
  });
  assert.notEqual(got.right, got.dark);
  assert.notEqual(got.others[0], got.right);
  assert.deepEqual(got.others, [got.others[0], got.right, got.dark, got.others[0], got.right, got.dark]);
  assert.equal(got.none[0], "");
  assert.notEqual(got.none[1], got.right);
  assert.deepEqual(got.none.slice(2), [got.right, got.dark]);
});

test("a part of the page can be dark while the rest is light", async (t) => {
  const page = await open(t, "", { colorScheme: "light" });
  const colors = await page.evaluate(() => { const make = (dark) => { const el = document.body.appendChild(document.createElement("button")); el.className = "ui-button ui-main"; if (dark) el.dataset.theme = "dark"; const { backgroundColor, color, borderColor } = getComputedStyle(el); el.className = "ui-button"; return [backgroundColor, color, borderColor, getComputedStyle(el).color, getComputedStyle(el).borderColor]; }; return [make(false), make(true)]; });
  colors[0].forEach((c, i) => assert.notEqual(c, colors[1][i]));
});

test("a second copy of the script does no harm", async (t) => {
  const page = await open(t);
  await page.evaluate(() => import("../palette.js?again"));
});

test("React draws it, changes it and hears it", async (t) => {
  const page = await open(t, "react-test.html");
  await page.getByRole("tab", { name: "Two" }).click();
  await page.locator("#tab", { hasText: "two" }).waitFor();
  assert.ok(await page.getByText("The second").isVisible());
  await page.click("#actions");
  await page.getByRole("menuitem", { name: "One more" }).click();
  await page.click("#actions");
  await page.getByRole("menuitem", { name: "Go to three" }).click();
  await page.locator("#tab", { hasText: "three" }).waitFor();
  assert.equal(await page.getByRole("tab", { name: "Three" }).getAttribute("aria-selected"), "true");
  assert.ok(await page.getByText("The third").isVisible());
  await page.fill("#name", "main");
  await page.getByText("Taken").waitFor();
  await page.fill("#name", "mine");
  await page.getByText("Taken").waitFor({ state: "detached" });
  await page.getByLabel("Message").fill("Hello");
  await page.getByLabel("Message").press("Enter");
  await page.locator(".ui-mine", { hasText: "Hello" }).waitFor();
  await page.getByRole("button", { name: "Stop" }).click();
  await page.getByRole("button", { name: "Send" }).waitFor();
  await page.click("#actions");
  await page.getByRole("menuitem", { name: "One less" }).click();
  await page.getByText("The third").waitFor({ state: "detached" });
});

test("it ends when it is told to, and leaves no process", async () => {
  const one = spawn(process.execPath, [path.join(root, "examples/serve.js")], { env: { ...process.env, PORT: 8782 }, stdio: ["ignore", "pipe", "ignore"] });
  await new Promise((r) => one.stdout.once("data", r));
  assert.equal((await fetch("http://localhost:8782/dist/examples/")).status, 200);
  for (const no of ["package.json", "dist/../package.json", "%2e%2e/package.json", "src/index.js"]) assert.equal((await fetch(`http://localhost:8782/${no}`)).status, 404);
  one.kill("SIGINT");
  await new Promise((r) => one.once("exit", r));
  await assert.rejects(fetch("http://localhost:8782/"));
});
