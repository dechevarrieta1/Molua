import React from 'react';
import { ArrowRight, Award, ShieldCheck, Heart } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const HomeQuienesSomos: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Columna Izquierda: Fotografía 006 limpia sin texto sobreimpreso */}
          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden border border-[#E8E4DC] shadow-sm bg-[#EFECE6] aspect-4/3 sm:aspect-16/11">
              <img
                src="/images/terroir/006.webp"
                alt="Finca y olivar centenario de Olivícola Moluá en Lunlunta, Maipú"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Columna Derecha: Historia familiar y filosofía */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B] block mb-2">
                QUIÉNES SOMOS • DESDE 2009
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1C1E1A] font-normal tracking-wide">
                Pasión familiar por el olivo en suelo mendocino
              </h2>
            </div>

            <div className="space-y-4 text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
              <p>
                Somos una empresa familiar ubicada en suelo mendocino, dedicada a la producción de aceite de oliva virgen extra desde el año 2009.
              </p>
              <p>
                Elaboramos partidas limitadas con materia prima de máxima calidad. Esto sumado al uso de última tecnología, a la formación continua y a la pasión con que lo hacemos, da como resultado aceites altamente premiados.
              </p>
            </div>

            {/* Píldoras de valor institucional */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-md bg-[#F4F1EA] border border-[#E8E4DC]/80">
                <Heart className="w-4 h-4 text-[#9B907B] shrink-0" />
                <span className="text-xs font-medium text-[#1C1E1A]">Empresa Familiar</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-md bg-[#F4F1EA] border border-[#E8E4DC]/80">
                <ShieldCheck className="w-4 h-4 text-[#525B44] shrink-0" />
                <span className="text-xs font-medium text-[#1C1E1A]">Partidas Limitadas</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-md bg-[#F4F1EA] border border-[#E8E4DC]/80">
                <Award className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="text-xs font-medium text-[#1C1E1A]">Aceites Premiados</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('nosotros')}
                className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-all cursor-pointer group shadow-2xs"
              >
                <span>VER MÁS SOBRE NOSOTROS…</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
