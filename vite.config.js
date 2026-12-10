import { readFileSync } from 'node:fs';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

function sitemap(site) {
  const products = JSON.parse(readFileSync(new URL('./public/products.json', import.meta.url), 'utf8'));
  const categories = [...new Set(products.map(({ category }) => category))];
  const pages = ['', 'catalog', 'about', 'contacts', ...categories.map((id) => `catalog/category/${id}`),
    ...products.map(({ id }) => `catalog/${id}`)];

  return {
    name: 'sloy-sitemap',
    apply: 'build',
    generateBundle() {
      const entries = pages.map((path) => {
        const url = new URL(path, site).href.replaceAll('&', '&amp;');
        return `  <url><loc>${url}</loc></url>`;
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>', ''].join('\n'),
      });
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', site).href}\n`,
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL: configured } = loadEnv(mode, process.cwd(), 'VITE_');
  const site = configured ? new URL(configured.replace(/\/+$/, '') + '/') : null;
  if (site && (!['http:', 'https:'].includes(site.protocol) || site.search || site.hash || site.username || site.password)) {
    throw new Error('VITE_SITE_URL должен быть публичным HTTP(S)-адресом сайта.');
  }
  return { base: site?.pathname ?? '/', plugins: site ? [react(), sitemap(site)] : [react()] };
});
