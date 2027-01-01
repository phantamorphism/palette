// Puts the library together in dist/: one script, one stylesheet, the examples, and an index for agents. Needs nothing but Node.
import fs from "node:fs";
import path from "node:path";

const root = import.meta.dirname, at = (...p) => path.join(root, ...p), read = (...p) => fs.readFileSync(at(...p), "utf8");
const escape = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const head = (what) => `/*! Palette${what}. MIT licence. ${read("LICENSE").match(/^Copyright.*$/m)[0]} */\n`;
/** Files of src/ one after the other, without their imports. So no two may use the same name at the top, and the test loads the result. */
const joined = (files) => files.map((file) => read("src", file).replace(/^import .*\n/gm, "").replace(/^export (?=const|function|class|async)/gm, "").trim()).join("\n\n");

/** All of it: the files that index.js names. */
export function script(css) {
  const index = read("src/index.js"), names = [], seen = [];
  for (const [, list] of index.matchAll(/^export \{([^}]+)\}/gm)) names.push(...list.split(",").map((s) => s.trim()));
  for (const [, file] of index.matchAll(/^(?:export .* from|import) "\.\/([\w-]+\.js)";/gm)) if (!seen.includes(file)) seen.push(file);
  return `${head(` ${JSON.parse(read("package.json")).version}`)}/** The stylesheet, for useStyles(). */\nconst CSS_TEXT = ${JSON.stringify(css)};\n\n${joined(seen)}\n\nexport { ${names.sort().join(", ")} };\n`;
}

/** The elements that can also be had alone, for a page with no room for the rest, and what each of those files gives. */
export const ALONE = { icon: ["defineIcons", "icon", "iconNames"], tabs: [] };
/** One of them, without a version in it, since a new one is only written into palette.js. It comes with what it is made with, and not with the stylesheet. */
export function alone(name) {
  const code = joined(["base.js", `${name}.js`]).replace(/^\/\*\*(?:(?!\*\/)[^])*\*\/\nfunction useStyles.*\n/m, "");
  return `${head(`, only ui-${name}`)}${code}\n\nexport { ${ALONE[name].join(", ")} };\n`;
}

/** Every token: its name, its value for light and for dark, and what it is for. */
export function tokens(css = read("src/tokens.css")) {
  const all = [];
  let group = "";
  for (const line of css.split("\n")) {
    const title = line.match(/^ {2}\/\* (.+?) \*\/$/);
    if (title) { group = title[1].split(". ")[0]; continue; }
    if (/^:root, \[data-theme\]/.test(line)) group = "Worked out from the others";
    const [, name, value, about = ""] = line.match(/^ {2}(--ui-[\w-]+): (.+?);(?: \/\* (.+?) \*\/)?$/) ?? [];
    if (name) all.push({ name, group, about, value, ...both(value) });
  }
  return all;
}
/** "light-dark(a, b)" as { light: a, dark: b }. */
export function both(value) {
  const inside = value.match(/^light-dark\((.*)\)$/)?.[1];
  if (!inside) return { light: value, dark: value };
  let depth = 0;
  for (let i = 0; i < inside.length; i++) { if (inside[i] === "(") depth++; else if (inside[i] === ")") depth--; else if (inside[i] === "," && !depth) return { light: inside.slice(0, i).trim(), dark: inside.slice(i + 1).trim() }; }
}

