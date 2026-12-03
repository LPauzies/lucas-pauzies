import { defineConfig, type Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_SITE_URL = 'https://lpauzies.github.io';

function normalizeSiteUrl(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  return trimmed.replace(/\/+$/, '');
}

/**
 * Rewrites the default canonical origin across index.html, robots.txt, and sitemap.xml
 * when VITE_SITE_URL or APP_URL is configured (e.g., custom CNAME or project Pages path),
 * ensuring crawlers and social share scrapers always receive valid absolute URLs.
 */
function seoAbsoluteUrlPlugin(): Plugin {
  const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL || process.env.APP_URL);
  let outDir = 'dist';

  return {
    name: 'seo-absolute-urls',
    configResolved(config) {
      outDir = config.build.outDir;
    },
    transformIndexHtml(html) {
      if (siteUrl === DEFAULT_SITE_URL) return html;
      return html.replaceAll(DEFAULT_SITE_URL, siteUrl);
    },
    closeBundle() {
      if (siteUrl === DEFAULT_SITE_URL) return;
      const files = ['robots.txt', 'sitemap.xml'];
      for (const file of files) {
        const fullPath = path.resolve(outDir, file);
        if (fs.existsSync(fullPath)) {
          const content = fs.readFileSync(fullPath, 'utf-8');
          fs.writeFileSync(fullPath, content.replaceAll(DEFAULT_SITE_URL, siteUrl), 'utf-8');
        }
      }
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [vue(), tailwindcss(), seoAbsoluteUrlPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three-vendor';
          }
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    hmr: false,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
});
