import React from 'react';
import { ShieldCheck, Smartphone, MessageCircle, Code2, Cpu } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getContent, type Lang } from '../i18n';

interface AboutSectionProps {
  currentPhone: string;
  lang?: Lang;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentPhone, lang = 'es' }) => {
  const { about: aboutData } = getContent(lang);

  const handleContact = () => {
    const url = buildWhatsAppUrl(aboutData.ctaMessage, currentPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="sobre-mi" className="py-20 md:py-28 bg-slate-900/40 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Personal Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              {aboutData.kicker}
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
              {aboutData.headline}
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Guarantees */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {aboutData.guarantees.map((guarantee, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="flex items-center gap-2.5 mb-1.5 text-white font-semibold text-sm">
                    {idx === 1 ? (
                      <Smartphone className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    )}
                    <span>{guarantee.title}</span>
                  </div>
                  <p className="text-xs text-slate-400">{guarantee.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={handleContact}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>{aboutData.ctaLabel}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Practical Skills */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-6 sm:p-8 bg-slate-950 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>{aboutData.skillsTitle}</span>
              </div>

              <div className="space-y-4">
                {aboutData.skills.map((skill, idx) => (
                  <div key={idx} className="pb-3 border-b border-slate-900 last:border-0 last:pb-0">
                    <div className="text-sm font-semibold text-white mb-0.5">
                      {skill.name}
                    </div>
                    <div className="text-xs text-slate-400">
                      {skill.desc}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-800 flex items-start gap-3">
                <Cpu className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-400">
                  <span className="font-semibold text-slate-200 block">{aboutData.footnoteTitle}</span>
                  {aboutData.footnoteDesc}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
