import { existsSync } from "node:fs";
import { join } from "node:path";
import express, { type ErrorRequestHandler } from "express";
import { migrate, pool } from "./db.ts";
import { items } from "./routes/items.ts";

const app = express();
const port = Number(process.env.PORT ?? 3000);

app.disable("x-powered-by");
app.use(express.json({ limit: "1mb" }));

// --- API ---
app.get("/api/health", async (_req, res) => {
  await pool.query("SELECT 1");
  res.json({ ok: true });
});
app.use("/api/items", items);
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "Not found" });
});

// --- Client (production: serve the built SPA from client/dist) ---
const clientDist = join(import.meta.dirname, "..", "..", "client", "dist");
if (existsSync(clientDist)) {
  app.use(express.static(clientDist, { index: false, maxAge: "1h" }));
  // Missing build files must 404, not fall back to index.html
  app.use("/assets", (_req, res) => {
    res.status(404).type("text").send("Not found");
  });
  app.get("/{*splat}", (_req, res) => {
    res.sendFile(join(clientDist, "index.html"));
  });
}

// Express 5 forwards rejected promises from async handlers here
const onError: ErrorRequestHandler = (err, _req, res, next) => {
  if (res.headersSent) return next(err);
  // Client errors from middleware (malformed JSON, body too large, ...) carry a 4xx status
  if (err.status >= 400 && err.status < 500) {
    res.status(err.status).json({ error: err.expose ? err.message : "Bad request" });
    return;
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
};
app.use(onError);

await migrate();
const server = app.listen(port, () => {
  console.log(`server listening on http://localhost:${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    server.close(() => pool.end().then(() => process.exit(0)));
  });
}
