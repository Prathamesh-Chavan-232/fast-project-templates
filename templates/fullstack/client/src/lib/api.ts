// Tiny typed fetch wrapper. Same-origin /api in dev (Vite proxy) and prod (Express serves the client).
export type Item = { id: number; name: string; created_at: string };

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  items: {
    list: () => request<Item[]>("/items"),
    create: (name: string) =>
      request<Item>("/items", { method: "POST", body: JSON.stringify({ name }) }),
  },
};
