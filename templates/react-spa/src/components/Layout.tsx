import { Link, Outlet } from "react-router";
import { ThemeToggle } from "@/theme/theme-toggle";

export function Layout() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b border-border">
        <nav className="content-wrapper flex items-center justify-between py-4 [--content-width:72rem]">
          <Link to="/" className="font-accent text-fs-300 font-bold text-foreground no-underline">
            Fastproject App
          </Link>
          <ThemeToggle />
        </nav>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-border py-6 text-center text-fs-200 text-muted-foreground">
        © {new Date().getFullYear()} Fastproject App
      </footer>
    </div>
  );
}
