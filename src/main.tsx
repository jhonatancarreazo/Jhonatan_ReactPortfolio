import React from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App';
import { detectLang } from './i18n';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento raíz #root.');
}

const lang = detectLang();
document.documentElement.lang = lang === 'en' ? 'en' : 'es-CO';

hydrateRoot(rootElement, <App lang={lang} />);
