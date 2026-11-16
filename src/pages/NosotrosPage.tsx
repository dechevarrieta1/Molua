import React from 'react';
import { FooterContactBlock } from '../components/Footer';
export const NosotrosPage: React.FC = () => {
  return (
    <div className="bg-[#FEF6E9] text-[#1E201C] min-h-[85vh] py-12 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado: Nosotros */}
        <div className="border-b border-[#3489C2]/20 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-10 sm:h-12 bg-[#3489C2] block" />
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E201C] font-semibold tracking-wider uppercase">
              NOSOTROS
            </h1>
          </div>
        </div>

        {/* Bloque principal con texto y una sola foto */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Textos exactos de Nosotros */}
          <div className="lg:col-span-6 space-y-4 text-sm sm:text-base text-[#3A3832] font-light leading-relaxed">
            <p className="text-justify font-normal text-[#1E201C]">
              Somos una empresa familiar ubicada en suelo mendocino, dedicada a la extracción de aceite de oliva virgen extra desde el año 2009.
            </p>
            <p className="text-justify">
              Elaboramos partidas limitadas con materia prima de máxima calidad. Esto sumado al uso de última tecnología, a la formación continua y a la pasión con que lo hacemos, da como resultado aceites altamente premiados.
            </p>
            <p className="text-justify">
              Cuidamos nuestro entorno, incorporando energías naturales renovables, disminuyendo los residuos y generando un proceso sustentable.
            </p>
            <div className="pt-2">
              <p className="font-serif italic text-xl text-[#1E201C]">
                — Vanina y Pablo
              </p>
            </div>
          </div>

          {/* Fotografía de la familia Moluá en almazara */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-xl rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-md bg-[#FAF5EB]">
              <img
                src="/images/finca/nosotros-familia-molua.webp"
                alt="Vanina, Pablo y familia en la almazara de Olivícola Moluá en Lunlunta, Maipú"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>
        </div>

        {/* Bloque de contacto al pie */}
        <FooterContactBlock />
      </div>
    </div>
  );
};
