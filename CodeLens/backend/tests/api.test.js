const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { createApp } = require("../src/app");

// Runs with no GEMINI_API_KEY set, so every AI-backed endpoint exercises the
// deterministic fallback path — this is the "mocked AI response" for CI,
// and requires no real credentials or network access.
delete process.env.GEMINI_API_KEY;

let server;
let baseUrl;

before(() => {
  const app = createApp();
  server = http.createServer(app);
  return new Promise((resolve) => {
    server.listen(0, () => {
      baseUrl = `http://localhost:${server.address().port}`;
      resolve();
    });
  });
});

after(() => new Promise((resolve) => server.close(resolve)));

function request(method, path, body) {
  return new Promise((resolve, reject) => {
    const data = body ? JSON.stringify(body) : null;
    const req = http.request(
      `${baseUrl}${path}`,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          ...(data ? { "Content-Length": Buffer.byteLength(data) } : {}),
        },
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => (raw += chunk));
        res.on("end", () => {
          try {
            resolve({ status: res.statusCode, body: JSON.parse(raw) });
          } catch (err) {
            reject(err);
          }
        });
      }
    );
    req.on("error", reject);
    if (data) req.write(data);
    req.end();
  });
}

test("GET /health returns ok", async () => {
  const res = await request("GET", "/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});

test("POST /api/explain returns structured explanations", async () => {
  const res = await request("POST", "/api/explain", {
    language: "javascript",
    code: "let x = 10;\nconsole.log(x);",
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(Array.isArray(res.body.explanations));
  assert.equal(res.body.explanations.length, 2);
  assert.equal(res.body.explanations[0].line, 1);
});

test("POST /api/explain rejects empty code", async () => {
  const res = await request("POST", "/api/explain", { language: "javascript", code: "" });
  assert.equal(res.status, 400);
  assert.equal(res.body.success, false);
  assert.equal(res.body.errorCode, "INVALID_INPUT");
});

test("POST /api/debug returns structured debug info", async () => {
  const res = await request("POST", "/api/debug", {
    language: "javascript",
    code: "console.log(username);",
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok("hasError" in res.body);
  assert.ok("correctedCode" in res.body);
});

test("POST /api/explain-error returns structured translation", async () => {
  const res = await request("POST", "/api/explain-error", {
    language: "javascript",
    error: "ReferenceError: username is not defined",
  });
  assert.equal(res.status, 200);
  assert.equal(res.body.success, true);
  assert.ok(res.body.errorType);
  assert.ok(res.body.howToFix);
});

test("POST /api/explain-error rejects missing error text", async () => {
  const res = await request("POST", "/api/explain-error", { language: "javascript", error: "" });
  assert.equal(res.status, 400);
  assert.equal(res.body.errorCode, "INVALID_INPUT");
});

test("unknown route returns 404 envelope", async () => {
  const res = await request("GET", "/api/does-not-exist");
  assert.equal(res.status, 404);
  assert.equal(res.body.errorCode, "NOT_FOUND");
});
