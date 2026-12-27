import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { QuoteCalculator } from './components/QuoteCalculator';
import { FaqSection } from './components/FaqSection';
import { CtaFinalSection } from './components/CtaFinalSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { DEFAULT_WHATSAPP_NUMBER } from './utils/whatsapp';
import { CareerSection } from './components/CareerSection';
import type { Lang } from './i18n';

interface AppProps {
  lang?: Lang;
}

export default function App({ lang = 'es' }: AppProps) {
  const [currentPhone] = useState<string>(DEFAULT_WHATSAPP_NUMBER);

  return (
    <div
      data-lang={lang}
      className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200"
    >
      {/* Main Top Navigation */}
      <Navbar currentPhone={currentPhone} lang={lang} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero currentPhone={currentPhone} lang={lang} />
        <ServicesSection currentPhone={currentPhone} lang={lang} />
        <ProjectsSection lang={lang} />
        <AboutSection currentPhone={currentPhone} lang={lang} />
        <ProcessSection lang={lang} />
        <QuoteCalculator currentPhone={currentPhone} lang={lang} />
        <FaqSection currentPhone={currentPhone} lang={lang} />
        <CareerSection currentPhone={currentPhone} lang={lang} />
        <CtaFinalSection currentPhone={currentPhone} lang={lang} />
      </main>

      {/* Footer */}
      <Footer currentPhone={currentPhone} lang={lang} />

      {/* Floating Instant WhatsApp Button */}
      <FloatingWhatsApp currentPhone={currentPhone} lang={lang} />
    </div>
  );
}
