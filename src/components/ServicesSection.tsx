import React from 'react';
import { ArrowUpRight, Check, Zap, Globe, ShoppingBag, Clock } from 'lucide-react';
import { Service } from '../types';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getContent, type Lang } from '../i18n';

interface ServicesSectionProps {
  currentPhone: string;
  lang?: Lang;
}

const renderServiceIcon = (icon?: Service['icon']) => {
  if (icon === 'globe') return <Globe className="w-5 h-5" />;
  if (icon === 'bag') return <ShoppingBag className="w-5 h-5" />;
  return <Zap className="w-5 h-5" />;
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  currentPhone,
  lang = 'es',
}) => {
  const isEn = lang === 'en';
  const { services: servicesData } = getContent(lang);
  const services = servicesData.items as unknown as Service[];

  const handleServiceQuote = (serviceName: string) => {
    const text = isEn
      ? `Hi Jhonatan, I'm interested in a quote for "${serviceName}". Could we discuss scope and timeline?`
      : `Hola Jhonatan, me interesa cotizar el servicio de "${serviceName}" para mi negocio. ¿Podemos conversar sobre tiempos y detalles?`;
    const url = buildWhatsAppUrl(text, currentPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="servicios" className="py-20 md:py-28 bg-slate-900/50 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">
            {isEn ? 'Core Services' : 'Servicios Especializados'}
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            {isEn
              ? 'Web solutions focused on real business outcomes'
              : 'Soluciones web enfocadas en resultados reales para tu negocio'}
          </h2>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            {isEn
              ? 'No unnecessary bloat or heavy templates. I build fast, dependable digital assets that help you convert visitors and stand out online.'
              : 'Sin código innecesario ni plantillas pesadas. Construyo herramientas comerciales que te ayudan a vender más y proyectar solidez frente a tu competencia.'}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {services.map((service) => {
            const isFeatured = Boolean(service.featured);

            return (
              <div
                key={service.id}
                className={`relative flex flex-col justify-between rounded-2xl p-7 lg:p-8 transition-all ${
                  isFeatured
                    ? 'bg-slate-900 border-2 border-emerald-500/40 shadow-xl shadow-emerald-950/30'
                    : 'bg-slate-900/70 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {isFeatured && (
                  <div className="absolute -top-3.5 left-8 px-3 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-bold uppercase tracking-wider">
                    {isEn ? 'Most Popular' : 'Más Solicitado'}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-2xl font-bold text-slate-500">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-emerald-400">
                      {renderServiceIcon(service.icon)}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-300 mb-6 leading-relaxed">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-3 pt-4 border-t border-slate-800">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {isEn ? "What's included?" : '¿Qué incluye el proyecto?'}
                    </div>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs text-slate-300 leading-normal">
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs">
                    <span className="text-slate-400 block font-medium mb-1">
                      {isEn ? 'Ideal for:' : 'Ideal para:'}
                    </span>
                    <span className="text-slate-200">{service.idealFor}</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{isEn ? 'Estimated timeline:' : 'Tiempo estimado:'}</span>
                    </span>
                    <span className="font-medium text-slate-200">{service.estimatedTime}</span>
                  </div>

                  <button
                    onClick={() => handleServiceQuote(service.title)}
                    className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold transition-all ${
                      isFeatured
                        ? 'bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-md shadow-emerald-500/20'
                        : 'bg-slate-800 hover:bg-slate-700 text-white'
                    }`}
                  >
                    <span>{isEn ? 'Request a quote' : 'Cotizar este servicio'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
