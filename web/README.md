# 🖥️ Onboarding Dev Web — Aplicação Next.js

> Esta é a aplicação web que apresenta o conteúdo de estudo do Onboarding Dev.
> Lê automaticamente os arquivos `.md` das pastas `javascript/`, `php/` e `docs/` na raiz do projeto.

---

## 🧱 Stack

| Camada               | Ferramenta                                   |
| -------------------- | -------------------------------------------- |
| Framework            | **Next.js 15** (App Router)                  |
| UI                   | **React 19** + **TypeScript**                |
| Estilo               | **Tailwind CSS** + `@tailwindcss/typography` |
| Markdown             | `react-markdown` + `remark-gfm`              |
| Syntax highlight     | `rehype-highlight` (highlight.js)            |
| Diagramas            | **Mermaid** (carregado client-side)          |
| Busca                | **Fuse.js** (fuzzy, client-side)             |
| Tema claro/escuro    | `next-themes`                                |
| Ícones               | `lucide-react`                               |

```mermaid
graph TD
  USER["👤 Usuário"] --> NEXT["▲ Next.js App Router"]
  NEXT --> RC["🖥️ Server Component<br/>lê .md do FS"]
  RC --> FS[("📁 ../javascript/<br/>../php/<br/>../docs/")]
  RC --> RENDER["📝 react-markdown<br/>+ remark + rehype"]
  RENDER --> CC["⚛️ Client Components<br/>Mermaid · Search · Theme"]
  CC --> USER
```

---

## 🚀 Como rodar localmente

```bash
# 1. Entre na pasta web/
cd web

# 2. Instale dependências
npm install

# 3. Rode em modo desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Scripts disponíveis

| Script              | O que faz                                       |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento com hot reload      |
| `npm run build`     | Build de produção (gera HTML estático via SSG)  |
| `npm run start`     | Roda o build de produção localmente             |
| `npm run lint`      | ESLint (precisa configurar `.eslintrc` antes)   |
| `npm run type-check`| Verifica tipos com `tsc --noEmit`               |

---

## 📂 Estrutura

```
web/
├── app/
│   ├── layout.tsx                 # Layout raiz (sidebar + header)
│   ├── page.tsx                   # Renderiza README.md raiz
│   ├── docs/[...slug]/
│   │   ├── page.tsx               # Catch-all p/ qualquer .md
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── Sidebar.tsx            # Navegação lateral
│   │   ├── MarkdownRenderer.tsx   # Renderização do .md
│   │   ├── MermaidChart.tsx       # Diagramas
│   │   ├── SearchBar.tsx          # Busca (Ctrl+K)
│   │   ├── ThemeToggle.tsx        # Light / Dark / System
│   │   └── ThemeProvider.tsx
│   └── globals.css
├── lib/
│   ├── paths.ts                   # Constantes de caminho
│   ├── markdown.ts                # Leitura e parse de .md
│   ├── tree.ts                    # Constrói árvore de navegação
│   └── search-index.ts            # Índice para Fuse.js
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
└── postcss.config.mjs
```

---

## 🎯 Features

- ✅ **SSG completo** — todas as páginas pré-renderizadas via `generateStaticParams`
- ✅ **Sidebar auto-gerada** a partir do filesystem
- ✅ **Navegação Anterior / Próximo** entre capítulos
- ✅ **Mermaid renderizado** com tema adaptado ao light/dark
- ✅ **Syntax highlighting** (highlight.js, GitHub theme)
- ✅ **Busca fuzzy** com atalho `Ctrl + K` (ou `⌘ + K`)
- ✅ **Dark / Light / System** com persistência
- ✅ **Links internos** `.md` → rotas SPA
- ✅ **SEO** — título e descrição por página
- ✅ **Mobile-first** responsivo

---

## 🌍 Deploy

### Vercel (recomendado)

1. Faça push do repositório completo (`Onboarding Dev/`) no GitHub.
2. Em [vercel.com/new](https://vercel.com/new), importe o repo.
3. **IMPORTANTE:** em "Configure Project", expanda **Build & Output Settings**:
   - **Root Directory** → `web`
   - Framework Preset → Next.js (auto)
4. Deploy.

A Vercel sobe o repo inteiro mas executa o build a partir de `web/` — assim o `process.cwd()/..` consegue ler os `.md` irmãos.

### Outros provedores

Qualquer host Node funciona (Netlify, Railway, AWS Amplify). O importante é que o build seja executado com `web/` como diretório de trabalho e os arquivos `.md` estejam acessíveis em `../`.

---

## 🧠 Como funciona a leitura de markdown?

```mermaid
sequenceDiagram
  participant N as ▲ Next build/dev
  participant L as 📚 lib/tree.ts
  participant FS as 📁 ../javascript/ ../php/ ../docs/
  participant P as 📄 [...slug]/page.tsx
  participant MD as 📝 lib/markdown.ts
  participant R as ⚛️ Renderer

  N->>L: buildTree()
  L->>FS: readdir + stat
  FS-->>L: lista de .md
  L-->>N: árvore com ordem manual

  N->>P: generateStaticParams()
  P->>L: flatten(tree)
  L-->>P: [{slug: [...]}, ...]

  Note over N,P: Para cada slug, Next pré-renderiza:
  N->>MD: readMarkdown(slug)
  MD->>FS: readFile(slug.md)
  FS-->>MD: conteúdo
  MD-->>R: { title, content, ... }
  R-->>N: HTML estático
```

---

## 🛠️ Estendendo

### Adicionando uma nova pasta de conteúdo

Edite `lib/paths.ts`:

```ts
export const CONTENT_DIRS = ["javascript", "php", "docs", "java"] as const;
```

### Mudando a ordem dos capítulos

Edite `lib/tree.ts` no objeto `ORDER`:

```ts
const ORDER: Record<string, number> = {
  "javascript/javascript": 1,
  "javascript/typescript": 2,
  // ...
  "java/spring-boot":     20,
};
```

### Trocando o tema de syntax highlight

Edite `app/globals.css`:

```css
@import "highlight.js/styles/atom-one-dark.css";
/* ver outros temas: https://github.com/highlightjs/highlight.js/tree/main/src/styles */
```

---

## 🐛 Troubleshooting

| Sintoma                                | Causa provável                                          | Solução                                                  |
| -------------------------------------- | ------------------------------------------------------- | -------------------------------------------------------- |
| `ENOENT: ...javascript/X.md` no build  | A pasta `web/` não está vendo `../javascript/`          | Rode `npm run dev` de DENTRO de `web/`                   |
| Mermaid mostra "Erro ao renderizar"    | Sintaxe inválida em algum diagrama                      | Veja o erro no console; valide em mermaid.live           |
| Tema não persiste                      | `next-themes` precisa de `suppressHydrationWarning` no `<html>` | Já configurado no `layout.tsx`                  |
| `Hydration failed`                     | Você usou `useTheme` sem `mounted` check                | Veja `ThemeToggle.tsx` como referência                   |
| 404 em link `.md` interno              | Arquivo não está em `CONTENT_DIRS`                      | Adicione a pasta em `lib/paths.ts`                       |

---

## 📜 Licença

Mesmo do projeto principal (Onboarding Dev). Conteúdo livre para estudo.

---

⬅️ Voltar ao [índice do projeto](../README.md)
