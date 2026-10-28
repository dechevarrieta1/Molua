import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Interactive Tooltip Callout */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2.5 py-2.5 px-4 rounded-full bg-[#141712] text-[#F8F7F3] border border-[#9B907B]/40 shadow-2xl text-xs sm:text-sm font-mono animate-in fade-in slide-in-from-right duration-300">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold">¿Consultas o visitas guiadas?</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="p-1 text-white/50 hover:text-white transition-colors cursor-pointer ml-1"
            aria-label="Cerrar tooltip"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={MOLUA_DATA.brand.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="group relative flex items-center justify-center w-15 h-15 rounded-full bg-emerald-600 text-white shadow-2xl hover:bg-emerald-500 hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-25 animate-ping pointer-events-none" />
        <MessageCircle className="w-8 h-8" />
      </a>
    </div>
  );
};
