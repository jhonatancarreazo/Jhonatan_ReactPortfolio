import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';

const distDir = path.resolve(process.cwd(), 'dist');
const indexPath = path.join(distDir, 'index.html');

const html = await readFile(indexPath, 'utf8');
const markup = renderToString(<App />);

if (!html.includes('<div id="root"></div>')) {
  throw new Error('No se encontró el contenedor #root vacío en dist/index.html.');
}

const prerenderedHtml = html.replace(
  '<div id="root"></div>',
  `<div id="root">${markup}</div>`
);

await writeFile(indexPath, prerenderedHtml, 'utf8');
console.log(`Prerender SEO completado: ${markup.length.toLocaleString('es-CO')} caracteres HTML.`);
