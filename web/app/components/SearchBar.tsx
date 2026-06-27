"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Fuse from "fuse.js";
import { Search, X } from "lucide-react";
import type { SearchEntry } from "@/lib/search-index";

interface Props {
  index: SearchEntry[];
}

export function SearchBar({ index }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  // Atalho de teclado: Ctrl/Cmd + K
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery("");
    }
  }, [open]);

  const fuse = useMemo(
    () =>
      new Fuse(index, {
        keys: [
          { name: "title",       weight: 0.5 },
          { name: "description", weight: 0.2 },
          { name: "excerpt",     weight: 0.3 },
        ],
        threshold: 0.35,
        includeMatches: false,
        minMatchCharLength: 2,
      }),
    [index]
  );

  const results = useMemo(() => {
    if (!query.trim()) return index.slice(0, 8);
    return fuse.search(query).slice(0, 12).map((r) => r.item);
  }, [query, fuse, index]);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden md:inline-flex items-center gap-2 rounded-md border border-[color:var(--border)] bg-[color:var(--bg-alt)] px-3 py-1.5 text-sm text-[color:var(--fg-muted)] hover:border-brand-400"
        aria-label="Buscar"
      >
        <Search className="h-4 w-4" />
        <span>Buscar...</span>
        <kbd className="ml-4 rounded border border-[color:var(--border)] bg-[color:var(--bg)] px-1.5 py-0.5 text-[10px] font-mono">
          Ctrl K
        </kbd>
      </button>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--border)] bg-[color:var(--bg-alt)]"
        aria-label="Buscar"
      >
        <Search className="h-4 w-4" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="mt-20 w-full max-w-xl rounded-lg border border-[color:var(--border)] bg-[color:var(--bg)] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-[color:var(--border)] px-3">
              <Search className="h-4 w-4 text-[color:var(--fg-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar capítulos, conceitos..."
                className="flex-1 bg-transparent py-3 outline-none placeholder:text-[color:var(--fg-muted)]"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && results[0]) {
                    go(results[0].href);
                  }
                }}
              />
              <button
                onClick={() => setOpen(false)}
                aria-label="Fechar"
                className="rounded p-1 hover:bg-[color:var(--bg-alt)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="p-3 text-sm text-[color:var(--fg-muted)]">
                  Nenhum resultado para "{query}".
                </li>
              ) : (
                results.map((r) => (
                  <li key={r.href}>
                    <button
                      onClick={() => go(r.href)}
                      className="w-full rounded-md p-2 text-left hover:bg-[color:var(--bg-alt)]"
                    >
                      <div className="font-medium">{r.title}</div>
                      {r.description && (
                        <div className="line-clamp-2 text-xs text-[color:var(--fg-muted)]">
                          {r.description}
                        </div>
                      )}
                    </button>
                  </li>
                ))
              )}
            </ul>

            <div className="border-t border-[color:var(--border)] px-3 py-2 text-xs text-[color:var(--fg-muted)]">
              <kbd className="rounded border px-1">↵</kbd> abrir ·{" "}
              <kbd className="rounded border px-1">Esc</kbd> fechar ·{" "}
              <kbd className="rounded border px-1">Ctrl K</kbd> reabrir
            </div>
          </div>
        </div>
      )}
    </>
  );
}
