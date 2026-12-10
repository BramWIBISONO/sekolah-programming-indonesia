import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import { SEO_PAGES, NOINDEX_PREFIXES, SITE_URL } from './src/constants/seo';
import { seoTranslations } from './src/i18n/translations/seo';
import { SPI_ARTICLES } from './src/data/spiArticles';
import { STATIC_STYLE, articleJsonLd, cityJsonLd, faqJsonLd, programsJsonLd, staticBody } from './src/constants/staticContent';
import { CITY_PAGES } from './src/data/cityPages';

function staticPageMetadata() {
  const escape = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  return {
    name: 'spi-static-page-metadata',
    apply: 'build' as const,
    async closeBundle() {
      const output = path.resolve(__dirname, 'dist');
      const raw = await readFile(path.join(output, 'index.html'), 'utf8');
      // Readable text for crawlers and AI assistants that do not run JavaScript (see src/constants/staticContent.ts).
      const shell = raw.replace('</head>', `${STATIC_STYLE}
  </head>`);
      const home = shell
        .replace('</head>', `<script type="application/ld+json">${faqJsonLd()}</script>
    <script type="application/ld+json">${programsJsonLd()}</script>
  </head>`)
        .replace('<div id="root"></div>', `<div id="root">${staticBody('/', seoTranslations['seo.home.title'].id, seoTranslations['seo.home.desc'].id)}</div>`);
      await writeFile(path.join(output, 'index.html'), home);
      const pages = Object.entries(SEO_PAGES)
        .filter(([route]) => route !== '/' && route !== '/careers/freelance-marketing-partner')
        .map(([route, entry]) => ({ route, title: seoTranslations[entry.title].id, description: seoTranslations[entry.desc].id, extra: undefined as Parameters<typeof staticBody>[3], jsonLd: '' }));
      for (const article of SPI_ARTICLES) pages.push({
        route: '/artikel/' + article.slug,
        title: article.title + ' | Sekolah Programming Indonesia',
        description: article.excerpt,
        extra: { article },
        jsonLd: articleJsonLd(article),
      });
      for (const city of CITY_PAGES) pages.push({ route: city.path, title: city.title, description: city.description, extra: { city }, jsonLd: cityJsonLd(city) });
      for (const page of pages) {
        const url = escape(SITE_URL + page.route);
        const title = escape(page.title);
        const description = escape(page.description);
        const noindex = NOINDEX_PREFIXES.some(prefix => page.route === prefix || page.route.startsWith(prefix + '/'));
        const withLd = page.jsonLd ? shell.replace('</head>', `<script type="application/ld+json">${page.jsonLd}</script>\n  </head>`) : shell;
        const html = withLd.replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`)
          .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
          .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`)
          .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
          .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
          .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`)
          .replace('<div id="root"></div>', noindex ? '<div id="root"></div>' : `<div id="root">${staticBody(page.route, page.title, page.description, page.extra)}</div>`);
        const file = path.join(output, page.route.slice(1) + '.html');
        const folder = path.dirname(file);
        await mkdir(folder, { recursive: true });
        await writeFile(file, html);
      }
      // Sitemap from the same list, so every new page and article is in it automatically.
      const today = new Date().toISOString().slice(0, 10);
      const indexable = ['/', ...pages.map((p) => p.route)].filter((route) => !NOINDEX_PREFIXES.some((prefix) => route === prefix || route.startsWith(prefix + '/')));
      const priority = (route: string) => route === '/' ? '1.0' : route.startsWith('/program/') || route === '/classes' || route.startsWith('/kursus-coding-anak-') ? '0.9' : route.startsWith('/artikel/') ? '0.7' : '0.6';
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((route) => `  <url><loc>${escape(SITE_URL + route)}</loc><lastmod>${today}</lastmod><priority>${priority(route)}</priority></url>`).join('\n')}
</urlset>
`;
      await writeFile(path.join(output, 'sitemap.xml'), sitemap);
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), staticPageMetadata()],

    base: process.env.VERCEL
      ? "/"
      : "/sekolah-programming-indonesia/",

    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          roborush3d: path.resolve(__dirname, 'spi_codeverse_3d_roborush_the_robot_adventure.html'),
        },
      },
    },

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },

    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem}', '**/*.sqlite*', '**/.git/**', '**/asset-originals/**', '**/*[Rr][Ee][Pp][Oo][Rr][Tt]*.pdf', '**/Management_SPI*.xlsx'],
      },
      hmr: process.env.DISABLE_HMR !== "true",
      watch: process.env.DISABLE_HMR === "true" ? null : {
        ignored: ['**/*.mp4', '**/*.xlsx', '**/*.mkv', '**/*.avi', '**/.git/**'],
      },
      proxy: {
        "/api": "http://localhost:3001",
        "/uploads": "http://localhost:3001",
      },
    },
  };
});

