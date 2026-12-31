// The tokens and the looks: everything that is used is there, and text can be read in all of them.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { both, script, tokens } from "../build.js";

const at = (...p) => path.join(import.meta.dirname, "..", ...p), read = (...p) => fs.readFileSync(at(...p), "utf8");
const base = tokens(), looks = fs.readdirSync(at("looks")).filter((f) => f.endsWith(".css"));

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const mix = (a, b, part) => a.map((v, i) => v * part + b[i] * (1 - part));
const light = (c) => { const [r, g, b] = c.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

/** A look's tokens over the library's own, for one theme. Each value is worked out to a color, over what it lies on. */
function colors(look, theme) {
  const all = Object.fromEntries(base.map((t) => [t.name, t.value]));
  if (look) for (const [, name, value] of read("looks", look).matchAll(/(--ui-[\w-]+): ([^;]+);/g)) if (name !== "--ui-time") all[name] = value;
  const plain = (value, scheme) => both(value.replace(/var\((--ui-[\w-]+)\)/g, (_, name) => plain(all[name], scheme)))[scheme];
  const paint = (value, over) => {
    if (/^#[0-9a-f]{6}$/.test(value)) return channels(value);
    const [, one, part, two] = value.match(/^color-mix\(in srgb, (#[0-9a-f]{6}) (\d+)%, (transparent|#[0-9a-f]{6})\)$/) ?? [];
    assert.ok(one, `not a color: ${value}`);
    return mix(channels(one), two === "transparent" ? over : channels(two), part / 100);
  };
  const part = (name) => parseFloat(all[`--ui-${name}`]) / 100;
  // In a side that is dark in the light theme too, every token has its dark value.
  const beside = all["--ui-side-scheme"] === "dark" ? "dark" : theme;
  return { part, color: (name, over) => paint(plain(all[`--ui-${name}`], theme), over), side: (name, over) => paint(plain(all[`--ui-${name}`], beside), over) };
}

for (const look of ["", ...looks]) for (const theme of ["light", "dark"]) test(`text can be read: ${look || "its own look"}, ${theme}`, () => {
  const { color, side, part } = colors(look, theme), bad = [];
  const need = (what, a, b, least) => { const c = contrast(a, b); if (c < least) bad.push(`${what}: ${c.toFixed(2)}, and ${least} is the least`); };
  for (const ground of ["page", "surface", "field", "card"]) {
    const g = color(ground), hover = color("hover", g), picked = color("picked", g);
    for (const text of ["text", "soft", "bad"]) need(`${text} on ${ground}`, color(text), g, 4.5);
    need(`soft on a hovered row on ${ground}`, color("soft"), hover, 4.5);
    need(`text on a picked row on ${ground}`, color("on-picked"), picked, 7);
    need(`soft on a picked row on ${ground}`, color("soft-picked"), picked, 4.5);
    for (const mark of ["edge", "focus", "ok", "wait", "accent"]) need(`${mark} on ${ground}`, color(mark), g, 3);
  }
  need("text on code", color("text"), color("code"), 7);
  need("text on the accent", color("on-accent"), color("accent"), 4.5);
  need("text on the accent, hovered", color("on-accent"), mix(color("accent"), color("on-accent"), 0.86), 4.5);
  need("text on a danger button", color("page"), color("bad"), 4.5);
  need("text in a message of yours", color("on-mine"), color("mine"), 7);
  for (const tone of ["accent", "ok", "wait", "bad"]) need(`text on a notice, ${tone}`, color("text"), mix(color(tone), color("field"), 0.11), 4.5);

  const ground = side("side-ground"), field = side("side-field"), picked = side("side-picked", ground);
  for (const [name, g] of [["the side", ground], ["a field in the side", field], ["a hovered row in the side", side("side-hover", ground)]]) for (const text of ["side-text", "side-soft"]) need(`${text} on ${name}`, side(text), g, 4.5);
  need("text on a picked row in the side", side("side-on-picked"), picked, 7);
  need("soft on a picked row in the side", side("side-soft-picked"), picked, 4.5);
  need("text on the accent in the side", side("side-on-accent"), side("side-accent"), 4.5);
  for (const mark of ["side-edge", "side-focus", "side-accent", "ok", "wait", "bad"]) need(`${mark} on the side`, side(mark), ground, 3);

  for (let i = 1; i <= 8; i++) for (const [where, of] of [["", color], [" in the side", side]]) {
    const who = of(`who-${i}`), page = of("page");
    need(`a face, who-${i}${where}`, mix(who, page, part("face-letter")), mix(who, page, part("face")), 4.5);
    if (!where) { need(`a chip's second word, who-${i}`, color("soft"), mix(who, page, part("chip")), 4.5); need(`a chip, who-${i}`, color("text"), mix(who, page, part("chip")), 7); }
  }
  assert.deepEqual(bad, []);
});

test("every token that is used exists, and every one but the last few says what it is for", () => {
  const names = new Set([...base.map((t) => t.name), "--ui-avatar", "--ui-gap"]);
  for (const file of ["src/ui.css", ...fs.readdirSync(at("src")).filter((f) => f.endsWith(".js")).map((f) => `src/${f}`), "examples/page.css"]) for (const [, name] of read(file).matchAll(/var\((--ui-[\w-]*\w)(?=[,)])/g)) assert.ok(names.has(name), `${file}: ${name}`);
  for (const look of looks) for (const [, name] of read("looks", look).matchAll(/(--ui-[\w-]+):/g)) assert.ok(names.has(name), `${look}: ${name}`);
  for (const look of looks) for (const [, file] of read("looks", look).matchAll(/url\(([^)]+)\)/g)) assert.ok(fs.existsSync(at("looks", file)), `${look}: ${file}`);
  for (const t of base) assert.ok(t.about || /^--ui-(who|space)-/.test(t.name), t.name);
});

test("only the tokens hold colors", () => {
  const css = read("src/ui.css").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\.ui-toast\.ui-is-bad \{[^}]+\}/, "");
  assert.deepEqual(css.match(/#[0-9a-f]{3,8}\b|\brgba?\(/gi), null);
});

test("what is committed in dist/ is what the sources make", () => {
  const css = `${read("src/tokens.css")}\n${read("src/ui.css")}`;
  assert.equal(read("dist/palette.css"), css);
  assert.equal(read("dist/palette.js"), script(css));
  assert.deepEqual(JSON.parse(read("package.json")).dependencies ?? {}, {});
  assert.doesNotMatch(read("dist/palette.js"), /^\s*import\b/m);
});

test("it loads where there is no page", async () => {
  const all = await import("../dist/palette.js");
  assert.equal(all.colorOf("Ada"), all.colorOf("Ada"));
  assert.match(all.colorOf("Ada"), /^var\(--ui-who-[1-8]\)$/);
});
