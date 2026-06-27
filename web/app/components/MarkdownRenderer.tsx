"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import type { Components } from "react-markdown";
import { MermaidChart } from "./MermaidChart";
import Link from "next/link";

interface Props {
  content: string;
}

export function MarkdownRenderer({ content }: Props) {
  return (
    <article className="prose dark:prose-invert" data-markdown-article>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSlug, [rehypeHighlight, { ignoreMissing: true }]]}
        components={components}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}

const components: Components = {
  // Code blocks: detecta language-mermaid e troca por <MermaidChart>
  code({ className, children, ...props }) {
    const text = String(children).replace(/\n$/, "");
    const lang = /language-(\w+)/.exec(className ?? "")?.[1];

    if (lang === "mermaid") {
      return <MermaidChart code={text} />;
    }
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  },

  // Links internos: usa Next Link para SPA navigation
  a({ href, children, ...props }) {
    if (!href) return <a {...props}>{children}</a>;

    // Externo
    if (/^https?:\/\//.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </a>
      );
    }

    // Link relativo para outro .md → converte para rota /docs/...
    if (href.endsWith(".md") || href.includes(".md#")) {
      const cleaned = href.replace(/^\.?\.?\//g, "").replace(/\.md/, "");
      const target = `/docs/${cleaned}`;
      return <Link href={target}>{children}</Link>;
    }

    // Anchor ou outro caminho relativo
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  },

  // Tabelas com scroll horizontal
  table({ children }) {
    return (
      <div className="my-4 overflow-x-auto">
        <table>{children}</table>
      </div>
    );
  },
};
