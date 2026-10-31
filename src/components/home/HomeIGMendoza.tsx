import React from 'react';
import { Award, CheckCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

export const HomeIGMendoza: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FDFCFA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-gradient-to-br from-[#F5F2EB] to-[#FAF8F3] border border-[#9B907B]/30 p-8 sm:p-12 lg:p-14 shadow-sm relative overflow-hidden">
          {/* Sello de agua sutil decorativo de fondo */}
          <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 w-80 h-80 rounded-full bg-[#9B907B]/5 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Columna Izquierda: Información de la Indicación Geográfica */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#525B44]/10 text-[#525B44] text-[11px] font-semibold uppercase tracking-wider border border-[#525B44]/20">
                  <Award className="w-3.5 h-3.5 text-[#525B44]" />
                  <span>Sello de Calidad y Origen Protegido</span>
                </span>
                <span className="text-xs text-[#8A867E] font-mono tracking-wider uppercase">
                  [ TERROIR MENDOCINO ]
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1C1E1A] font-normal tracking-wide">
                  Indicación Geográfica Mendoza
                </h2>
                <p className="text-sm sm:text-base text-[#525B44] font-medium mt-1">
                  El primer sello de Indicación Geográfica de América para Aceite de Oliva Virgen Extra
                </p>
              </div>

              <p className="text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
                La <strong className="font-semibold text-[#1C1E1A]">Indicación Geográfica (IG) Mendoza</strong> es un reconocimiento oficial del Estado Nacional que certifica que el aceite proviene exclusivamente del terruño mendocino y cumple con los estándares químicos, organolépticos y nutricionales más rigurosos del continente.
              </p>

              {/* 3 Garantías de la certificación */}
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#525B44] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#4A4740]">
                    <strong className="font-medium text-[#1C1E1A]">Altos niveles de polifenoles y antioxidantes:</strong> garantizados por la amplitud térmica, la radiación solar y el agua de deshielo andino de Lunlunta.
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#525B44] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#4A4740]">
                    <strong className="font-medium text-[#1C1E1A]">Acidez rigurosamente controlada:</strong> menor al 0.6% exigido por la IG (Moluá alcanza menos del 0.3% gracias a su molienda inmediata).
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#525B44] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#4A4740]">
                    <strong className="font-medium text-[#1C1E1A]">Blend insignia Moluá Corte Único:</strong> portador oficial del sello distintivo IG Mendoza en cada botella.
                  </p>
                </div>
              </div>

              <div className="pt-3">
                <button
                  onClick={() => navigate('productos')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-xs tracking-wider uppercase font-semibold text-white bg-[#525B44] hover:bg-[#434b37] rounded-sm transition-all cursor-pointer shadow-xs group"
                >
                  <span>Ver Moluá Corte Único en Catálogo</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Columna Derecha: Tarjeta de Producto Destacado con Sello IG */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative bg-white rounded-xl border border-[#9B907B]/30 p-6 sm:p-7 shadow-md max-w-sm w-full space-y-4">
                {/* Badge flotante del Sello */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/15 text-[#8F6F2C] border border-[#C5A059]/30 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Certificación Oficial IG Mendoza</span>
                </div>

                <div className="aspect-3/4 rounded-lg overflow-hidden bg-[#FAF9F5] border border-[#EFECE6] flex items-center justify-center p-4">
                  <img
                    src="/images/products/corte-unico.webp"
                    alt="Moluá Corte Único con Sello IG Mendoza"
                    className="max-h-72 w-auto object-contain transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="text-center space-y-1">
                  <h3 className="font-display text-xl text-[#1C1E1A] font-normal">
                    Moluá Corte Único
                  </h3>
                  <p className="text-xs text-[#706E66] font-light">
                    Blend Nevadillo, Frantoio y Arauco • Botella 500 ml
                  </p>
                </div>

                <div className="pt-2 border-t border-[#F0ECE4] flex items-center justify-between text-xs text-[#525B44] font-medium">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Origen Mendoza</span>
                  </span>
                  <span>Acidez &lt; 0.3%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
