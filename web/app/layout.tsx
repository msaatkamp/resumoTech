import type { Metadata } from "next";
import { ThemeProvider } from "./components/ThemeProvider";
import { ThemeToggle } from "./components/ThemeToggle";
import { Sidebar } from "./components/Sidebar";
import { SearchBar } from "./components/SearchBar";
import { buildTree } from "@/lib/tree";
import { buildSearchIndex } from "@/lib/search-index";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Onboarding Dev — Guia Visual de Tecnologias",
    template: "%s · Onboarding Dev",
  },
  description:
    "Material de estudo para transição de carreira em tecnologia: JavaScript, TypeScript, React, PHP, Java e mais — com diagramas e exemplos.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const tree        = await buildTree();
  const searchIndex = await buildSearchIndex();

  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="min-h-screen">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            {/* HEADER — largura total */}
            <header className="sticky top-0 z-40 border-b border-[color:var(--border)] bg-[color:var(--bg)]/90 backdrop-blur">
              <div className="flex h-14 w-full items-center gap-4 px-6">
                <Link
                  href="/"
                  className="flex items-center gap-2 font-semibold tracking-tight"
                >
                  <BookOpen className="h-5 w-5 text-brand-500" />
                  <span>Onboarding Dev</span>
                </Link>

                <div className="ml-auto flex items-center gap-3">
                  <SearchBar index={searchIndex} />
                  <ThemeToggle />
                </div>
              </div>
            </header>

            {/* CORPO — largura total, sem max-width */}
            <div className="flex w-full flex-1">
              {/* SIDEBAR — fixa, largura confortável */}
              <aside className="w-[340px] shrink-0 border-r border-[color:var(--border)] bg-[color:var(--bg-alt)]">
                <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto px-4 py-6">
                  <Sidebar tree={tree} />
                </div>
              </aside>

              {/* MAIN — ocupa todo o resto */}
              <main className="min-w-0 flex-1 px-10 py-8">
                <div className="mx-auto max-w-[1480px]">
                  {children}
                </div>
              </main>
            </div>

            <footer className="border-t border-[color:var(--border)] py-6 text-center text-sm text-[color:var(--fg-muted)]">
              Onboarding Dev · construído com Next.js + React · conteúdo livre para estudo
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
