// Builds the library and shows its examples. One process, and nothing stays behind: Ctrl+C, closing the terminal or `kill` ends it.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { build } from "../build.js";

const port = Number(process.env.PORT ?? 8780), root = path.join(import.meta.dirname, "..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".woff2": "font/woff2" };
build();

const server = http.createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://localhost");
  if (pathname === "/") return response.writeHead(302, { location: "/dist/examples/" }).end();
  const file = path.join(root, path.normalize(pathname.endsWith("/") ? `${pathname}index.html` : pathname));
  // Only what the examples are made of, and nothing else of this folder.
  const mine = ["dist", "looks"].some((d) => file.startsWith(path.join(root, d) + path.sep));
  if (!mine || !TYPES[path.extname(file)] || !fs.existsSync(file)) return response.writeHead(404, { "content-type": "text/plain" }).end("Not here.");
  response.writeHead(200, { "content-type": TYPES[path.extname(file)], "cache-control": "no-store" }).end(fs.readFileSync(file));
});
server.on("error", (e) => {
  console.error(e.code === "EADDRINUSE" ? `Port ${port} is taken, maybe by an earlier one of these: lsof -ti tcp:${port}. Stop that, or choose another with PORT=8781.` : e.message);
  process.exit(1);
});
// Only this computer can reach it.
server.listen(port, "127.0.0.1", () => console.log(`Examples: http://localhost:${port}   Process ${process.pid}, Ctrl+C ends it.`));
