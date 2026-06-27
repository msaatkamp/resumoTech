import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { CONTENT_ROOT } from "./paths";

export interface MarkdownDoc {
  slug: string[];          // ex: ["javascript", "typescript"]
  filePath: string;        // absoluto
  title: string;
  content: string;         // corpo (sem frontmatter)
  description?: string;
  rawFirstParagraph?: string;
}

/**
 * Lê um arquivo .md a partir do slug (sem extensão).
 * Ex: ["javascript", "typescript"] → Onboarding Dev/javascript/typescript.md
 */
export async function readMarkdown(slug: string[]): Promise<MarkdownDoc | null> {
  const filePath = path.join(CONTENT_ROOT, ...slug) + ".md";

  // Guard contra path traversal
  const normalized = path.normalize(filePath);
  if (!normalized.startsWith(CONTENT_ROOT)) return null;

  try {
    const raw = await readFile(filePath, "utf-8");
    const parsed = matter(raw);

    const title = extractTitle(parsed.content) ?? slug[slug.length - 1] ?? "Documento";
    const rawFirstParagraph = extractFirstParagraph(parsed.content);

    return {
      slug,
      filePath,
      title,
      content: parsed.content,
      description: (parsed.data.description as string) ?? rawFirstParagraph,
      rawFirstParagraph,
    };
  } catch {
    return null;
  }
}

/** Pega o primeiro `# Título` do markdown. */
function extractTitle(content: string): string | null {
  const m = content.match(/^#\s+(.+?)\s*$/m);
  return m?.[1]?.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").trim() ?? null;
}

/** Pega o primeiro parágrafo "real" (ignora headings, quotes vazios, etc). */
function extractFirstParagraph(content: string): string {
  const lines = content.split("\n");
  let acc = "";
  for (const line of lines) {
    const t = line.trim();
    if (!t) {
      if (acc) break;
      continue;
    }
    if (t.startsWith("#")) continue;
    if (t.startsWith(">")) {
      acc += (acc ? " " : "") + t.slice(1).trim();
      continue;
    }
    if (t.startsWith("```")) break;
    acc += (acc ? " " : "") + t;
  }
  return acc.slice(0, 280);
}
