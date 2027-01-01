import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import type { Lang } from '../src/i18n';

const SITE_URL = 'https://jhonatancarreazo.dev';
const distDir = path.resolve(process.cwd(), 'dist');
const rawIndexPath = path.join(distDir, 'index.html');
const rawHtml = await readFile(rawIndexPath, 'utf8');

const assetTags = [
  ...(rawHtml.match(/<script\s+type="module"[^>]*src="\/assets\/[^"]+"[^>]*><\/script>/g) ?? []),
  ...(rawHtml.match(/<link\s+[^>]*href="\/assets\/[^"]+"[^>]*\/?>/g) ?? []),
].join('\n    ');

if (!assetTags) {
  throw new Error('No se encontraron assets JS/CSS de Vite en dist/index.html.');
}

const HREFLANG_TAGS = `
    <link rel="alternate" hreflang="es-CO" href="${SITE_URL}/" />
    <link rel="alternate" hreflang="es" href="${SITE_URL}/" />
    <link rel="alternate" hreflang="en" href="${SITE_URL}/en/" />
    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/en/" />`.trim();

function buildHead(lang: Lang): string {
  const isEn = lang === 'en';
  const url = isEn ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const title = isEn
    ? 'Frontend Developer (React & TypeScript) | Jhonatan Carreazo'
    : 'Desarrollador web en Cartagena | Jhonatan Carreazo';
  const description = isEn
    ? 'Frontend developer in Colombia (UTC-5) building fast websites, landing pages, and digital catalogs with React & TypeScript. Open to remote roles & freelance.'
    : 'Diseño páginas web, landing pages y catálogos digitales para negocios en Cartagena y Colombia. Sitios rápidos y enfocados en conseguir clientes.';
  const twitterDesc = isEn
    ? 'Fast custom websites, landing pages, and digital catalogs with React & TypeScript. Open to remote roles & freelance.'
    : 'Diseño páginas web, landing pages y catálogos digitales para negocios en Cartagena y Colombia.';
  const ogLocale = isEn ? 'en_US' : 'es_CO';
  const ogLocaleAlt = isEn ? 'es_CO' : 'en_US';
  const ogImageAlt = isEn
    ? 'Jhonatan Carreazo, frontend developer building custom websites and React applications'
    : 'Jhonatan Carreazo, desarrollo web para negocios en Cartagena y Colombia';

  const jsonLd = isEn
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            name: 'Jhonatan Carreazo',
            url: `${SITE_URL}/`,
            email: 'jhonatan.carreazoa@gmail.com',
            jobTitle: 'Frontend Web Developer',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Cartagena de Indias',
              addressRegion: 'Bolívar',
              addressCountry: 'CO',
            },
            sameAs: [
              'https://github.com/jhonatancarreazo',
              'https://www.linkedin.com/in/jhonatancarreazo/',
            ],
            knowsAbout: [
              'Frontend development',
              'Web design',
              'HTML5',
              'CSS3',
              'Tailwind CSS',
              'JavaScript',
              'TypeScript',
              'React',
              'Electron',
              'Landing pages',
              'Digital catalogs',
            ],
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/en/#website`,
            url: `${SITE_URL}/en/`,
            name: 'Jhonatan Carreazo | Frontend Development',
            alternateName: ['Jhonatan Carreazo', 'jhonatancarreazo.dev'],
            inLanguage: 'en',
            publisher: { '@id': `${SITE_URL}/#person` },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/en/#web-design`,
            name: 'Business websites & portfolios',
            serviceType: 'Web design and frontend development',
            description:
              'Custom websites and portfolios engineered for speed, technical SEO, and reliability using React and TypeScript.',
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Place', name: 'Worldwide' },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/en/#landing-pages`,
            name: 'High-conversion landing pages',
            serviceType: 'Landing page development',
            description:
              'Single-page websites built to present your offer clearly and turn paid or organic visitors into qualified leads.',
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Place', name: 'Worldwide' },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/en/#digital-catalogs`,
            name: 'Lightweight digital catalogs',
            serviceType: 'Digital catalog development',
            description:
              'Interactive product catalogs and digital menus with live carts and direct ordering—no marketplace commissions.',
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Place', name: 'Worldwide' },
          },
        ],
      }
    : {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Person',
            '@id': `${SITE_URL}/#person`,
            name: 'Jhonatan Carreazo',
            url: `${SITE_URL}/`,
            email: 'jhonatan.carreazoa@gmail.com',
            jobTitle: 'Desarrollador web frontend',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Cartagena de Indias',
              addressRegion: 'Bolívar',
              addressCountry: 'CO',
            },
            sameAs: [
              'https://github.com/jhonatancarreazo',
              'https://www.linkedin.com/in/jhonatancarreazo/',
            ],
            knowsAbout: [
              'Desarrollo web',
              'Diseño web',
              'HTML',
              'CSS',
              'JavaScript',
              'React',
              'TypeScript',
              'Landing pages',
              'Catálogos digitales',
            ],
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: `${SITE_URL}/`,
            name: 'Jhonatan Carreazo | Desarrollo Web',
            alternateName: ['Jhonatan Carreazo', 'jhonatancarreazo.dev'],
            inLanguage: 'es-CO',
            publisher: { '@id': `${SITE_URL}/#person` },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/#diseno-web`,
            name: 'Diseño y desarrollo de páginas web',
            serviceType: 'Diseño y desarrollo web',
            description:
              'Diseño y desarrollo de páginas web profesionales para negocios y emprendedores en Cartagena y Colombia.',
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Country', name: 'Colombia' },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/#landing-pages`,
            name: 'Diseño de landing pages',
            serviceType: 'Desarrollo de landing pages',
            description:
              'Creación de landing pages enfocadas en presentar servicios, captar clientes potenciales y generar conversiones.',
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Country', name: 'Colombia' },
          },
          {
            '@type': 'Service',
            '@id': `${SITE_URL}/#catalogos-digitales`,
            name: 'Catálogos digitales',
            serviceType: 'Diseño y desarrollo de catálogos digitales',
            description:
              'Desarrollo de catálogos digitales para negocios, con presentación de productos y contacto directo mediante WhatsApp.',
            provider: { '@id': `${SITE_URL}/#person` },
            areaServed: { '@type': 'Country', name: 'Colombia' },
          },
        ],
      };

  return `<meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#020617" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <title>${title}</title>
    <meta name="description" content="${description}" />
    <meta name="author" content="Jhonatan Carreazo" />
    <link rel="canonical" href="${url}" />
    ${HREFLANG_TAGS}
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
    <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${ogLocale}" />
    <meta property="og:locale:alternate" content="${ogLocaleAlt}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:site_name" content="Jhonatan Carreazo" />
    <meta property="og:image" content="${SITE_URL}/og-image.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${ogImageAlt}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${title}" />
    <meta name="twitter:description" content="${twitterDesc}" />
    <meta name="twitter:image" content="${SITE_URL}/og-image.png" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

    <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-MW55M3L4"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag() { dataLayer.push(arguments); }
      gtag('js', new Date());
    </script>  

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>
    ${assetTags}`;
}

function renderPage(lang: Lang): string {
  const htmlLang = lang === 'en' ? 'en' : 'es-CO';
  const markup = renderToString(<App lang={lang} />);
  return `<!doctype html>
<html lang="${htmlLang}">
  <head>
    ${buildHead(lang)}
  </head>
  <body class="bg-slate-950 text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
    <div id="root">${markup}</div>
  </body>
</html>
`;
}

await writeFile(path.join(distDir, 'index.html'), renderPage('es'), 'utf8');
await mkdir(path.join(distDir, 'en'), { recursive: true });
await writeFile(path.join(distDir, 'en', 'index.html'), renderPage('en'), 'utf8');

console.log('Prerender SEO bilingüe completado: dist/index.html (ES) y dist/en/index.html (EN).');
