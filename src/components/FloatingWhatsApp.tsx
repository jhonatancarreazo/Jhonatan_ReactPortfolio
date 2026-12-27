import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import type { Lang } from '../i18n';

interface FloatingWhatsAppProps {
  currentPhone: string;
  lang?: Lang;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  currentPhone,
  lang = 'es',
}) => {
  const isEn = lang === 'en';

  const handleClick = () => {
    const message = isEn
      ? "Hi Jhonatan, I'm browsing your portfolio and would like to ask a quick question."
      : 'Hola Jhonatan, estoy navegando en tu sitio web y me gustaría hacerte una consulta rápida.';
    const url = buildWhatsAppUrl(message, currentPhone);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 group">
      <button
        onClick={handleClick}
        aria-label={
          isEn
            ? 'Contact Jhonatan Carreazo on WhatsApp'
            : 'Contactar a Jhonatan Carreazo por WhatsApp'
        }
        className="relative flex items-center gap-2.5 p-3.5 sm:px-4 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all hover:scale-105 active:scale-95"
      >
        <MessageCircle className="w-6 h-6 fill-slate-950" />
        <span className="hidden sm:inline text-xs font-semibold tracking-tight">
          {isEn ? 'Chat on WhatsApp?' : '¿Hablamos por WhatsApp?'}
        </span>
      </button>
    </div>
  );
};
