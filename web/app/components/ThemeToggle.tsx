"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Monitor } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="w-9 h-9" />;
  }

  const cycle = () => {
    if (theme === "system") setTheme("light");
    else if (theme === "light") setTheme("dark");
    else setTheme("system");
  };

  const Icon = theme === "system" ? Monitor : resolvedTheme === "dark" ? Moon : Sun;
  const label =
    theme === "system"
      ? "Sistema"
      : resolvedTheme === "dark"
      ? "Escuro"
      : "Claro";

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Alternar tema (atual: ${label})`}
      title={`Tema: ${label}`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[color:var(--border)] bg-[color:var(--bg-alt)] hover:bg-[color:var(--border)] transition-colors"
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}
