import React from 'react';
import { Briefcase, FileDown, Mail, ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getContent, type Lang } from '../i18n';

interface CareerSectionProps {
  currentPhone: string;
  lang?: Lang;
}

export const CareerSection: React.FC<CareerSectionProps> = ({ currentPhone, lang = 'es' }) => {
  const isEn = lang === 'en';
  const { career: careerData, site: siteData } = getContent(lang);

  if (!careerData.disponibleEmpleo) return null;

  const cvUrl = careerData.cvUrl.trim();
  const email = (careerData.email || siteData.email).trim();
  const linkedinUrl = (careerData.linkedinUrl || siteData.linkedinUrl).trim();
  const githubUrl = (careerData.githubUrl || siteData.githubUrl).trim();
  const whatsappMensaje = careerData.whatsappMensaje.trim();

  const handleWhatsAppClick = () => {
    const url = buildWhatsAppUrl(whatsappMensaje, currentPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="empleo"
      aria-labelledby="empleo-titulo"
      className="py-20 bg-slate-950 border-t border-slate-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            <Briefcase className="w-3.5 h-3.5" />
            <span>{careerData.etiqueta}</span>
          </span>

          <h2
            id="empleo-titulo"
            className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance max-w-3xl"
          >
            {careerData.titulo}
          </h2>

          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
            {careerData.resumen}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {careerData.puntos.map((item) => (
              <article
                key={item.titulo}
                className="rounded-xl border border-slate-800 bg-slate-950/70 p-5"
              >
                <h3 className="text-sm font-semibold text-white">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.detalle}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-all active:scale-95"
              >
                <FileDown className="w-4 h-4" />
                <span>{isEn ? 'View / Download Resume (PDF)' : 'Ver / Descargar CV (PDF)'}</span>
              </a>
            )}

            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            )}

            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 hover:bg-slate-800 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-400" />
                <span>{email}</span>
              </a>
            )}

            {whatsappMensaje && (
              <button
                type="button"
                onClick={handleWhatsAppClick}
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 px-4 py-2.5 text-sm font-medium text-emerald-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{isEn ? 'Message on WhatsApp' : 'Escribir por WhatsApp'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
