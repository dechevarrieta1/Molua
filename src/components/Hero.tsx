import { Award, Sparkles, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { MOLUA_DATA } from '../data/moluaContent';
import { useTheme } from '../context/ThemeContext';

export const Hero: React.FC = () => {
  const { theme } = useTheme();

  return (
    <section id="inicio" className="relative pt-36 sm:pt-48 pb-28 md:pb-40 overflow-hidden paper-grain">
      {/* Background Subtle Watermark */}
      <div className="absolute right-0 top-1/3 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] pointer-events-none opacity-[0.035] dark:opacity-[0.05] select-none transition-opacity duration-500">
        <img
          src={theme === 'dark' ? '/brand/molua-logo-white.png' : '/brand/molua-logo-color.png'}
          alt=""
          className="w-full h-full object-contain filter grayscale dark:grayscale-0 transition-all duration-500"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Top Tag & Pretitle */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center gap-4 mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#9B907B]/15 dark:bg-[#9B907B]/20 border border-[#9B907B]/30 text-[#9B907B] dark:text-[#C5A059] font-mono text-xs sm:text-sm tracking-widest uppercase font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            {MOLUA_DATA.hero.pretitle}
          </span>
          <span className="text-xs sm:text-sm font-mono text-[#706E66] dark:text-[#A6A298] tracking-wider uppercase">
            [ EMPRESA FAMILIAR • PARTIDAS LIMITADAS ]
          </span>
        </motion.div>

        {/* Monumental Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3] leading-[1.05] tracking-tight mb-8">
              La pureza viva del terruño <br />
              <span className="italic font-normal text-[#9B907B] dark:text-[#C5A059]">en cada gota.</span>
            </h1>
            <p className="text-xl sm:text-2xl text-[#4A4740] dark:text-[#CBC7BE] font-light max-w-2xl leading-relaxed">
              {MOLUA_DATA.hero.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="p-7 rounded-2xl bg-[#EFECE6]/80 dark:bg-[#1C2018]/85 border border-[#9B907B]/25 dark:border-[#9B907B]/35 backdrop-blur-md shadow-sm">
              <div className="flex items-center gap-2.5 mb-3 text-[#C5A059]">
                <Award className="w-5 h-5 text-[#C5A059]" />
                <span className="text-sm font-mono font-bold tracking-wider text-[#1C1E1A] dark:text-[#F8F7F3] uppercase">
                  SELLO IG MENDOZA
                </span>
              </div>
              <p className="text-sm text-[#595751] dark:text-[#CBC7BE] leading-relaxed">
                Reconocimiento oficial a nuestro blend Corte Único, avalando el origen geográfico y los estándares más exigentes de calidad olivícola.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#productos"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#141712] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#121410] rounded-full text-sm font-mono tracking-wider uppercase hover:bg-[#9B907B] dark:hover:bg-[#C5A059] transition-all duration-300 shadow-md font-semibold cursor-pointer"
              >
                {MOLUA_DATA.hero.ctaCatalogue}
                <ChevronRight className="w-4 h-4 text-[#C5A059] dark:text-[#121410]" />
              </a>
              <a
                href="#turismo"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#EFECE6] dark:bg-[#1C2018] text-[#1C1E1A] dark:text-[#F8F7F3] border border-[#9B907B]/40 rounded-full text-sm font-mono tracking-wider uppercase hover:bg-[#9B907B]/15 dark:hover:bg-[#9B907B]/25 transition-all duration-300 font-semibold cursor-pointer"
              >
                {MOLUA_DATA.hero.ctaTourism}
              </a>
            </div>
          </motion.div>
        </div>

        {/* Minimalist Editorial Photography Spread (001, 002, 003) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 mb-20"
        >
          {/* Main Panorama: Photo 001 */}
          <div className="md:col-span-7 group relative overflow-hidden rounded-2xl border border-[#9B907B]/25 dark:border-[#9B907B]/35 min-h-[420px] md:min-h-[540px] shadow-sm">
            <img
              src="/images/finca/finca-patio-olivo.webp"
              alt="Olivar de Moluá con vista a la Cordillera de los Andes, Lunlunta"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/85 via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-2 font-semibold">
                TERROIR HISTÓRICO • LUNLUNTA, MENDOZA
              </span>
              <p className="font-serif text-xl md:text-2xl font-normal text-[#F8F7F3] max-w-lg leading-snug">
                Finca en Lunlunta. Suelo pedregoso aluvial regado por agua pura de deshielo andino.
              </p>
            </div>
          </div>

          {/* Centenary Olive Tree: Photo 002 & Fruit: Photo 003 */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="group relative overflow-hidden rounded-2xl border border-[#9B907B]/25 dark:border-[#9B907B]/35 min-h-[250px] shadow-sm flex-1">
              <img
                src="/images/finca/olivos-frutos-cosecha.webp"
                alt="Olivo centenario en Lunlunta"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-1 font-semibold">
                  TRADICIÓN & HERENCIA VIVA
                </span>
                <p className="text-base font-serif text-[#F8F7F3]">
                  Olivos centenarios cultivados con respeto al ecosistema natural.
                </p>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl border border-[#9B907B]/25 dark:border-[#9B907B]/35 min-h-[250px] shadow-sm flex-1">
              <img
                src="/images/finca/aceitunas-envero-cosecha.webp"
                alt="Aceitunas en envero para molienda en frío"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/75 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-1 font-semibold">
                  COSECHA EN PUNTO EXACTO
                </span>
                <p className="text-base font-serif text-[#F8F7F3]">
                  Recolección en su punto óptimo de madurez y molienda inmediata.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Monumental Technical Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 sm:p-10 rounded-2xl bg-[#EFECE6]/70 dark:bg-[#1C2018]/80 border border-[#9B907B]/25 dark:border-[#9B907B]/35 shadow-sm"
        >
          {MOLUA_DATA.hero.features.map((item, idx) => (
            <div key={idx} className="flex flex-col border-l-2 border-[#9B907B] dark:border-[#C5A059] pl-5">
              <span className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-1">
                {item.value}
              </span>
              <span className="text-xs sm:text-sm font-mono tracking-wider text-[#706E66] dark:text-[#A6A298] uppercase font-semibold">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
