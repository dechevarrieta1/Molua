import React from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
export const NosotrosPage: React.FC = () => {

  return (
    <div className="bg-[#FAF9F5] text-[#2C2A26] min-h-[80vh] py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado exacto de la página original */}
        <div className="border-b border-[#E8E4DC] pb-6 space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1C1E1A] font-normal tracking-wide">
            Nosotros
          </h1>
          <h5 className="font-display text-xl sm:text-2xl text-[#525B44] font-normal">
            Olivícola Moluá
          </h5>
        </div>

        {/* Bloque principal con texto e imagen */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          {/* Textos exactos del cliente con tipografía Open Sans 300 */}
          <div className="md:col-span-7 space-y-6 text-base sm:text-lg text-[#777777] font-light leading-[1.8]">
            <p className="text-justify">
              Somos una empresa familiar ubicada en suelo mendocino, dedicada a la extracción de aceite de oliva virgen extra desde el año 2009.
            </p>
            <p className="text-justify">
              Elaboramos partidas limitadas con materia prima de máxima calidad. Esto sumado al uso de última tecnología, a la formación continua y a la pasión con que lo hacemos, da como resultado aceites altamente premiados.
            </p>
            <p className="text-justify">
              Cuidamos nuestro entorno, incorporando energías naturales renovables, disminuyendo los residuos y generando un proceso sustentable.
            </p>
            <p className="font-serif italic text-xl text-[#1C1E1A] pt-2">
              — Vanina y Pablo
            </p>
          </div>

          {/* Fotografía representativa del lugar familiar */}
          <div className="md:col-span-5">
            <div className="relative rounded-lg overflow-hidden border border-[#E8E4DC] shadow-xs bg-[#EFECE6] aspect-3/4 max-w-sm mx-auto">
              <img
                src="/images/finca/finca-patio-olivo.webp"
                alt="Finca Olivícola Moluá en Lunlunta"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 text-white">
                <span className="text-xs uppercase tracking-wider font-medium">
                  Finca Lunlunta • Familia Moluá
                </span>
              </div>
            </div>
          </div>
        </div>


        {/* Bloque de contacto al pie */}
        <div className="pt-8 border-t border-[#E8E4DC] space-y-4">
          <div className="flex items-start gap-3 text-sm text-[#4A4740]">
            <MapPin className="w-5 h-5 text-[#9B907B] shrink-0 mt-0.5" />
            <span>La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A4740] pt-2">
            <a
              href="mailto:aceitemolua@gmail.com"
              className="inline-flex items-center gap-2 hover:text-[#1C1E1A] underline decoration-[#9B907B]/40"
            >
              <Mail className="w-4 h-4 text-[#9B907B]" />
              <span>aceitemolua@gmail.com</span>
            </a>

            <a
              href="tel:+5492616811168"
              className="inline-flex items-center gap-2 hover:text-[#1C1E1A]"
            >
              <Phone className="w-4 h-4 text-[#9B907B]" />
              <span>+54 (0261) 156811168</span>
            </a>

            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-800 hover:text-emerald-900 font-medium"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>+54 (0261) 156811168 (WhatsApp)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
