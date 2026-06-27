/** @type {import('next').NextConfig} */
const nextConfig = {
  // Permite leitura dos arquivos .md do diretório-pai (../javascript, ../php, ../docs)
  outputFileTracingRoot: process.cwd() + '/..',
  experimental: {
    // Habilita Server Actions etc se necessário no futuro
  },
};

export default nextConfig;
