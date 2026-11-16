import React from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';

const GOOGLE_MAPS_EXACT_URL =
  'https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu';

export const FooterContactBlock: React.FC = () => {
  return (
    <div className="pt-8 border-t border-[#3489C2]/20 space-y-4 flex flex-col items-center text-center">
      <a
        href={GOOGLE_MAPS_EXACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-sm text-[#4A4740] hover:text-[#1E201C] transition-colors group text-center"
        title="Ver ubicación exacta en Google Maps"
      >
        <MapPin className="w-5 h-5 text-[#3489C2] shrink-0 group-hover:scale-110 transition-transform" />
        <span className="group-hover:underline decoration-[#3489C2]/40">
          La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina
        </span>
      </a>

      <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-6 text-sm text-[#4A4740] pt-2 text-center">
        <a
          href="mailto:aceitemolua@gmail.com"
          className="inline-flex items-center justify-center gap-2 hover:text-[#1E201C] underline decoration-[#3489C2]/40"
        >
          <Mail className="w-4 h-4 text-[#3489C2] shrink-0" />
          <span>aceitemolua@gmail.com</span>
        </a>

        <a
          href="tel:+5492616811168"
          className="inline-flex items-center justify-center gap-2 hover:text-[#1E201C]"
        >
          <Phone className="w-4 h-4 text-[#3489C2] shrink-0" />
          <span>+54 (0261) 156811168</span>
        </a>

        <a
          href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 text-emerald-800 hover:text-emerald-950 font-semibold"
        >
          <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
          <span>+54 (0261) 156811168 (WhatsApp)</span>
        </a>
      </div>
    </div>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FAF5EB] text-[#1E201C] pb-12 sm:pb-16 text-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FooterContactBlock />
      </div>
    </footer>
  );
};
