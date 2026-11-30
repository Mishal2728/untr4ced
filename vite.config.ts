import path from 'node:path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

import { canonicalUrl, INDEXABLE, NOT_FOUND, ROUTES, type RouteMeta } from './src/lib/seo';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function headFor(meta: RouteMeta, path: string | null) {
  const title = esc(meta.title.en);
  const desc = esc(meta.description.en);
  const url = path ? canonicalUrl(path) : null;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta name="robots" content="${meta.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    url ? `<link rel="canonical" href="${url}" />` : '',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    url ? `<meta property="og:url" content="${url}" />` : '',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
  ].filter(Boolean).join('\n    ');
}

/**
 * After the build, write one static HTML file per route (pricing.html, services.html, …)
 * with that route's title/description/canonical baked in, a 404.html marked noindex,
 * and sitemap.xml. Link-preview bots (WhatsApp, Telegram, X) don't run JS, so this is
 * what makes per-page share cards and titles work. The React app still boots as usual.
 */
function staticRouteMeta(): Plugin {
  let outDir = '';
  return {
    name: 'untr4ced-static-route-meta',
    apply: 'build',
    configResolved(c) { outDir = c.build.outDir; },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;
      const html = fs.readFileSync(indexPath, 'utf8');
      const block = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
      if (!block.test(html)) throw new Error('index.html is missing the <!--seo:start--> … <!--seo:end--> block');
      const render = (meta: RouteMeta, p: string | null) => html.replace(block, headFor(meta, p));
      fs.writeFileSync(indexPath, render(ROUTES['/'], '/'));
      for (const p of INDEXABLE) if (p !== '/') fs.writeFileSync(path.join(outDir, `${p.slice(1)}.html`), render(ROUTES[p], p));
      fs.writeFileSync(path.join(outDir, '404.html'), render(NOT_FOUND, null));
      const today = new Date().toISOString().slice(0, 10);
      const urls = INDEXABLE.map((p) => `  <url><loc>${canonicalUrl(p)}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>${p === '/' ? '1.0' : p === '/terms' || p === '/privacy' ? '0.3' : '0.8'}</priority></url>`);
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
    },
  };
}

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [
    react(),
    tailwindcss(),
    staticRouteMeta(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks: app changes don't bust the React/animation caches.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/[\\/]node_modules[\\/]@fontsource[\\/]/.test(id)) return undefined; // fonts stay with the CSS entry
          if (/[\\/]node_modules[\\/](lenis|framer-motion|motion|motion-dom|motion-utils|@kitlangton)[\\/]/.test(id)) return 'motion';
          if (/[\\/]node_modules[\\/](lucide-react|react-icons)[\\/]/.test(id)) return 'icons';
          return 'react'; // react, react-dom, scheduler, wouter, react-query + their tiny helpers
        },
      },
    },
  },
  server: {
    port: Number(process.env.PORT) || 5173,
    strictPort: true,
    host: '127.0.0.1',
    allowedHosts: true,
    proxy: {
      '/api': {
        target: process.env.CONTACT_API_TARGET || 'http://127.0.0.1:8080',
        changeOrigin: false,
      },
    },
    fs: {
      strict: true,
    },
  },
  preview: {
    port: Number(process.env.PORT) || 4173,
    strictPort: true,
    host: '127.0.0.1',
    allowedHosts: true,
  },
});
