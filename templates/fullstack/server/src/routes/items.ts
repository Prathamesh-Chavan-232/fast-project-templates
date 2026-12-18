import { Router } from "express";
import { pool } from "../db.ts";

export const items = Router();

items.get("/", async (_req, res) => {
  const { rows } = await pool.query("SELECT id, name, created_at FROM items ORDER BY id DESC LIMIT 100");
  res.json(rows);
});

items.post("/", async (req, res) => {
  const name = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  if (!name) {
    res.status(400).json({ error: "name is required" });
    return;
  }
  const { rows } = await pool.query(
    "INSERT INTO items (name) VALUES ($1) RETURNING id, name, created_at",
    [name],
  );
  res.status(201).json(rows[0]);
});
