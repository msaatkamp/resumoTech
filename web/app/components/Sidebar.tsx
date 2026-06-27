"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, FileText, Folder, FolderOpen } from "lucide-react";
import type { DocNode, DocBranch } from "@/lib/tree";

export function Sidebar({ tree }: { tree: DocBranch[] }) {
  return (
    <nav aria-label="Navegação" className="space-y-3 text-sm">
      {tree.map((branch) => (
        <Branch key={branch.slug.join("/")} node={branch} defaultOpen />
      ))}
    </nav>
  );
}

function Branch({
  node,
  defaultOpen = false,
}: {
  node: DocBranch;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const pathname = usePathname() ?? "";

  // Abrir automaticamente se uma das filhas estiver ativa
  const isActiveInside = node.children.some((c) => containsActive(c, pathname));
  const shouldBeOpen = open || isActiveInside;

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-[color:var(--fg)] font-semibold hover:bg-[color:var(--bg)] text-left"
        aria-expanded={shouldBeOpen}
      >
        <ChevronRight
          className={`h-4 w-4 shrink-0 transition-transform ${
            shouldBeOpen ? "rotate-90" : ""
          }`}
        />
        {shouldBeOpen ? (
          <FolderOpen className="h-4 w-4 shrink-0 text-brand-500" />
        ) : (
          <Folder className="h-4 w-4 shrink-0 text-brand-500" />
        )}
        <span className="text-[15px]">{node.name}</span>
      </button>

      {shouldBeOpen && (
        <ul className="mt-1 ml-3 border-l border-[color:var(--border)] pl-2">
          {node.children.map((child) => (
            <li key={child.slug.join("/")}>
              {child.type === "file" ? (
                <Leaf node={child} pathname={pathname} />
              ) : (
                <div className="mt-1">
                  <Branch node={child} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Leaf({
  node,
  pathname,
}: {
  node: Extract<DocNode, { type: "file" }>;
  pathname: string;
}) {
  const isActive = pathname === node.href;
  return (
    <Link
      href={node.href}
      className={`nav-link flex items-start gap-1.5 ${isActive ? "active" : ""}`}
    >
      <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" />
      <span className="leading-snug">{node.name}</span>
    </Link>
  );
}

function containsActive(node: DocNode, pathname: string): boolean {
  if (node.type === "file") return pathname === node.href;
  return node.children.some((c) => containsActive(c, pathname));
}
