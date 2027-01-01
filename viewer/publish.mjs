// Puts the whole screen in one HTML file, for a place that serves only one. Usage: node publish.mjs out.html
// The screen itself needs none of this: serve this folder as it is.
import { readFileSync, writeFileSync } from "node:fs";
const read = (f, as = "utf8") => readFileSync(new URL(f, import.meta.url), as);
const css = (read("tokens.css") + read("viewer.css") + read("choose.css")).replace(/url\(([\w.]+)\)/g, (_, f) => `url(data:font/woff2;base64,${read(f, "base64")})`);
// Each file keeps its own scope, since two of them use the same short names. Only lines about these files are taken out: a document may show code that imports.
const plain = (f) => read(f).replace(/^import \{[^}]*\} from "\.\/[\w.]+";\n/gm, "").replace(/^export (?=const |function )/gm, "");
const scope = (f, names) => `const { ${names} } = (() => {\n${plain(f)}\nreturn { ${names} };\n})();`;
const js = [scope("icons.js", "ICONS"), scope("ai.js", "ai, MARKS"), scope("choose.js", "choose, OPTIONS"), scope("documents.js", "DOCUMENTS, TYPES")].join("\n");
const about = "A viewer for shared documents: a list, one document, its history and drafts, and a chat that changes it. People and an agent edit the same page, and their color shows who changed what. Light and dark, desktop and phone. The documents are examples and the agent is only acted out.";
const notices = ["geist", "radix-themes", "radix-colors", "phosphor-icons"].map((f) => `${f}\n\n${read(`licenses/${f}.txt`)}`).join("\n\n---\n\n");
// A new version of the page reloads it. What somebody was writing, and where, comes back.
const again = `
const { hot } = globalThis.claude ?? {};
hot?.snapshot?.(() => ({ doc: view.doc?.name, draft: view.draft, panel: view.panel, typed: document.querySelector("#dock textarea")?.value ?? "", theme }));
hot?.ready?.((d) => { if (!d?.doc) return; const was = docs.find((x) => x.name === d.doc); if (!was) return; paint(d.theme ?? "auto"); view.typed = d.typed; open(was, was.drafts[d.draft] ? d.draft : null); if (d.panel) panel(d.panel); });`;
let html = read("index.html").replace(/<link rel="stylesheet"[^>]*>\n/g, "").replace("</title>", `</title>\n<meta name="claude:search" content="${about}">`);
html = html.replace("</head>", () => `<style>\n${css}</style>\n<!--\n${notices.replaceAll("--", "- -")}\n-->\n</head>`).replace(/<script type="module"[^>]*><\/script>/, () => `<script type="module">\n${js}\n{\n${plain("viewer.js")}${again}\n}\n</script>`);
writeFileSync(process.argv[2], html);
console.log(process.argv[2], `${Math.round(html.length / 1024)} KB`);
