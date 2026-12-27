import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getContent, type Lang } from '../i18n';

interface NavbarProps {
  currentPhone: string;
  lang?: Lang;
}

const LanguageSwitcher: React.FC<{ lang: Lang }> = ({ lang }) => (
  <div
    role="group"
    aria-label={lang === 'en' ? 'Language selector' : 'Selector de idioma'}
    className="inline-flex items-center rounded-lg border border-slate-800 bg-slate-900/90 p-0.5 text-[11px] font-semibold shrink-0"
  >
    <a
      href="/"
      hrefLang="es-CO"
      aria-current={lang === 'es' ? 'page' : undefined}
      className={`px-2 py-1 rounded-md transition-colors ${
        lang === 'es'
          ? 'bg-emerald-500 text-slate-950'
          : 'text-slate-400 hover:text-white'
      }`}
    >
      ES
    </a>
    <a
      href="/en/"
      hrefLang="en"
      aria-current={lang === 'en' ? 'page' : undefined}
      className={`px-2 py-1 rounded-md transition-colors ${
        lang === 'en'
          ? 'bg-emerald-500 text-slate-950'
          : 'text-slate-400 hover:text-white'
      }`}
    >
      EN
    </a>
  </div>
);

export const Navbar: React.FC<NavbarProps> = ({ currentPhone, lang = 'es' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { career: careerData, site: siteData } = getContent(lang);
  const isEn = lang === 'en';

  const navLinks = [
    { label: isEn ? 'Services' : 'Servicios', href: '#servicios' },
    { label: isEn ? 'Projects' : 'Proyectos', href: '#proyectos' },
    { label: isEn ? 'About' : 'Sobre mí', href: '#sobre-mi' },
    { label: isEn ? 'Process' : 'Mi Proceso', href: '#proceso' },
    { label: isEn ? 'FAQ' : 'Preguntas', href: '#faq' },
    { label: isEn ? 'Quote' : 'Cotizador', href: '#cotizador' },
    ...(careerData.disponibleEmpleo
      ? [{ label: isEn ? 'Career' : 'Empleo', href: '#empleo' }]
      : []),
  ];

  const handleWhatsAppClick = () => {
    const message = isEn
      ? 'Hi Jhonatan, I reviewed your portfolio and would like to talk about a website or project.'
      : 'Hola Jhonatan, estuve revisando tu portafolio y me gustaría hablar sobre una página web para mi negocio.';
    const url = buildWhatsAppUrl(message, currentPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 xl:gap-8 h-18">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-emerald-400 transition-colors"
          >
            {siteData.brandName}
            <span className="text-emerald-500">{siteData.brandSuffix}</span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label={isEn ? 'Primary navigation' : 'Navegación principal'}
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-slate-300"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language switcher + 1 primary action */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageSwitcher lang={lang} />
            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-sm hover:shadow transition-all whitespace-nowrap shrink-0 active:scale-95"
            >
              <span>{isEn ? 'Message on WhatsApp' : 'Escribir al WhatsApp'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile / Tablet controls */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher lang={lang} />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen
                  ? isEn
                    ? 'Close navigation menu'
                    : 'Cerrar menú de navegación'
                  : isEn
                    ? 'Open navigation menu'
                    : 'Abrir menú de navegación'
              }
              aria-expanded={mobileMenuOpen}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950 px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-900"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleWhatsAppClick();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors"
            >
              <span>{isEn ? 'Chat on WhatsApp' : 'Conversar por WhatsApp'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
