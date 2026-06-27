import Link from "next/link";

export default function NotFound() {
  return (
    <div className="prose dark:prose-invert">
      <h1>📄 Documento não encontrado</h1>
      <p>
        O arquivo que você está procurando não existe. Verifique a URL ou
        volte ao <Link href="/">índice</Link>.
      </p>
    </div>
  );
}
