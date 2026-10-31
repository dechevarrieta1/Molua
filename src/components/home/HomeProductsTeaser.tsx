import React from 'react';
import { ArrowRight, Droplets } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const HomeProductsTeaser: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Fotografía 004 limpia sin texto sobreimpreso */}
        <div className="mb-10 rounded-xl overflow-hidden shadow-sm border border-[#E8E4DC] bg-[#EFECE6]">
          <img
            src="/images/terroir/004.webp"
            alt="Molienda temprana y extracción en frío en Olivícola Moluá"
            className="w-full h-64 sm:h-96 object-cover"
            loading="lazy"
          />
        </div>

        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#525B44]/10 text-[#525B44] text-xs font-semibold uppercase tracking-wider">
            <Droplets className="w-3.5 h-3.5" />
            <span>Molienda Temprana • Partidas Limitadas</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1C1E1A] font-normal tracking-wide">
            Aceite de oliva virgen extra y saborizados
          </h2>

          <p className="text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
            El aceite de oliva virgen extra proviene de la molienda temprana de aceitunas recolectadas manualmente en su óptimo estado de madurez y procesadas inmediatamente mediante un sistema de extracción en frío. Su acidez menor al 0,3% es indicativa de su calidad.
          </p>

          <div className="pt-2">
            <button
              onClick={() => navigate('productos')}
              className="inline-flex items-center gap-2 px-8 py-3.5 text-xs tracking-wider uppercase font-semibold text-white bg-[#525B44] hover:bg-[#434b37] rounded-sm transition-all cursor-pointer shadow-xs group"
            >
              <span>Ver productos…</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
