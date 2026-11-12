import React from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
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
        <div className="pt-8 border-t border-[#3489C2]/20 space-y-4">
          <a
            href="https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-3 text-sm text-[#4A4740] hover:text-[#1E201C] transition-colors group"
            title="Ver ubicación exacta en Google Maps"
          >
            <MapPin className="w-5 h-5 text-[#3489C2] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
            <span className="group-hover:underline decoration-[#3489C2]/40">
              La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A4740] pt-2">
            <a
              href="mailto:aceitemolua@gmail.com"
              className="inline-flex items-center gap-2 hover:text-[#1E201C] underline decoration-[#3489C2]/40"
            >
              <Mail className="w-4 h-4 text-[#3489C2]" />
              <span>aceitemolua@gmail.com</span>
            </a>

            <a
              href="tel:+5492616811168"
              className="inline-flex items-center gap-2 hover:text-[#1E201C]"
            >
              <Phone className="w-4 h-4 text-[#3489C2]" />
              <span>+54 (0261) 156811168</span>
            </a>

            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-800 hover:text-emerald-950 font-semibold"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>+54 (0261) 156811168 (WhatsApp)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
