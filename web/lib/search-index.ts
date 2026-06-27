import { readMarkdown } from "./markdown";
import { buildTree, flatten } from "./tree";

export interface SearchEntry {
  title: string;
  description: string;
  href: string;
  slug: string[];
  excerpt: string;       // primeiras palavras do conteúdo
}

/**
 * Gera o índice de busca lendo o conteúdo de todos os arquivos .md.
 * Executado uma vez (no Server) e enviado para o cliente como JSON.
 */
export async function buildSearchIndex(): Promise<SearchEntry[]> {
  const tree = await buildTree();
  const leaves = flatten(tree);

  const entries = await Promise.all(
    leaves.map(async (leaf) => {
      const doc = await readMarkdown(leaf.slug);
      if (!doc) return null;
      const excerpt = stripMarkdown(doc.content).slice(0, 400);
      return {
        title: doc.title,
        description: doc.description ?? "",
        href: leaf.href,
        slug: leaf.slug,
        excerpt,
      } satisfies SearchEntry;
    })
  );

  return entries.filter((e): e is SearchEntry => e !== null);
}

/** Remove sintaxe markdown para deixar o texto mais "pesquisável". */
function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, " ")           // code blocks
    .replace(/`[^`]+`/g, " ")                  // inline code
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, "$1") // links/images → label
    .replace(/[#>*_~|]/g, " ")                 // marcadores
    .replace(/\s+/g, " ")
    .trim();
}
