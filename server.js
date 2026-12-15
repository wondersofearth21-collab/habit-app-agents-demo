import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const ROOT = path.dirname(fileURLToPath(import.meta.url));
const send = (res, code, msg) => { res.writeHead(code); res.end(msg); };

// Map a request URL to a file under ROOT, or an HTTP status if it must be refused.
export function resolveRequest(url) {
  let p;
  try { p = decodeURIComponent(url.split("?")[0]); } catch { return 400; }
  if (p.includes("\0")) return 400;
  if (p === "/") p = "/index.html";
  const f = path.resolve(ROOT, "." + p);
  const rel = path.relative(ROOT, f);
  if (rel.startsWith("..") || path.isAbsolute(rel)) return 403;
  const parts = rel.split(path.sep);
  const allowed = rel === "index.html" || (parts[0] === "src" && parts.length > 1);
  if (!allowed || parts.some(s => s.startsWith("."))) return 404;
  return f;
}

export function createServer() {
  return http.createServer((req, res) => {
    const f = resolveRequest(req.url);
    if (typeof f === "number") return send(res, f, f === 403 ? "forbidden" : f === 400 ? "bad request" : "not found");
    fs.readFile(f, (e, d) => { if (e) return send(res, 404, "not found");
      res.writeHead(200, { "Content-Type": types[path.extname(f)] || "text/plain" }); res.end(d); });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  createServer().listen(5173, "127.0.0.1", () => console.log("http://127.0.0.1:5173"));
}
