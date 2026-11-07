import { Award, HeartHandshake, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Nosotros: React.FC = () => {
  return (
    <section id="nosotros" className="py-24 md:py-36 relative paper-grain transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          {/* Photo 006 & Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative z-10 overflow-hidden rounded-3xl border border-[#9B907B]/30 dark:border-[#9B907B]/45 shadow-xl">
              <img
                src="/images/finca/nosotros-familia-molua.webp"
                alt="Vanina y Pablo en Finca Olivícola Moluá en Lunlunta"
                className="w-full h-[520px] sm:h-[620px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/85 via-transparent to-transparent opacity-85" />
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-2 font-semibold">
                  FINCA LUNLUNTA • PAISAJE PRODUCTIVO
                </span>
                <p className="font-serif text-xl sm:text-2xl text-[#F8F7F3] leading-snug">
                  15 hectáreas cuidadas con vocación familiar en el corazón del oasis sur de Maipú.
                </p>
              </div>
            </div>

            {/* Overlapping Badge: Since 2009 */}
            <div className="absolute -bottom-8 -right-4 sm:-bottom-10 sm:right-8 z-20 bg-[#141712] dark:bg-[#1C2018] text-[#F8F7F3] p-7 sm:p-8 rounded-2xl border border-[#9B907B]/40 dark:border-[#9B907B]/50 shadow-2xl max-w-[280px]">
              <span className="text-4xl sm:text-5xl font-serif font-bold text-[#C5A059] block">
                {MOLUA_DATA.brand.since}
              </span>
              <span className="text-xs font-mono tracking-wider uppercase text-[#9B907B] dark:text-[#CBC7BE] block mt-1.5 font-semibold">
                Años elaborando virgen extra de alta gama
              </span>
            </div>
          </motion.div>

          {/* Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase font-semibold">
                {MOLUA_DATA.nosotros.badge}
              </span>
              <span className="text-[#9B907B]/40">•</span>
              <span className="text-xs sm:text-sm font-mono text-[#706E66] dark:text-[#A6A298] uppercase font-semibold">
                LUNLUNTA • MENDOZA
              </span>
            </div>

            <h2 className="text-4xl sm:text-6xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3] leading-[1.12] mb-8">
              {MOLUA_DATA.nosotros.title}
            </h2>

            <p className="text-xl sm:text-2xl text-[#1C1E1A] dark:text-[#E8E6E0] font-light leading-relaxed mb-6">
              {MOLUA_DATA.nosotros.lead}
            </p>

            <p className="text-base sm:text-lg text-[#595751] dark:text-[#CBC7BE] font-light leading-relaxed mb-6">
              {MOLUA_DATA.nosotros.bodyP1}
            </p>

            <p className="text-base sm:text-lg text-[#595751] dark:text-[#CBC7BE] font-light leading-relaxed mb-10">
              {MOLUA_DATA.nosotros.bodyP2}
            </p>

            {/* Founders Personal Welcome Quote */}
            <div className="p-8 rounded-2xl bg-[#EFECE6]/90 dark:bg-[#1C2018]/90 border-l-4 border-[#9B907B] dark:border-[#C5A059] border-y border-r border-[#9B907B]/20 dark:border-[#9B907B]/30 mb-10 shadow-sm">
              <p className="text-xl sm:text-2xl font-serif italic text-[#1C1E1A] dark:text-[#F8F7F3] mb-4 leading-snug">
                {MOLUA_DATA.nosotros.quote}
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-lg font-bold font-serif text-[#1C1E1A] dark:text-[#F8F7F3] block">
                    {MOLUA_DATA.nosotros.signature}
                  </span>
                  <span className="text-xs font-mono text-[#706E66] dark:text-[#A6A298] uppercase tracking-wider font-semibold">
                    {MOLUA_DATA.nosotros.foundersRole}
                  </span>
                </div>
                <div className="text-[#C5A059]">
                  <HeartHandshake className="w-8 h-8" />
                </div>
              </div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-[#9B907B] dark:text-[#C5A059] shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-mono font-bold uppercase text-[#1C1E1A] dark:text-[#F8F7F3] mb-1">Partidas Limitadas</h4>
                  <p className="text-sm text-[#595751] dark:text-[#CBC7BE]">Sin mezclas industriales, trazabilidad 100% garantizada.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Award className="w-6 h-6 text-[#C5A059] shrink-0 mt-1" />
                <div>
                  <h4 className="text-sm font-mono font-bold uppercase text-[#1C1E1A] dark:text-[#F8F7F3] mb-1">Aceites Premiados</h4>
                  <p className="text-sm text-[#595751] dark:text-[#CBC7BE]">Reconocimientos de prestigio nacional e internacional.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