/** examples/parts/*.html: a comment with a title, a group and when to use it, and then the example itself. */
export function parts() {
  const all = fs.readdirSync(at("examples/parts")).filter((f) => f.endsWith(".html")).sort().map((file) => {
    const [, title, group, about, code] = read("examples/parts", file).match(/^<!--\n(.+)\n(.+)\n([\s\S]+?)\n-->\n([\s\S]+)$/) ?? [];
    if (!code) throw new Error(`examples/parts/${file} has to start with a comment: title, group, and when to use it.`);
    return { id: file.replace(/^\d+-|\.html$/g, ""), title, group, about: about.replace(/\s*\n\s*/g, " "), code: code.trim() };
  });
  // They all stand on one page.
  const ids = ["tokens", ...all.map((p) => p.id), ...all.flatMap((p) => [...p.code.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))], twice = ids.find((id, i) => ids.indexOf(id) !== i);
  if (twice) throw new Error(`Two things in the examples have the id "${twice}".`);
  return all;
}
const inline = (s) => escape(s).replace(/`([^`]+)`/g, "<code>$1</code>");

/** The page with all of them. */
export function examples() {
  const all = parts(), list = tokens(), groups = [...new Set(all.map((p) => p.group))];
  const nav = `<ul class="ui-list"><li><a class="ui-item" href="#tokens"><span class="ui-item-text">Tokens</span></a></li></ul>${groups.map((g) => `<p class="ui-label navtitle">${escape(g)}</p><ul class="ui-list">${all.filter((p) => p.group === g).map((p) => `<li><a class="ui-item" href="#${p.id}"><span class="ui-item-text">${escape(p.title)}</span></a></li>`).join("")}</ul>`).join("")}`;
  const swatch = (t) => (/^(light-dark|color-mix|transparent)/.test(t.value) ? `<i class="swatch" style="background:var(${t.name})"></i>` : t.name.startsWith("--ui-round") ? `<i class="swatch" style="border-radius:var(${t.name})"></i>` : "");
  const table = [...new Set(list.map((t) => t.group))].map((g) => `<details class="ui-group"${/stand on|meaning/.test(g) ? " open" : ""}><summary class="ui-item">${escape(g)}</summary><table class="ui-table"><tr><td></td><th>Token</th><th>For</th></tr>${list.filter((t) => t.group === g).map((t) => `<tr><td>${swatch(t)}</td><td><code class="ui-mono">${t.name}</code></td><td>${escape(t.about)}</td></tr>`).join("")}</table></details>`).join("");
  const sections = all.map((p) => `<section id="${p.id}" class="part"><h2 class="ui-title">${escape(p.title)}</h2><p class="about">${inline(p.about)}</p><div class="live">${p.code}</div><details class="code"><summary>Code</summary><pre class="ui-code" tabindex="0">${escape(p.code)}</pre></details></section>`).join("\n");
  return read("examples/index.html").replace("<!--NAV-->", () => nav).replace("<!--TOKENS-->", () => table).replace("<!--PARTS-->", () => sections);
}

function forAgents() {
  const all = parts();
  return `# Palette

> Tokens, styles for plain HTML and a few custom elements, for pages with or without a framework. Load \`palette.css\`, then \`palette.js\` as a module. Every example below runs as it is.

${read("docs/use.md").replace(/^# .*\n+/, "")}
## Tokens

${tokens().map((t) => `- \`${t.name}\`: ${t.about || "one of eight, picked by colorOf(name)"}`).join("\n")}

${all.map((p) => `## ${p.title}\n\n${p.about}\n\n\`\`\`html\n${p.code}\n\`\`\``).join("\n\n")}
`;
}

export function build() {
  const css = `${read("src/tokens.css")}\n${read("src/ui.css")}`;
  fs.rmSync(at("dist"), { recursive: true, force: true }); // all of it is made here
  fs.mkdirSync(at("dist/examples"), { recursive: true });
  fs.writeFileSync(at("dist/palette.css"), css);
  fs.writeFileSync(at("dist/palette.js"), script(css));
  for (const name of Object.keys(ALONE)) fs.writeFileSync(at("dist", `${name}.js`), alone(name));
  fs.writeFileSync(at("dist/llms.txt"), forAgents());
  fs.copyFileSync(at("src/fonts.css"), at("dist/fonts.css"));
  for (const d of ["fonts", "licenses"]) fs.cpSync(at(d === "fonts" ? "src/fonts" : d), at("dist", d), { recursive: true });
  const page = examples();
  fs.writeFileSync(at("dist/examples/index.html"), page);
  fs.writeFileSync(at("cell/examples.html"), page); // committed, so that Cell needs no build either
  for (const f of ["page.css", "page.js", "alone.html", "workspace.html", "workspace.js"]) fs.copyFileSync(at("examples", f), at("dist/examples", f));
}
if (process.argv[1] === import.meta.filename) { build(); console.log("Built dist/."); }
