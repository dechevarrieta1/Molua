import { Wine, MessageCircle, Info } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const VinoRenill: React.FC = () => {
  const renill = MOLUA_DATA.vinoRenill;

  return (
    <section id="renill" className="py-24 md:py-40 bg-[#121410] text-[#F8F7F3] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#9B907B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Left Column: Wine Bottle Presentation (Monumental Centerpiece) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-md w-full rounded-3xl overflow-hidden border border-[#9B907B]/30 shadow-2xl bg-gradient-to-b from-white/5 to-white/0 p-6 sm:p-8 flex items-center justify-center min-h-[480px]">
              <img
                src={renill.image}
                alt="Botella de Vino Malbec Renill de Lunlunta 2026"
                className="max-h-[500px] w-auto object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121410]/90 border border-[#9B907B]/40 text-[#C5A059] font-mono text-xs tracking-widest uppercase font-bold shadow-lg">
                <Wine className="w-4 h-4" />
                VINO TINTO DE AUTOR
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Storytelling & Manifesto */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[#C5A059] uppercase font-bold">
                {renill.badge}
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-3 leading-tight">
              {renill.name}
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-mono text-[#9B907B] uppercase mb-8 tracking-wider font-semibold">
              <span>{renill.varietal}</span>
              <span>•</span>
              <span>{renill.edition}</span>
              <span>•</span>
              <span className="text-[#C5A059]">{renill.specs}</span>
            </div>

            {/* Manifesto Quote */}
            <div className="p-8 sm:p-10 rounded-2xl bg-white/5 border-l-4 border-[#C5A059] border-y border-r border-white/10 mb-10">
              <h3 className="text-2xl sm:text-3xl font-serif italic text-white mb-5 leading-snug">
                «{renill.manifestoTitle}»
              </h3>
              <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed whitespace-pre-line">
                {renill.manifestoBody}
              </p>
            </div>

            {/* Legal INV and Inquiry */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3 text-xs sm:text-sm font-mono text-[#9B907B] max-w-sm">
                <Info className="w-5 h-5 shrink-0 text-[#C5A059]" />
                <span>{renill.invText}</span>
              </div>

              <a
                href={`https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por%20la%20partida%20de%20vino%20Renill%20de%20Lunlunta%20Malbec.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#C5A059] text-[#121410] font-mono text-sm tracking-wider uppercase font-bold hover:bg-[#d8b571] transition-all duration-300 shadow-xl cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consultar Partida Limitada</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
