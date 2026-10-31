import React from 'react';
import { ArrowRight, Cpu, Sun, RefreshCw } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const HomeSustentabilidad: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FDFCFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Fotografía limpia del proceso de extracción en almazara */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-xl overflow-hidden border border-[#E8E4DC] shadow-sm bg-[#EFECE6] aspect-4/3 sm:aspect-16/11">
              <img
                src="/images/tourism/015.webp"
                alt="Planta de extracción centrífuga en frío de Olivícola Moluá"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Textos institucionales de Sustentabilidad */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B] block mb-2">
                ALMAZARA SUSTENTABLE • EXTRACCIÓN EN FRÍO
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1C1E1A] font-normal tracking-wide">
                INNOVACIÓN Y SUSTENTABILIDAD
              </h2>
            </div>

            <p className="text-lg sm:text-xl text-[#4A4740] font-light leading-relaxed">
              Podrán vivenciar la experiencia de la extracción del aceite de oliva mediante un proceso moderno y sustentable.
            </p>

            <p className="text-base text-[#5A5750] font-light leading-relaxed">
              Cuidamos nuestro entorno incorporando energías naturales renovables, disminuyendo los residuos mediante compostaje orgánico y garantizando una extracción continua en frío a menos de 27 °C que preserva intactos todos los polifenoles.
            </p>

            {/* 3 Pilares técnicos */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC]">
                <Cpu className="w-5 h-5 text-[#525B44] mb-2" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C1E1A] mb-1">
                  Extracción en frío
                </h4>
                <p className="text-xs text-[#706E66] font-light leading-snug">
                  Molienda mecánica continua sin aditivos químicos. Acidez &lt; 0.3%.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC]">
                <Sun className="w-5 h-5 text-[#C5A059] mb-2" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C1E1A] mb-1">
                  Energía solar
                </h4>
                <p className="text-xs text-[#706E66] font-light leading-snug">
                  Abastecimiento sustentable con fuentes naturales renovables.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC]">
                <RefreshCw className="w-5 h-5 text-[#9B907B] mb-2" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#1C1E1A] mb-1">
                  Economía circular
                </h4>
                <p className="text-xs text-[#706E66] font-light leading-snug">
                  Reutilización de residuos orgánicos para nutrición del olivar.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('nosotros')}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-all cursor-pointer group shadow-2xs"
              >
                <span>VER MÁS…</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
