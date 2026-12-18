import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import pg from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set (see .env.example)");
}

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

// Without a listener, losing an idle connection (e.g. a Postgres restart) crashes the process.
// The pool drops the dead client and reconnects on the next query.
pool.on("error", (err) => console.error("idle db connection lost:", err.message));

/**
 * Minimal migrations: runs every server/migrations/*.sql once, in filename order,
 * and records it in the _migrations table. Add files like 002_users.sql.
 */
export async function migrate() {
  const dir = join(import.meta.dirname, "..", "migrations");
  const client = await pool.connect();
  try {
    await client.query(
      "CREATE TABLE IF NOT EXISTS _migrations (name text PRIMARY KEY, run_at timestamptz NOT NULL DEFAULT now())",
    );
    const done = new Set(
      (await client.query<{ name: string }>("SELECT name FROM _migrations")).rows.map((r) => r.name),
    );
    const files = (await readdir(dir)).filter((f) => f.endsWith(".sql")).sort();

    for (const file of files) {
      if (done.has(file)) continue;
      const sql = await readFile(join(dir, file), "utf8");
      await client.query("BEGIN");
      try {
        await client.query(sql);
        await client.query("INSERT INTO _migrations (name) VALUES ($1)", [file]);
        await client.query("COMMIT");
        console.log(`migrated ${file}`);
      } catch (err) {
        await client.query("ROLLBACK");
        throw new Error(`migration ${file} failed: ${(err as Error).message}`);
      }
    }
  } finally {
    client.release();
  }
}
