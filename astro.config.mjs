import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import compress from '@playform/compress';
import { fileURLToPath } from 'node:url';

const srcDir = fileURLToPath(new URL('./src', import.meta.url));

const SITE_URL = (process.env.PUBLIC_APP_URL || 'https://rafaelsfcarvalho.com').replace(/\/+$/, '');

function normalizeSitemapUrl(rawUrl) {
  const u = new URL(rawUrl);
  if (u.pathname !== '/' && u.pathname.endsWith('/')) {
    u.pathname = u.pathname.replace(/\/+$/, '');
  }
  return u.toString();
}

function getBilingualLinks(pathname) {
  const normalizedPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';

  if (normalizedPath === '/' || normalizedPath === '/en') {
    return [
      { lang: 'pt-BR', url: `${SITE_URL}/` },
      { lang: 'en', url: `${SITE_URL}/en` },
      { lang: 'x-default', url: `${SITE_URL}/` },
    ];
  }

  if (normalizedPath === '/consultoria' || normalizedPath === '/en/advisory') {
    return [
      { lang: 'pt-BR', url: `${SITE_URL}/consultoria` },
      { lang: 'en', url: `${SITE_URL}/en/advisory` },
      { lang: 'x-default', url: `${SITE_URL}/consultoria` },
    ];
  }

  if (normalizedPath === '/arquivo' || normalizedPath === '/en/archive') {
    return [
      { lang: 'pt-BR', url: `${SITE_URL}/arquivo` },
      { lang: 'en', url: `${SITE_URL}/en/archive` },
      { lang: 'x-default', url: `${SITE_URL}/arquivo` },
    ];
  }

  const ptProjectMatch = normalizedPath.match(/^\/projetos\/([^/]+)$/);
  if (ptProjectMatch) {
    const slug = ptProjectMatch[1];
    return [
      { lang: 'pt-BR', url: `${SITE_URL}/projetos/${slug}` },
      { lang: 'en', url: `${SITE_URL}/en/projects/${slug}` },
      { lang: 'x-default', url: `${SITE_URL}/projetos/${slug}` },
    ];
  }

  const enProjectMatch = normalizedPath.match(/^\/en\/projects\/([^/]+)$/);
  if (enProjectMatch) {
    const slug = enProjectMatch[1];
    return [
      { lang: 'pt-BR', url: `${SITE_URL}/projetos/${slug}` },
      { lang: 'en', url: `${SITE_URL}/en/projects/${slug}` },
      { lang: 'x-default', url: `${SITE_URL}/projetos/${slug}` },
    ];
  }

  return undefined;
}

// https://astro.build/config
// Portfolio Rafael SFDC — Site 100% Estático (SSG)
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'always',
  },
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'pt',
        locales: {
          pt: 'pt-BR',
          en: 'en',
        },
      },
      serialize(item) {
        const cleanUrl = normalizeSitemapUrl(item.url);
        const pathname = new URL(cleanUrl).pathname;
        const links = getBilingualLinks(pathname);
        return {
          ...item,
          url: cleanUrl,
          ...(links ? { links } : {}),
        };
      },
    }),
    compress({
      Image: false,
      HTML: false,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': srcDir,
      },
    },
  },
});
