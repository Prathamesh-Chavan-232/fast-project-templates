import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import Link from "next/link";
import { ThemeProvider } from "@/theme/theme-provider";
import { ThemeToggle } from "@/theme/theme-toggle";
import "./globals.css";

// Feed next/font into the design tokens (tokens.css reads --loaded-font-*)
const inter = Inter({ subsets: ["latin"], variable: "--loaded-font-base" });
const syne = Syne({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--loaded-font-accent" });

// Sets data-theme before first paint (see fast-project-templates/shared/theme/init-snippet.html)
const THEME_INIT = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}})()`;

export const metadata: Metadata = {
  title: { default: "Fastproject App", template: "%s · Fastproject App" },
  description: "Fastproject App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="flex min-h-svh flex-col">
        <ThemeProvider>
          <header className="border-b border-border">
            <nav className="content-wrapper flex items-center justify-between py-4 [--content-width:72rem]">
              <Link href="/" className="font-accent text-fs-300 font-bold text-foreground no-underline">
                Fastproject App
              </Link>
              <ThemeToggle />
            </nav>
          </header>
          <main className="flex-1">{children}</main>
          <footer className="border-t border-border py-6 text-center text-fs-200 text-muted-foreground">
            © {new Date().getFullYear()} Fastproject App
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
