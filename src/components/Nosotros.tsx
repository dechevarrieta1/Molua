import { Award, HeartHandshake, ShieldCheck } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Nosotros: React.FC = () => {
  return (
    <section id="nosotros" className="py-20 md:py-32 relative paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Photo 006 & Visual Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative z-10 overflow-hidden rounded-2xl border border-[#9B907B]/30 shadow-lg">
              <img
                src="/images/terroir/006.webp"
                alt="Puesta de sol sobre los olivares de Moluá en Lunlunta"
                className="w-full h-[460px] sm:h-[540px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/80 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-[11px] font-mono tracking-widest text-[#C5A059] uppercase block mb-1">
                  [ FOTO 06 • ATARDECER EN LUNLUNTA ]
                </span>
                <p className="font-serif text-lg text-[#F8F7F3]">
                  15 hectáreas cuidadas con vocación familiar en el corazón del oasis sur de Maipú.
                </p>
              </div>
            </div>

            {/* Overlapping Badge: Since 2009 */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:right-6 z-20 bg-[#161813] text-[#F8F7F3] p-5 sm:p-6 rounded-xl border border-[#9B907B]/40 shadow-xl max-w-[240px]">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-[#C5A059] block">
                {MOLUA_DATA.brand.since}
              </span>
              <span className="text-[11px] font-mono tracking-wider uppercase text-[#9B907B] block mt-1">
                Años elaborando virgen extra de alta gama
              </span>
            </div>
          </div>

          {/* Editorial Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase">
                {MOLUA_DATA.nosotros.badge}
              </span>
              <span className="text-[#9B907B]/40">•</span>
              <span className="text-xs font-mono text-[#706E66]">
                MAIPÚ • MENDOZA
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1E1A] leading-[1.15] mb-6">
              {MOLUA_DATA.nosotros.title}
            </h2>

            <p className="text-base sm:text-lg text-[#1C1E1A] font-medium leading-relaxed mb-4">
              {MOLUA_DATA.nosotros.lead}
            </p>

            <p className="text-sm sm:text-base text-[#706E66] font-light leading-relaxed mb-4">
              {MOLUA_DATA.nosotros.bodyP1}
            </p>

            <p className="text-sm sm:text-base text-[#706E66] font-light leading-relaxed mb-8">
              {MOLUA_DATA.nosotros.bodyP2}
            </p>

            {/* Founders Personal Welcome Quote */}
            <div className="p-6 rounded-xl bg-[#EFECE6]/80 border-l-4 border-[#9B907B] border-y border-r border-[#9B907B]/20 mb-8">
              <p className="text-base sm:text-lg font-serif italic text-[#1C1E1A] mb-3">
                {MOLUA_DATA.nosotros.quote}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-sm font-bold font-serif text-[#1C1E1A] block">
                    {MOLUA_DATA.nosotros.signature}
                  </span>
                  <span className="text-[11px] font-mono text-[#706E66] uppercase">
                    {MOLUA_DATA.nosotros.foundersRole}
                  </span>
                </div>
                <div className="text-[#C5A059] opacity-80">
                  <HeartHandshake className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#9B907B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase text-[#1C1E1A]">Partidas Limitadas</h4>
                  <p className="text-[12px] text-[#706E66]">Sin mezclas industriales, trazabilidad garantizada.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase text-[#1C1E1A]">Aceites Premiados</h4>
                  <p className="text-[12px] text-[#706E66]">Reconocimientos nacionales e internacionales.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
