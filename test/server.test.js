import { test, before, after } from "node:test"; import assert from "node:assert/strict";
import http from "node:http";
import { createServer } from "../server.js";

let server, port;
before(() => new Promise(r => { server = createServer().listen(0, "127.0.0.1", () => { port = server.address().port; r(); }); }));
after(() => new Promise(r => server.close(r)));

// Raw request so the client does not normalize "/../" away before it reaches the server.
const get = p => new Promise((resolve, reject) => {
  http.get({ host: "127.0.0.1", port, path: p }, res => {
    let body = ""; res.on("data", c => body += c); res.on("end", () => resolve({ status: res.statusCode, body }));
  }).on("error", reject);
});

test("refuses /../package.json", async () => {
  const r = await get("/../package.json");
  assert.equal(r.status, 403); assert.doesNotMatch(r.body, /habit-app/);
});
test("refuses encoded and backslash traversal", async () => {
  for (const p of ["/%2e%2e/package.json", "/src/..%5c..%5cpackage.json"]) assert.equal((await get(p)).status, 403, p);
});
test("refuses /.git/config", async () => assert.equal((await get("/.git/config")).status, 404));
test("refuses files outside index.html and src/", async () => assert.equal((await get("/package.json")).status, 404));
test("serves /src/app.js", async () => {
  const r = await get("/src/app.js");
  assert.equal(r.status, 200); assert.ok(r.body.length > 0);
});
test("serves / as index.html", async () => assert.equal((await get("/")).status, 200));
