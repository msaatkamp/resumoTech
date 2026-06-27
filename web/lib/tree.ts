import { readdir, stat, readFile } from "node:fs/promises";
import path from "node:path";
import { CONTENT_ROOT, CONTENT_DIRS } from "./paths";

export interface DocLeaf {
  type: "file";
  name: string;        // ex: "TypeScript"
  slug: string[];      // ex: ["javascript", "typescript"]
  href: string;        // ex: "/docs/javascript/typescript"
}

export interface DocBranch {
  type: "dir";
  name: string;        // ex: "JavaScript"
  slug: string[];      // ex: ["javascript"]
  children: DocNode[];
}

export type DocNode = DocLeaf | DocBranch;

/** Constrói a árvore completa percorrendo CONTENT_DIRS no filesystem. */
export async function buildTree(): Promise<DocBranch[]> {
  const branches: DocBranch[] = [];
  for (const dir of CONTENT_DIRS) {
    const branch = await buildBranch(dir, [dir]);
    if (branch) branches.push(branch);
  }
  return branches;
}

async function buildBranch(label: string, slug: string[]): Promise<DocBranch | null> {
  const absDir = path.join(CONTENT_ROOT, ...slug);
  let entries: string[];
  try {
    entries = await readdir(absDir);
  } catch {
    return null;
  }

  const children: DocNode[] = [];

  for (const entry of entries) {
    if (entry.startsWith(".")) continue;
    const absEntry = path.join(absDir, entry);
    const stats = await stat(absEntry);
    if (stats.isDirectory()) {
      const sub = await buildBranch(entry, [...slug, entry]);
      if (sub) children.push(sub);
    } else if (entry.endsWith(".md")) {
      const name = entry.replace(/\.md$/, "");
      const title = await firstHeading(absEntry).catch(() => prettify(name));
      children.push({
        type: "file",
        name: title,
        slug: [...slug, name],
        href: `/docs/${[...slug, name].join("/")}`,
      });
    }
  }

  // Ordena: arquivos antes de pastas, alfabeticamente — mas com ordem manual prioritária
  children.sort((a, b) => {
    const ai = manualOrder(a.slug);
    const bi = manualOrder(b.slug);
    if (ai !== bi) return ai - bi;
    if (a.type !== b.type) return a.type === "file" ? -1 : 1;
    return a.name.localeCompare(b.name, "pt-BR");
  });

  return {
    type: "dir",
    name: prettify(label),
    slug,
    children,
  };
}

/** Ordem manual para deixar os capítulos na sequência didática. */
const ORDER: Record<string, number> = {
  "docs/glossario":                  0,
  "javascript/javascript":           1,
  "javascript/leetcode":             2,
  "javascript/typescript":           3,
  "javascript/react":                4,
  "javascript/react-typescript":     5,
  "javascript/custom-hooks":         6,
  "javascript/angular":              7,
  "javascript/tanstack-query":       8,
  "javascript/react-router":         9,
  "javascript/testing-react":       10,
  "javascript/build-tools":         11,
  "javascript/performance-engine":  12,
  "javascript/nextjs":              13,
  "javascript/zustand":             14,
  "javascript/react-hook-form-zod": 15,
  "javascript/node":                16,
  "php/php":                        17,
  "java/java":                      18,
  "java/spring-boot":               19,
  "java/kotlin":                    20,
  "algoritmos/README":              21,
  "algoritmos/laboratorio-inicial": 22,
  "algoritmos/javascript-cheat-sheet": 23,
  "algoritmos/js-toolkit":          23.5,
  "algoritmos/raciocinio":          24,
  "algoritmos/big-o":               25,
  "algoritmos/forca-bruta":         26,
  "algoritmos/hash-map":            27,
  "algoritmos/two-pointers":        28,
  "algoritmos/sliding-window":      29,
  "algoritmos/binary-search":       30,
  "algoritmos/linked-lists":        31,
  "algoritmos/backtracking":        32,
  "algoritmos/dfs":                 33,
  "algoritmos/bfs":                 34,
  "algoritmos/dynamic-programming": 35,
  "padroes/design-patterns":        36,
  "padroes/design-patterns-java":   36.5,
  "padroes/design-patterns-linguagens": 36.75,
  "padroes/solid":                  37,
  "arquitetura/system-design":      38,
  "arquitetura/arquiteturas-system-design": 38.5,
  "arquitetura/sistemas-distribuidos": 39,
  "arquitetura/concorrencia":       40,
  "arquitetura/bugs-comuns":        40.5,
  "devops/git":                     41,
  "devops/ci-cd":                   42,
  "devops/docker-kubernetes":       43,
  "database/modelagem-dados":       44,
  "database/laboratory-tracking-case": 45,
  "database/postgresql":            46,
  "database/sql-redis":             47,
  "minecraft/README":               48,
  "tech-lead/README":               49,
};

function manualOrder(slug: string[]): number {
  const key = slug.join("/");
  return ORDER[key] ?? 999;
}

function prettify(name: string): string {
  if (name === "javascript") return "JavaScript";
  if (name === "java") return "Java";
  if (name === "algoritmos") return "Algoritmos";
  if (name === "php") return "PHP";
  if (name === "padroes") return "Padrões de Projeto";
  if (name === "arquitetura") return "Arquitetura";
  if (name === "devops") return "DevOps";
  if (name === "database") return "Banco de Dados";
  if (name === "minecraft") return "Minecraft Development";
  if (name === "tech-lead") return "Tech Lead";
  if (name === "docs") return "Docs do projeto";
  return name
    .split("-")
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
    .join(" ");
}

async function firstHeading(absFile: string): Promise<string> {
  const raw = await readFile(absFile, "utf-8");
  const m = raw.match(/^#\s+(.+?)\s*$/m);
  if (!m) return prettify(path.basename(absFile, ".md"));
  return m[1].replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "").trim();
}

/** Retorna apenas leaves (arquivos), útil para generateStaticParams. */
export function flatten(tree: DocBranch[]): DocLeaf[] {
  const out: DocLeaf[] = [];
  const walk = (nodes: DocNode[]) => {
    for (const n of nodes) {
      if (n.type === "file") out.push(n);
      else walk(n.children);
    }
  };
  walk(tree);
  return out;
}
