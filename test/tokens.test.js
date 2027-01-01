// The tokens and the looks: everything that is used is there, and text can be read in all of them.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { ALONE, alone, both, script, tokens } from "../build.js";

const at = (...p) => path.join(import.meta.dirname, "..", ...p), read = (...p) => fs.readFileSync(at(...p), "utf8");
const base = tokens(), looks = fs.readdirSync(at("looks"));

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const mix = (a, b, part) => a.map((v, i) => v * part + b[i] * (1 - part));
const light = (c) => { const [r, g, b] = c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

for (const look of ["", ...looks]) for (const theme of ["light", "dark"]) test(`text can be read: ${look || "its own look"}, ${theme}`, () => {
  const own = look ? Object.fromEntries([...read("looks", look).matchAll(/(--ui-[\w-]+): ([^;]+);/g)].map(([, name, value]) => [name, both(value)[theme]])) : {};
  const color = (name) => { const v = own[`--ui-${name}`] ?? base.find((t) => t.name === `--ui-${name}`)[theme]; assert.match(v, /^#[0-9a-f]{6}$/, `${name}: ${v}`); return channels(v); };
  const bad = [];
  const need = (what, a, b, least) => { const c = contrast(a, b); if (c < least) bad.push(`${what}: ${c.toFixed(2)}, and ${least} is the least`); };
  for (const ground of ["page", "surface", "field"]) {
    const g = color(ground);
    for (const text of ["text", "soft", "faint", "bad"]) need(`${text} on ${ground}`, color(text), g, 4.5);
    need(`soft on a hovered row on ${ground}`, color("soft"), mix(color("text"), g, 0.06), 4.5);
    need(`text on a picked row on ${ground}`, color("text"), mix(color("text"), g, 0.1), 7);
    need(`soft on a picked row on ${ground}`, color("soft"), mix(color("text"), g, 0.1), 4.5);
    for (const mark of ["edge", "focus", "ok", "wait", "accent", "mark"]) need(`${mark} on ${ground}`, color(mark), g, 3);
  }
  need("text on the accent", color("on-accent"), color("accent"), 4.5);
  need("text on a danger button", color("page"), color("bad"), 4.5);
  for (const tone of ["accent", "ok", "wait", "bad"]) need(`text on a notice, ${tone}`, color("text"), mix(color(tone), color("field"), 0.11), 4.5);
  for (let i = 1; i <= 8; i++) { need(`a face, who-${i}`, color(`who-${i}`), mix(color(`who-${i}`), color("page"), 0.17), 4.5); need(`a chip's second word, who-${i}`, color("soft"), mix(color(`who-${i}`), color("page"), 0.14), 4.5); }
  assert.deepEqual(bad, []);
});

test("every token that is used exists, and every one but the last few says what it is for", () => {
  const names = new Set([...base.map((t) => t.name), "--ui-avatar", "--ui-gap", "--ui-side-over"]);
  for (const file of ["src/ui.css", ...fs.readdirSync(at("src")).filter((f) => f.endsWith(".js")).map((f) => `src/${f}`), "examples/page.css"]) for (const [, name] of read(file).matchAll(/var\((--ui-[\w-]*\w)(?=[,)])/g)) assert.ok(names.has(name), `${file}: ${name}`);
  for (const look of looks) for (const [, name] of read("looks", look).matchAll(/(--ui-[\w-]+):/g)) assert.ok(names.has(name), `${look}: ${name}`);
  for (const t of base) assert.ok(t.about || /^--ui-(who|space)-/.test(t.name), t.name);
});

test("only the tokens hold colors", () => {
  const css = read("src/ui.css").replace(/\/\*[\s\S]*?\*\//g, "");
  assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|\brgba?\(/gi), null);
});

test("what is committed in dist/ is what the sources make", () => {
  const css = `${read("src/tokens.css")}\n${read("src/ui.css")}`;
  assert.equal(read("dist/palette.css"), css);
  assert.equal(read("dist/palette.js"), script(css));
  assert.deepEqual(JSON.parse(read("package.json")).dependencies ?? {}, {});
  assert.doesNotMatch(read("dist/palette.js"), /^\s*import\b/m);
  for (const name of Object.keys(ALONE)) {
    const code = read(`dist/${name}.js`);
    assert.equal(code, alone(name));
    assert.doesNotMatch(code, /^\s*import\b|CSS_TEXT/m);
    assert.ok(code.length < 11000, `${name}.js is there to be small, and has ${code.length}`);
  }
});

test("it loads where there is no page", async () => {
  const all = await import("../dist/palette.js");
  assert.equal(all.colorOf("Ada"), all.colorOf("Ada"));
  assert.match(all.colorOf("Ada"), /^var\(--ui-who-[1-8]\)$/);
  assert.deepEqual(Object.keys(await import("../dist/icon.js")), ALONE.icon);
  assert.deepEqual(Object.keys(await import("../dist/tabs.js")), ALONE.tabs);
});

test("a project that installs it can load all that it needs, by name", () => {
  const { name } = JSON.parse(fs.readFileSync(new URL("../package.json", import.meta.url), "utf8")), fonts = fs.readFileSync(new URL("../dist/fonts.css", import.meta.url), "utf8");
  const files = ["palette.css", "icon.js", "tabs.js", "fonts.css", "llms.txt", "looks/cell.css", ...[...fonts.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1])];
  assert.ok(files.length > 4);
  for (const file of files) assert.ok(fs.existsSync(new URL(import.meta.resolve(`${name}/${file}`))), file);
});
