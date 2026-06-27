import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { readMarkdown } from "@/lib/markdown";
import { buildTree, flatten } from "@/lib/tree";
import { MarkdownRenderer } from "@/app/components/MarkdownRenderer";
import { ChapterNavigator } from "@/app/components/ChapterNavigator";

interface Params {
  slug: string[];
}

export async function generateStaticParams(): Promise<Params[]> {
  const tree = await buildTree();
  return flatten(tree).map((leaf) => ({ slug: leaf.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = await readMarkdown(slug);
  if (!doc) return { title: "Não encontrado" };
  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function DocPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const doc = await readMarkdown(slug);
  if (!doc) notFound();

  const { prev, next } = await neighbors(slug);

  return (
    <div className="doc-page-layout">
      <div className="min-w-0">
      <MarkdownRenderer content={doc.content} />

      <nav className="mt-12 flex flex-col gap-3 border-t border-[color:var(--border)] pt-6 sm:flex-row sm:justify-between">
        {prev ? (
          <Link
            href={prev.href}
            className="flex items-center gap-2 rounded-md border border-[color:var(--border)] bg-[color:var(--bg-alt)] px-4 py-3 hover:border-brand-400"
          >
            <ChevronLeft className="h-4 w-4" />
            <div>
              <div className="text-xs text-[color:var(--fg-muted)]">Anterior</div>
              <div className="font-medium">{prev.name}</div>
            </div>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={next.href}
            className="flex items-center gap-2 rounded-md border border-[color:var(--border)] bg-[color:var(--bg-alt)] px-4 py-3 hover:border-brand-400 sm:text-right"
          >
            <div className="ml-auto">
              <div className="text-xs text-[color:var(--fg-muted)]">Próximo</div>
              <div className="font-medium">{next.name}</div>
            </div>
            <ChevronRight className="h-4 w-4" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
      </div>

      <ChapterNavigator contentKey={slug.join("/")} />
    </div>
  );
}

async function neighbors(slug: string[]) {
  const tree   = await buildTree();
  const leaves = flatten(tree);
  const idx    = leaves.findIndex((l) => l.slug.join("/") === slug.join("/"));
  return {
    prev: idx > 0 ? leaves[idx - 1] : null,
    next: idx >= 0 && idx < leaves.length - 1 ? leaves[idx + 1] : null,
  };
}
