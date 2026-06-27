import { readFile } from "node:fs/promises";
import path from "node:path";
import { MarkdownRenderer } from "./components/MarkdownRenderer";
import { CONTENT_ROOT, LANDING_FILE } from "@/lib/paths";

export default async function Home() {
  const filePath = path.join(CONTENT_ROOT, LANDING_FILE);
  let content = "";

  try {
    content = await readFile(filePath, "utf-8");
  } catch {
    content = "# Bem-vindo\n\nNão foi possível carregar o README.md raiz.";
  }

  return <MarkdownRenderer content={content} />;
}
