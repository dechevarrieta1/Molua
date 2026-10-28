import { Cpu, Sun, RefreshCw, Star, ArrowRight } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Sustentabilidad: React.FC = () => {
  return (
    <section id="sustentabilidad" className="py-20 md:py-28 bg-[#EFECE6]/40 border-y border-[#9B907B]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase block mb-3">
              {MOLUA_DATA.sostenibilidad.badge}
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1E1A] leading-tight">
              {MOLUA_DATA.sostenibilidad.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#706E66] max-w-md font-light leading-relaxed">
            {MOLUA_DATA.sostenibilidad.desc}
          </p>
        </div>

        {/* Process Showcase: Photo 004 & Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20">
          {/* Centrifugal Plant Photo 004 */}
          <div className="lg:col-span-7 relative group overflow-hidden rounded-2xl border border-[#9B907B]/20 shadow-md">
            <img
              src="/images/process/004.webp"
              alt="Planta de extracción centrífuga en frío de Olivícola Moluá"
              className="w-full h-[400px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[11px] font-mono tracking-widest text-[#C5A059] uppercase block mb-1">
                [ FOTO 04 • ALMAZARA DE ALTA TECNOLOGÍA ]
              </span>
              <p className="font-serif text-lg text-[#F8F7F3]">
                Decanter centrífugo de dos fases: extracción en frío sin agregado térmico que protege los aromas primarios.
              </p>
            </div>
          </div>

          {/* Pillars List */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/20 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#9B907B]/15 text-[#9B907B] flex items-center justify-center mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#1C1E1A] mb-2">
                Extracción en Frío Continua
              </h3>
              <p className="text-xs sm:text-sm text-[#706E66] leading-relaxed">
                Molienda dentro de las 24 horas de la cosecha manual. El aceite es separado por centrifugación mecánica a menos de 27 °C, preservando intactos sus polifenoles y aroma a fruta fresca.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/20 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#525B44]/15 text-[#525B44] flex items-center justify-center mb-4">
                <Sun className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#1C1E1A] mb-2">
                Energías Naturales Renovables
              </h3>
              <p className="text-xs sm:text-sm text-[#706E66] leading-relaxed">
                Incorporamos energía solar limpia para abastecer el ciclo de producción en nuestra finca de Lunlunta, minimizando el impacto ambiental en el oasis mendocino.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#F8F7F3] border border-[#9B907B]/20 shadow-sm">
              <div className="w-10 h-10 rounded-lg bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center mb-4">
                <RefreshCw className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-serif font-bold text-[#1C1E1A] mb-2">
                Aprovechamiento Integral de Residuos
              </h3>
              <p className="text-xs sm:text-sm text-[#706E66] leading-relaxed">
                El orujo y los restos de poda se reincorporan a la tierra en forma de compost orgánico, cerrando el ciclo biológico sin generar desperdicios químicos.
              </p>
            </div>
          </div>
        </div>

        {/* Google Reviews Block (Explicitly requested in doc line 8) */}
        <div className="p-8 sm:p-12 rounded-2xl bg-[#161813] text-[#F8F7F3] border border-[#9B907B]/30 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-80 h-80 bg-gradient-to-br from-[#9B907B]/10 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#9B907B]/20 pb-6 lg:pb-0 lg:pr-8">
              <span className="text-[11px] font-mono tracking-widest text-[#C5A059] uppercase block mb-2">
                [ OPINIÓN DE NUESTROS VISITANTES ]
              </span>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400" />
                  ))}
                </div>
                <span className="text-2xl font-serif font-bold text-white">5.0 / 5.0</span>
              </div>
              <p className="text-xs font-mono text-[#9B907B] uppercase tracking-wider mb-4">
                Reseñas verificadas de Google Maps & Turismo Mendoza
              </p>
              <a
                href={MOLUA_DATA.brand.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-mono text-[#C5A059] hover:underline"
              >
                Conocer la experiencia en primera persona
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {MOLUA_DATA.reviews.map((rev, idx) => (
                <div key={idx} className="flex flex-col justify-between p-4 rounded-lg bg-white/5 border border-white/10">
                  <div>
                    <div className="flex items-center text-amber-400 mb-2">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-white/80 italic font-serif leading-relaxed mb-4">
                      "{rev.text}"
                    </p>
                  </div>
                  <div className="border-t border-white/10 pt-2 flex items-center justify-between text-[11px] font-mono text-[#9B907B]">
                    <span className="font-semibold text-white/90">{rev.author}</span>
                    <span>{rev.origin}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
