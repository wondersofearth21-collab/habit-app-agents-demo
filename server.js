import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
http.createServer((req, res) => {
  const p = req.url === "/" ? "/index.html" : req.url.split("?")[0];
  const f = path.join(process.cwd(), p);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(f)] || "text/plain" }); res.end(d); });
}).listen(5173, () => console.log("http://localhost:5173"));
