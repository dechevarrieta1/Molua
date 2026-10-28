import { Wine, MessageCircle, Info } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const VinoRenill: React.FC = () => {
  const renill = MOLUA_DATA.vinoRenill;

  return (
    <section id="renill" className="py-20 md:py-32 bg-[#161813] text-[#F8F7F3] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#9B907B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Wine Bottle Presentation */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm rounded-2xl overflow-hidden border border-[#9B907B]/30 shadow-2xl bg-gradient-to-b from-white/5 to-white/0 p-4">
              <img
                src={renill.image}
                alt="Botella de Vino Malbec Renill de Lunlunta 2026"
                className="w-full h-auto rounded-xl object-contain transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161813]/90 border border-[#9B907B]/40 text-[#C5A059] font-mono text-[10px] tracking-widest uppercase">
                <Wine className="w-3 h-3" />
                VINO TINTO DE AUTOR
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Storytelling & Manifesto */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase">
                {renill.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-2">
              {renill.name}
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#9B907B] uppercase mb-6 tracking-wider">
              <span>{renill.varietal}</span>
              <span>•</span>
              <span>{renill.edition}</span>
              <span>•</span>
              <span className="text-[#C5A059]">{renill.specs}</span>
            </div>

            {/* Manifesto Quote */}
            <div className="p-6 rounded-xl bg-white/5 border-l-4 border-[#C5A059] border-y border-r border-white/10 mb-8">
              <h3 className="text-xl sm:text-2xl font-serif italic text-white mb-4">
                «{renill.manifestoTitle}»
              </h3>
              <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed whitespace-pre-line">
                {renill.manifestoBody}
              </p>
            </div>

            {/* Legal INV and Inquiry */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#9B907B] max-w-sm">
                <Info className="w-4 h-4 shrink-0 text-[#C5A059]" />
                <span>{renill.invText}</span>
              </div>

              <a
                href={`https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por%20la%20partida%20de%20vino%20Renill%20de%20Lunlunta%20Malbec.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-[#C5A059] text-[#161813] font-mono text-xs tracking-wider uppercase font-bold hover:bg-[#d8b571] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar por Partida Limitada
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
