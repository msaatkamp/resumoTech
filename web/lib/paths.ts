import path from "node:path";

/**
 * Raiz do projeto Onboarding Dev (a pasta-pai de web/).
 * Em dev: process.cwd() = web/  →  CONTENT_ROOT = Onboarding Dev/
 * Em build (Vercel com rootDirectory = web): mesma coisa.
 */
export const CONTENT_ROOT = path.resolve(process.cwd(), "..");

/** Pastas que contêm conteúdo .md a ser exposto. */
export const CONTENT_DIRS = ["javascript", "java", "php", "algoritmos", "padroes", "arquitetura", "devops", "database", "minecraft", "tech-lead", "docs"] as const;

/** Arquivo de landing page. */
export const LANDING_FILE = "README.md";
