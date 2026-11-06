import { Cpu, Sun, RefreshCw, Star, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Sustentabilidad: React.FC = () => {
  return (
    <section id="sustentabilidad" className="py-24 md:py-36 bg-[#EFECE6]/40 dark:bg-[#141712]/50 border-y border-[#9B907B]/20 dark:border-[#9B907B]/30 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8"
        >
          <div className="max-w-3xl">
            <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block mb-3 font-semibold">
              {MOLUA_DATA.sostenibilidad.badge}
            </span>
            <h2 className="text-4xl sm:text-6xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3] leading-[1.1]">
              {MOLUA_DATA.sostenibilidad.title}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#595751] dark:text-[#CBC7BE] max-w-md font-light leading-relaxed">
            {MOLUA_DATA.sostenibilidad.desc}
          </p>
        </motion.div>

        {/* Process Showcase: Photo 004 & Large Editorial Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-28">
          {/* Centrifugal Plant Photo 004 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative group overflow-hidden rounded-2xl border border-[#9B907B]/20 dark:border-[#9B907B]/35 shadow-md"
          >
            <img
              src="/images/finca/almazara-extraccion-en-frio.webp"
              alt="Planta de extracción centrífuga en frío de Olivícola Moluá"
              className="w-full h-[460px] sm:h-[560px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/85 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 right-8 text-white">
              <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-2 font-semibold">
                ALMAZARA SOSTENIBLE • EXTRACCIÓN EN FRÍO
              </span>
              <p className="font-serif text-xl sm:text-2xl text-[#F8F7F3] max-w-xl leading-snug">
                Decanter centrífugo de dos fases: extracción en frío a menos de 27 °C que resguarda intactos los polifenoles y aromas primarios.
              </p>
            </div>
          </motion.div>

          {/* Pillars List (Generous, readable, uncrowded) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-2xl bg-[#F8F7F3] dark:bg-[#1C2018] border border-[#9B907B]/20 dark:border-[#9B907B]/35 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-[#9B907B]/15 dark:bg-[#9B907B]/25 text-[#9B907B] dark:text-[#C5A059] flex items-center justify-center mb-4">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-3">
                Extracción en Frío Continua
              </h3>
              <p className="text-base text-[#595751] dark:text-[#CBC7BE] leading-relaxed">
                Molienda dentro de las 24 horas de la cosecha manual. El aceite es separado por centrifugación mecánica sin aditivos químicos ni choque térmico, garantizando acidez inferior al 0.3%.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-8 rounded-2xl bg-[#F8F7F3] dark:bg-[#1C2018] border border-[#9B907B]/20 dark:border-[#9B907B]/35 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-[#525B44]/15 dark:bg-[#525B44]/30 text-[#525B44] dark:text-[#84936F] flex items-center justify-center mb-4">
                <Sun className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-3">
                Energías Naturales Renovables
              </h3>
              <p className="text-base text-[#595751] dark:text-[#CBC7BE] leading-relaxed">
                Incorporamos energía solar limpia para abastecer el ciclo de producción en nuestra finca de Lunlunta, minimizando el impacto ambiental en el oasis mendocino.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-8 rounded-2xl bg-[#F8F7F3] dark:bg-[#1C2018] border border-[#9B907B]/20 dark:border-[#9B907B]/35 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/15 dark:bg-[#C5A059]/25 text-[#C5A059] flex items-center justify-center mb-4">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-3">
                Aprovechamiento de Residuos
              </h3>
              <p className="text-base text-[#595751] dark:text-[#CBC7BE] leading-relaxed">
                El orujo y los restos de poda se reincorporan a la tierra en forma de compost orgánico, cerrando el ciclo biológico sin generar desperdicios industriales.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Google Reviews Block (Grand Scale, High Legibility) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="p-10 sm:p-14 rounded-3xl bg-[#141712] dark:bg-[#181C15] text-[#F8F7F3] border border-[#9B907B]/30 dark:border-[#9B907B]/40 relative overflow-hidden shadow-2xl"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#9B907B]/25 pb-8 lg:pb-0 lg:pr-10">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[#C5A059] uppercase block mb-3 font-semibold">
                [ OPINIÓN DE NUESTROS VISITANTES ]
              </span>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-amber-400" />
                  ))}
                </div>
                <span className="text-3xl font-serif font-bold text-white">5.0 / 5.0</span>
              </div>
              <p className="text-sm font-mono text-[#9B907B] uppercase tracking-wider mb-6">
                Calificación perfecta en Google Maps & Turismo Mendoza
              </p>
              <a
                href={MOLUA_DATA.brand.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-mono text-[#C5A059] hover:underline font-semibold"
              >
                <span>Conocer la experiencia en primera persona</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-8">
              {MOLUA_DATA.reviews.map((rev, idx) => (
                <div key={idx} className="flex flex-col justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#9B907B]/40 transition-colors">
                  <div>
                    <div className="flex items-center text-amber-400 mb-3">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-base text-white/90 italic font-serif leading-relaxed mb-6">
                      «{rev.text}»
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs font-mono text-[#9B907B]">
                    <span className="font-bold text-white text-sm">{rev.author}</span>
                    <span className="text-white/60">{rev.origin}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
