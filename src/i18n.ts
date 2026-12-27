import siteEs from './data/site.json' with { type: 'json' };
import heroEs from './data/hero.json' with { type: 'json' };
import aboutEs from './data/about.json' with { type: 'json' };
import careerEs from './data/career.json' with { type: 'json' };
import projectsEs from './data/projects.json' with { type: 'json' };
import servicesEs from './data/services.json' with { type: 'json' };

import siteEn from './data/en/site.json' with { type: 'json' };
import heroEn from './data/en/hero.json' with { type: 'json' };
import aboutEn from './data/en/about.json' with { type: 'json' };
import careerEn from './data/en/career.json' with { type: 'json' };
import projectsEn from './data/en/projects.json' with { type: 'json' };
import servicesEn from './data/en/services.json' with { type: 'json' };

export type Lang = 'es' | 'en';

export function detectLang(pathname?: string): Lang {
  const path =
    pathname ??
    (typeof window !== 'undefined' ? window.location.pathname : '/');
  return /^\/en(\/|$)/.test(path) ? 'en' : 'es';
}

export const CONTENT = {
  es: {
    site: siteEs,
    hero: heroEs,
    about: aboutEs,
    career: careerEs,
    projects: projectsEs,
    services: servicesEs,
  },
  en: {
    site: siteEn,
    hero: heroEn,
    about: aboutEn,
    career: careerEn,
    projects: projectsEn,
    services: servicesEn,
  },
} as const;

export function getContent(lang: Lang) {
  return CONTENT[lang];
}
