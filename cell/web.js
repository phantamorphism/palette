// The examples as an app in Cell. Cell bundles this file, so what it serves is named here one by one: the same as
// examples/serve.js, at the same addresses. examples.html is made by `npm run build` and committed, so nothing has to run first.
import examples from "./examples.html";
import alone from "../examples/alone.html";
import workspace from "../examples/workspace.html";
import pageCss from "../examples/page.css";
import pageJs from "../examples/page.js" with { type: "text" };
import workspaceJs from "../examples/workspace.js" with { type: "text" };
import css from "../dist/palette.css";
import js from "../dist/palette.js" with { type: "text" };
import iconJs from "../dist/icon.js" with { type: "text" };
import tabsJs from "../dist/tabs.js" with { type: "text" };
import fontsCss from "../dist/fonts.css";
import geist from "../dist/fonts/Geist.woff2" with { type: "bytes" };
import geistMono from "../dist/fonts/GeistMono.woff2" with { type: "bytes" };
import geistSerif from "../dist/fonts/GeistSerif.woff2" with { type: "bytes" };
import artifacts from "../looks/artifacts.css";
import cell from "../looks/cell.css";
import systemModels from "../looks/system-models.css";

const TYPES = { html: "text/html; charset=utf-8", js: "text/javascript; charset=utf-8", css: "text/css; charset=utf-8", woff2: "font/woff2" };
const FILES = {
  "/dist/examples/index.html": examples,
  "/dist/examples/alone.html": alone,
  "/dist/examples/workspace.html": workspace,
  "/dist/examples/page.css": pageCss,
  "/dist/examples/page.js": pageJs,
  "/dist/examples/workspace.js": workspaceJs,
  "/dist/palette.css": css,
  "/dist/palette.js": js,
  "/dist/icon.js": iconJs,
  "/dist/tabs.js": tabsJs,
  "/dist/fonts.css": fontsCss,
  "/dist/fonts/Geist.woff2": geist,
  "/dist/fonts/GeistMono.woff2": geistMono,
  "/dist/fonts/GeistSerif.woff2": geistSerif,
  "/looks/artifacts.css": artifacts,
  "/looks/cell.css": cell,
  "/looks/system-models.css": systemModels,
};

export default {
  fetch(request) {
    const { pathname } = new URL(request.url);
    if (pathname === "/") return new Response(null, { status: 302, headers: { location: "/dist/examples/" } });
    const name = pathname.endsWith("/") ? `${pathname}index.html` : pathname;
    if (!Object.hasOwn(FILES, name)) return new Response("Not here.", { status: 404 });
    return new Response(FILES[name], { headers: { "content-type": TYPES[name.split(".").at(-1)], "cache-control": "no-store" } });
  },
};
