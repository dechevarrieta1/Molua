import { Award, Sparkles, ChevronRight } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-36 sm:pt-48 pb-28 md:pb-40 overflow-hidden paper-grain">
      {/* Background Subtle Watermark */}
      <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] pointer-events-none opacity-[0.035] select-none">
        <img
          src="/brand/molua-logo-color.png"
          alt=""
          className="w-full h-full object-contain filter grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Tag & Pretitle */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9B907B]/15 border border-[#9B907B]/30 text-[#9B907B] font-mono text-xs sm:text-sm tracking-widest uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            {MOLUA_DATA.hero.pretitle}
          </span>
          <span className="text-xs sm:text-sm font-mono text-[#706E66] tracking-wider uppercase">
            [ EMPRESA FAMILIAR • PARTIDAS LIMITADAS ]
          </span>
        </div>

        {/* Monumental Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16">
          <div className="lg:col-span-8">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif text-[#1C1E1A] leading-[1.05] tracking-tight mb-8">
              La pureza viva del terruño <br />
              <span className="italic font-normal text-[#9B907B]">en cada gota.</span>
            </h1>
            <p className="text-xl sm:text-2xl text-[#4A4740] font-light max-w-2xl leading-relaxed">
              {MOLUA_DATA.hero.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="p-7 rounded-2xl bg-[#EFECE6]/80 border border-[#9B907B]/25 backdrop-blur-md">
              <div className="flex items-center gap-2.5 mb-3 text-[#C5A059]">
                <Award className="w-5 h-5" />
                <span className="text-sm font-mono font-bold tracking-wider text-[#1C1E1A] uppercase">
                  SELLO IG MENDOZA
                </span>
              </div>
              <p className="text-sm text-[#595751] leading-relaxed">
                Reconocimiento oficial a nuestro blend Corte Único, avalando el origen geográfico y los estándares más exigentes de calidad olivícola.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#141712] text-[#F8F7F3] rounded-full text-sm font-mono tracking-wider uppercase hover:bg-[#9B907B] transition-all duration-300 shadow-md font-semibold"
              >
                {MOLUA_DATA.hero.ctaCatalogue}
                <ChevronRight className="w-4 h-4 text-[#C5A059]" />
              </a>
              <a
                href="#turismo"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#EFECE6] text-[#1C1E1A] border border-[#9B907B]/40 rounded-full text-sm font-mono tracking-wider uppercase hover:bg-[#9B907B]/15 transition-all duration-300 font-semibold"
              >
                {MOLUA_DATA.hero.ctaTourism}
              </a>
            </div>
          </div>
        </div>

        {/* Minimalist Editorial Photography Spread (001, 002, 003) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 mb-20">
          {/* Main Panorama: Photo 001 */}
          <div className="md:col-span-7 group relative overflow-hidden rounded-2xl border border-[#9B907B]/25 min-h-[420px] md:min-h-[540px] shadow-sm">
            <img
              src="/images/terroir/001.webp"
              alt="Olivar de Moluá con vista a la Cordillera de los Andes, Lunlunta"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/80 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-2 font-semibold">
                [ FOTO 01 • TERROIR LUNLUNTA, MAIPÚ ]
              </span>
              <p className="font-serif text-xl md:text-2xl font-normal text-[#F8F7F3] max-w-lg leading-snug">
                Finca en Lunlunta. Suelo pedregoso aluvial regado por agua pura de deshielo andino.
              </p>
            </div>
          </div>

          {/* Centenary Olive Tree: Photo 002 & Fruit: Photo 003 */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="group relative overflow-hidden rounded-2xl border border-[#9B907B]/25 min-h-[250px] shadow-sm flex-1">
              <img
                src="/images/terroir/002.webp"
                alt="Olivo centenario en Lunlunta"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-1 font-semibold">
                  [ FOTO 02 • TRADICIÓN VIVA ]
                </span>
                <p className="text-base font-serif text-[#F8F7F3]">
                  Olivos centenarios cultivados con respeto al ecosistema natural.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[#9B907B]/25 min-h-[250px] shadow-sm flex-1">
              <img
                src="/images/terroir/003.webp"
                alt="Aceitunas en envero para molienda en frío"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-1 font-semibold">
                  [ FOTO 03 • COSECHA MANUAL ]
                </span>
                <p className="text-base font-serif text-[#F8F7F3]">
                  Recolección en su punto óptimo de madurez y molienda inmediata.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental Technical Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 sm:p-10 rounded-2xl bg-[#EFECE6]/70 border border-[#9B907B]/25">
          {MOLUA_DATA.hero.features.map((item, idx) => (
            <div key={idx} className="flex flex-col border-l-2 border-[#9B907B] pl-5">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1E1A] mb-1">
                {item.value}
              </span>
              <span className="text-xs sm:text-sm font-mono tracking-wider text-[#706E66] uppercase font-semibold">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
