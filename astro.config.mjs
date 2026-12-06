import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import compress from '@playform/compress';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const srcDir = fileURLToPath(new URL('./src', import.meta.url));

const SITE_URL = (process.env.PUBLIC_APP_URL || 'https://rafaelsfcarvalho.com').replace(/\/+$/, '');
const lastmodCache = new Map();

function getGitLastmod(files) {
  const key = files.join('|');
  if (lastmodCache.has(key)) return lastmodCache.get(key);
  try {
    const out = execSync(`git log -1 --format=%cI -- ${files.map((f) => `"${f}"`).join(' ')}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const value = out || undefined;
    lastmodCache.set(key, value);
    return value;
  } catch {
    lastmodCache.set(key, undefined);
    return undefined;
  }
}

function getRouteLastmod(pathname) {
  const normalizedPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  if (normalizedPath === '/') return getGitLastmod(['src/pages/index.astro', 'src/components/home/HomePage.tsx', 'src/data/projects.ts']);
  if (normalizedPath === '/en') return getGitLastmod(['src/pages/en/index.astro', 'src/components/home/HomePage.tsx', 'src/data/projects.ts']);
  if (normalizedPath === '/servicos') return getGitLastmod(['src/pages/servicos.astro', 'src/components/advisory/AdvisoryView.tsx']);
  if (normalizedPath === '/en/advisory') return getGitLastmod(['src/pages/en/advisory.astro', 'src/components/advisory/AdvisoryView.tsx']);
  if (normalizedPath === '/arquivo') return getGitLastmod(['src/pages/arquivo.astro', 'src/components/archive/ArchiveView.tsx']);
  if (normalizedPath === '/en/archive') return getGitLastmod(['src/pages/en/archive.astro', 'src/components/archive/ArchiveView.tsx']);
  if (normalizedPath === '/projetos/edgekit' || normalizedPath === '/en/projects/edgekit') {
    return getGitLastmod(['src/pages/projetos/[slug].astro', 'src/pages/en/projects/[slug].astro', 'src/data/opensource.ts']);
  }
  if (normalizedPath === '/projetos/diorama' || normalizedPath === '/en/projects/diorama') {
    return getGitLastmod(['src/pages/projetos/[slug].astro', 'src/pages/en/projects/[slug].astro', 'src/data/diorama.ts']);
  }
  if (normalizedPath.startsWith('/projetos/') || normalizedPath.startsWith('/en/projects/')) {
    return getGitLastmod(['src/pages/projetos/[slug].astro', 'src/pages/en/projects/[slug].astro', 'src/data/projects.ts']);
  }
  return undefined;
}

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

  if (normalizedPath === '/servicos' || normalizedPath === '/en/advisory') {
    return [
      { lang: 'pt-BR', url: `${SITE_URL}/servicos` },
      { lang: 'en', url: `${SITE_URL}/en/advisory` },
      { lang: 'x-default', url: `${SITE_URL}/servicos` },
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
    inlineStylesheets: 'auto',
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
      filter: (page) => !page.replace(/\/+$/, '').endsWith('/404'),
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
        const lastmod = getRouteLastmod(pathname);
        return {
          ...item,
          url: cleanUrl,
          ...(lastmod ? { lastmod } : {}),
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
