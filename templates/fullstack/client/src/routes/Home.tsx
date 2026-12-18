import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { api, type Item } from "@/lib/api";

export function Home() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.items
      .list()
      .then(setItems)
      .catch((e: Error) => setError(e.message));
  }, []);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      const item = await api.items.create(name.trim());
      setItems((prev) => [item, ...prev]);
      setName("");
      setError(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <section className="content-wrapper flow py-16">
      <h1>Fastproject App</h1>
      <p className="text-muted-foreground">
        React client ↔ Express API ↔ Postgres. Edit <code>client/src/routes/Home.tsx</code> and{" "}
        <code>server/src/routes/items.ts</code>.
      </p>

      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New item"
          aria-label="New item"
          className="h-10 flex-1 rounded-md border border-input bg-card px-3"
        />
        <Button type="submit">Add</Button>
      </form>

      {error && (
        <p role="alert" className="text-destructive">
          {error}: is the server running and the database up (<code>pnpm db:up</code>)?
        </p>
      )}

      <ul className="divide-y divide-border rounded-lg border border-border bg-card">
        {items.length === 0 && <li className="p-3 text-muted-foreground">No items yet.</li>}
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 p-3">
            <span>{item.name}</span>
            <time className="text-fs-200 text-muted-foreground">
              {new Date(item.created_at).toLocaleString()}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
