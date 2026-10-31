import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const HomeTurismoTeaser: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FDFCFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B] block mb-2">
            EXPERIENCIAS EN EL OLIVAR
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1C1E1A] font-normal tracking-wide">
            Turismo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10">
          <div className="md:col-span-5 space-y-4">
            <div className="w-12 h-0.5 bg-[#9B907B]" />
            <div className="flex items-center gap-2 text-[#525B44]">
              <Compass className="w-4 h-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">Turismo Rural en Lunlunta</span>
            </div>
            <p className="text-lg sm:text-xl font-medium text-[#1C1E1A] leading-snug">
              Una buena alternativa de turismo rural guiada por sus dueños
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate('turismo')}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-all cursor-pointer group shadow-2xs"
              >
                <span>VER MÁS SOBRE VISITAS…</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4 text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
            <p>
              En una de las mejores zonas olivícolas, en Lunlunta, Maipú, a tan sólo 25km de la ciudad. Los invitamos a conocer todo acerca del aceite de oliva, visitar la planta de extracción y finalmente degustar los aceites.
            </p>
            <p>
              Los esperamos con mucho gusto.
            </p>
            <p className="font-serif italic text-xl text-[#1C1E1A] pt-1">
              — Vanina y Pablo
            </p>
          </div>
        </div>

        {/* Fotografía 005 limpia sin texto sobreimpreso */}
        <div className="rounded-xl overflow-hidden shadow-sm border border-[#E8E4DC] bg-[#EFECE6]">
          <img
            src="/images/terroir/005.webp"
            alt="Turismo rural y visitas guiadas en Olivícola Moluá, Lunlunta, Maipú"
            className="w-full h-72 sm:h-96 object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
