// The app for Cell: bundled as Cell does it, it answers with every file of the examples, and with nothing else.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { buildSync } from "esbuild";
import { examples } from "../build.js";

const at = (...p) => path.join(import.meta.dirname, "..", ...p);
const app = JSON.parse(fs.readFileSync(at("app.json"), "utf8"));

test("the app in Cell has all of the examples, and only those", async () => {
  // As in Cell's crates/host/src/build.rs, but for Node.
  const text = Object.fromEntries(["html", "txt", "css", "md", "sql", "svg"].map((e) => [`.${e}`, "text"]));
  const { outputFiles: [{ text: code }] } = buildSync({ entryPoints: [at(app.workers.web.main)], bundle: true, write: false, format: "esm", target: "node20", platform: "neutral", loader: text });
  const { default: worker } = await import(`data:text/javascript;base64,${Buffer.from(code).toString("base64")}`);
  const get = (name) => worker.fetch(new Request(`http://app${name}`));

  const files = { "/dist/examples/": Buffer.from(examples()) };
  const add = (to, from, not = []) => { for (const e of fs.readdirSync(at(from), { withFileTypes: true })) if (e.isFile() && !not.includes(e.name)) files[`${to}/${e.name}`] = fs.readFileSync(at(from, e.name)); };
  add("/dist/examples", "examples", ["index.html", "serve.js"]);
  add("/dist", "dist", ["llms.txt"]);
  add("/dist/fonts", "dist/fonts");
  add("/looks", "looks");
  for (const [name, bytes] of Object.entries(files)) {
    const answer = await get(name);
    assert.equal(answer.status, 200, `${name}: add it to cell/web.js`);
    assert.ok(bytes.equals(Buffer.from(await answer.arrayBuffer())), `${name} isn't the same. npm run build makes cell/examples.html`);
  }
  assert.equal((await get("/")).headers.get("location"), "/dist/examples/");
  for (const no of ["/package.json", "/dist/", "/src/index.js", "/constructor"]) assert.equal((await get(no)).status, 404, no);
});

test("its icon is a square PNG, as large as Cell wants it", () => {
  const png = fs.readFileSync(at(app.icon));
  assert.equal(png.toString("latin1", 1, 4), "PNG");
  assert.ok(png.readUInt32BE(16) >= 1024 && png.readUInt32BE(16) === png.readUInt32BE(20));
});
