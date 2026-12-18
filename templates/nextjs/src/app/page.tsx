import { Button } from "@/components/ui/button";

// Full class names so Tailwind can detect them
const swatches = [
  ["primary", "bg-primary"],
  ["secondary", "bg-secondary"],
  ["accent", "bg-accent"],
  ["muted", "bg-muted"],
  ["card", "bg-card"],
] as const;

export default function Home() {
  return (
    <section className="content-wrapper flow py-16">
      <h1>Fastproject App</h1>
      <p className="text-muted-foreground">
        Next.js + Tailwind v4, wired to the shared design tokens. Edit <code>src/app/page.tsx</code> to get
        started; API routes live in <code>src/app/api</code>.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
      </div>
      <div className="grid grid-cols-5 gap-2 [--flow-space:2em]">
        {swatches.map(([name, bg]) => (
          <div key={name} className="rounded-lg border border-border p-3 text-center text-fs-200">
            <div className={`mb-2 h-10 rounded-md ${bg}`} />
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}
