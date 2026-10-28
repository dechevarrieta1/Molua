import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      {/* Interactive Tooltip Callout */}
      {showTooltip && (
        <div className="hidden sm:flex items-center gap-2 py-2 px-3.5 rounded-full bg-[#161813] text-[#F8F7F3] border border-[#9B907B]/40 shadow-xl text-xs font-mono animate-in fade-in slide-in-from-right duration-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>¿Consultas o visitas guiadas?</span>
          <button
            onClick={() => setShowTooltip(false)}
            className="p-0.5 text-white/50 hover:text-white transition-colors cursor-pointer ml-1"
            aria-label="Cerrar tooltip"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <a
        href={MOLUA_DATA.brand.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 text-white shadow-2xl hover:bg-emerald-500 hover:scale-110 active:scale-95 transition-all duration-300"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 opacity-25 animate-ping pointer-events-none" />
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
};
