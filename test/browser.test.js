// The examples, tried in a real browser with a real keyboard.
//   npx playwright install chromium     once, or CHROME=/path/to/a/chrome
//   BROWSER=webkit npm test             the same in another one that Playwright has
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { after, before, test } from "node:test";
import { buildSync } from "esbuild";
import playwright from "playwright";

const root = path.join(import.meta.dirname, ".."), port = 8781, home = `http://localhost:${port}/dist/examples/`;
let server, browser;

before(async () => {
  server = spawn(process.execPath, [path.join(root, "examples/serve.js")], { env: { ...process.env, PORT: port }, stdio: ["ignore", "pipe", "inherit"] });
  await new Promise((ready, not) => { server.stdout.once("data", ready); server.once("exit", () => not(new Error("The examples didn't start."))); });
  // For the test with React only.
  buildSync({ entryPoints: [path.join(root, "test/react.tsx")], bundle: true, format: "esm", jsx: "automatic", outfile: path.join(root, "dist/examples/react-test.js"), define: { "process.env.NODE_ENV": '"development"' } });
  fs.writeFileSync(path.join(root, "dist/examples/react-test.html"), `<!doctype html><html lang="en"><title>React</title><link rel="icon" href="data:,"><link rel="stylesheet" href="../palette.css"><body class="ui"><div id="root"></div><script type="module" src="../palette.js"></script><script type="module" src="react-test.js"></script>`);
  const kind = process.env.BROWSER ?? "chromium";
  browser = await playwright[kind].launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ["--no-sandbox"] } : {});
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
  await page.waitForFunction(() => customElements.get("ui-composer"));
  return page;
}
/** What has the keyboard, in shadow roots too, by its name. */
const focused = (page) => page.evaluate(() => { let el = document.activeElement; while (el?.shadowRoot?.activeElement) el = el.shadowRoot.activeElement; return el.getAttribute("aria-label") ?? (el.textContent.trim() || el.id || el.localName); });
const keys = async (page, ...all) => { for (const k of all) await page.keyboard.press(k); };

const axe = fs.readFileSync(path.join(root, "node_modules/axe-core/axe.min.js"), "utf8");
for (const look of ["", "signal", "gouache", "atlas", "artifacts", "cell", "system-models"]) for (const colorScheme of ["light", "dark"]) test(`axe finds nothing: ${look || "its own look"}, ${colorScheme}`, async (t) => {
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

test("brands: the switch changes the colors and the letters, with the keyboard too, and comes back next time", async (t) => {
  const page = await open(t, "brands.html"), now = () => page.evaluate(() => { const s = getComputedStyle(document.querySelector(".app .ui-side")); return [document.getElementById("name").textContent, s.backgroundColor, s.fontFamily.split(",")[0]]; });
  assert.deepEqual(await now(), ["Signal", "rgb(255, 204, 0)", "Overpass"]);
  await page.getByRole("radio", { name: "Signal" }).focus();
  await keys(page, "ArrowRight");
  assert.deepEqual(await now(), ["Gouache", "rgb(255, 181, 167)", "Parkinsans"]);
  await keys(page, "ArrowRight");
  assert.deepEqual(await now(), ["Atlas", "rgb(14, 61, 77)", "Piazzolla"]);
  assert.ok(await page.evaluate(async () => { await document.fonts.ready; return document.fonts.check("16px Piazzolla"); }));
  await page.reload();
  await page.waitForFunction(() => document.getElementById("name").textContent === "Atlas");
  await page.goto(`${home}workspace.html`);
  assert.equal(await page.inputValue("#looks"), "atlas");
});

for (const look of ["signal", "gouache", "atlas"]) for (const colorScheme of ["light", "dark"]) test(`axe finds nothing on the page with the brands: ${look}, ${colorScheme}`, async (t) => {
  const page = await open(t, `brands.html#${look}`, { colorScheme, reducedMotion: "reduce" });
  await page.evaluate(axe);
  assert.deepEqual(await page.evaluate(async () => (await axe.run(document)).violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} (${n.any[0]?.message ?? ""})`).join("; ")}`)), []);
});

test("a side of its own ground: what is in it takes the side's colors", async (t) => {
  const page = await open(t, "", { colorScheme: "light" });
  await page.evaluate(() => { localStorage.setItem("examples:look", "atlas"); });
  await page.reload();
  const [scheme, text, outside] = await page.evaluate(() => { const at = (el) => getComputedStyle(el); return [at(document.querySelector("#small-shell nav")).colorScheme, at(document.querySelector("#small-shell nav [title=Chat]")).color, at(document.querySelector("#list .ui-group a")).color]; });
  assert.equal(scheme, "dark");
  assert.notEqual(text, outside);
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

test("a part of the page can be dark while the rest is light", async (t) => {
  const page = await open(t, "", { colorScheme: "light" });
  const colors = await page.evaluate(() => { const make = (dark) => { const el = document.body.appendChild(document.createElement("button")); el.className = "ui-button"; if (dark) el.dataset.theme = "dark"; return getComputedStyle(el).backgroundColor; }; return [make(false), make(true)]; });
  assert.notEqual(colors[0], colors[1]);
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
