import { Award, Sparkles, ChevronRight } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative pt-28 sm:pt-36 pb-20 md:pb-28 overflow-hidden paper-grain">
      {/* Background Watermark Tree Symbol */}
      <div className="absolute right-0 top-1/4 -translate-y-1/2 w-96 h-96 md:w-[600px] md:h-[600px] pointer-events-none opacity-[0.035] select-none">
        <img
          src="/brand/molua-logo-color.png"
          alt=""
          className="w-full h-full object-contain filter grayscale"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Tag & Pretitle */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9B907B]/15 border border-[#9B907B]/30 text-[#9B907B] font-mono text-[11px] tracking-widest uppercase">
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            {MOLUA_DATA.hero.pretitle}
          </span>
          <span className="text-xs font-mono text-[#706E66]">
            [ EMPRESA FAMILIAR • TERROIR DE ALTURA ]
          </span>
        </div>

        {/* Monumental Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#1C1E1A] leading-[1.08] tracking-tight mb-6">
              Bienvenidos a <br />
              <span className="italic font-normal text-[#9B907B]">Olivícola Moluá.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#706E66] font-light max-w-2xl leading-relaxed">
              {MOLUA_DATA.hero.subtitle}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="p-5 rounded-lg bg-[#EFECE6]/80 border border-[#9B907B]/20 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2 text-[#C5A059]">
                <Award className="w-4 h-4" />
                <span className="text-xs font-mono font-bold tracking-wider text-[#1C1E1A]">
                  SELLO IG MENDOZA
                </span>
              </div>
              <p className="text-xs text-[#706E66] leading-relaxed">
                Reconocimiento oficial a nuestro blend Corte Único, avalando el origen geográfico y los estándares más exigentes de calidad.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#161813] text-[#F8F7F3] rounded text-xs font-mono tracking-wider uppercase hover:bg-[#9B907B] transition-all duration-300 shadow-sm"
              >
                {MOLUA_DATA.hero.ctaCatalogue}
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#turismo"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#EFECE6] text-[#1C1E1A] border border-[#9B907B]/40 rounded text-xs font-mono tracking-wider uppercase hover:bg-[#9B907B]/10 transition-all duration-300"
              >
                {MOLUA_DATA.hero.ctaTourism}
              </a>
            </div>
          </div>
        </div>

        {/* Editorial Photo Collage Grid (Photos 001, 002, 003) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 mb-16">
          {/* Main Panorama: Photo 001 */}
          <div className="md:col-span-7 group relative overflow-hidden rounded-xl border border-[#9B907B]/20 min-h-[340px] md:min-h-[460px] shadow-sm">
            <img
              src="/images/terroir/001.webp"
              alt="Olivar de Moluá con vista a la Cordillera de los Andes, Lunlunta"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/80 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] font-mono tracking-widest text-[#C5A059] uppercase block mb-1">
                [ FOTO 01 • TERROIR LUNLUNTA ]
              </span>
              <p className="font-serif text-lg md:text-xl font-normal text-[#F8F7F3]">
                Finca en Lunlunta, Maipú. Suelo aluvial regado por agua pura de deshielo.
              </p>
            </div>
          </div>

          {/* Centenary Olive Tree: Photo 002 */}
          <div className="md:col-span-5 flex flex-col gap-4 lg:gap-6">
            <div className="group relative overflow-hidden rounded-xl border border-[#9B907B]/20 min-h-[220px] shadow-sm flex-1">
              <img
                src="/images/terroir/002.webp"
                alt="Olivo centenario en Lunlunta"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block">
                  [ FOTO 02 • TRADICIÓN VIVA ]
                </span>
                <p className="text-sm font-serif text-[#F8F7F3]">
                  Olivos centenarios cultivados con respeto al ecosistema.
                </p>
              </div>
            </div>

            {/* Fruit in Envero: Photo 003 */}
            <div className="group relative overflow-hidden rounded-xl border border-[#9B907B]/20 min-h-[200px] shadow-sm flex-1">
              <img
                src="/images/terroir/003.webp"
                alt="Aceitunas en envero para molienda en frío"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block">
                  [ FOTO 03 • COSECHA MANUAL ]
                </span>
                <p className="text-sm font-serif text-[#F8F7F3]">
                  Recolección en su punto óptimo de madurez y molienda inmediata.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Swiss Technical Strip (Acidez, Molienda, etc.) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-xl bg-[#EFECE6]/60 border border-[#9B907B]/25">
          {MOLUA_DATA.hero.features.map((item, idx) => (
            <div key={idx} className="flex flex-col border-l-2 border-[#9B907B] pl-4">
              <span className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1E1A] mb-1">
                {item.value}
              </span>
              <span className="text-xs font-mono tracking-wider text-[#706E66] uppercase">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
