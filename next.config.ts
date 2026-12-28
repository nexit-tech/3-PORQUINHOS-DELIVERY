import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 🔥 MUDANÇA PRINCIPAL: De 'export' para 'standalone'
  // Isso permite que APIs e Cron Jobs funcionem no Railway
  output: 'standalone',

  // O Baileys (WhatsApp) é ESM puro e carrega módulos nativos/wasm: tem que
  // ser lido do node_modules em tempo de execução, não empacotado pelo webpack.
  serverExternalPackages: ['baileys'],
  
  // ❌ REMOVIDO: distDir: 'out' (não é usado no modo standalone)

  // Lint continua fora do build (não vale travar deploy por warning),
  // mas roda com `npm run lint`.
  eslint: { ignoreDuringBuilds: true },

  // Antes era `ignoreBuildErrors: true`: erro de tipo passava direto para
  // produção. O projeto está com `tsc --noEmit` limpo, então dá para exigir.
  typescript: { ignoreBuildErrors: false },
  
  // Link divulgado para o cliente é tresporquinhos.tech/pedidos; a loja
  // mora em /pedido.
  async redirects() {
    return [{ source: '/pedidos', destination: '/pedido', permanent: false }];
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
      { protocol: 'https', hostname: 'nathan-supabase-3-porquinhos.7rdajt.easypanel.host' },
    ],
  },
};

export default nextConfig;