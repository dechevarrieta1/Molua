import React from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

export const ContactoPage: React.FC = () => {
  return (
    <div className="bg-[#FEF6E9] text-[#1E201C] min-h-screen py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado con estilo de referencia */}
        <div className="border-b border-[#3489C2]/20 pb-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-10 sm:h-12 bg-[#3489C2] block" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5F6450] font-mono block mb-1">
                CANALES DE ATENCIÓN DIRECTA • VISITAS, VENTAS & PEDIDOS
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E201C] font-semibold tracking-wider uppercase">
                CONTACTO
              </h1>
            </div>
          </div>
          <span className="text-xs uppercase tracking-widest text-[#3489C2] font-mono font-medium">
            Lunlunta, Maipú, Mendoza
          </span>
        </div>

        {/* Mapa con reseñas */}
        <div className="rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-md bg-white">
          <iframe
              title="Ubicación Olivícola Moluá en Lunlunta"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4733.341280713751!2d-68.81399078750924!3d-33.04973057699439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e747f8b5995a3%3A0xc5a56ca1c08acb0b!2zTW9sdcOh!5e1!3m2!1ses-419!2sar!4v1793715235592!5m2!1ses-419!2sar"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '440px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full filter saturate-[0.85] contrast-[1.05] transition-opacity"
            />
        </div>

        {/* Datos de contacto y Formulario */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-2xl text-[#1E201C] font-normal mb-3">
                Olivícola Moluá
              </h3>
              <p className="text-sm text-[#4A4740] font-light leading-relaxed">
                Estamos a tu disposición para consultas comerciales, venta de partidas limitadas de aceite de oliva virgen extra y reservas de visitas a nuestra almazara en Lunlunta.
              </p>
            </div>

            <div className="space-y-4 pt-2 text-sm text-[#4A4740]">
              <a
                href="https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-3 hover:text-[#1E201C] transition-colors group"
                title="Ver ubicación exacta en Google Maps"
              >
                <MapPin className="w-5 h-5 text-[#3489C2] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="group-hover:underline decoration-[#3489C2]/40">
                  La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina
                </span>
              </a>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#3489C2] shrink-0" />
                <a href="mailto:aceitemolua@gmail.com" className="hover:text-[#1E201C] underline decoration-[#3489C2]/40">
                  aceitemolua@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#3489C2] shrink-0" />
                <a href="tel:+5492616811168" className="hover:text-[#1E201C]">
                  +54 (0261) 156811168
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                <a
                  href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Quisiera%20hacer%20una%20consulta."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-800 hover:text-emerald-950 font-medium"
                >
                  +54 (0261) 156811168 (WhatsApp)
                </a>
              </div>
            </div>

            <div className="p-4 rounded-md bg-[#FAF5EB] border border-[#E8DEC8] text-xs text-[#6B685F] space-y-1">
              <p className="font-semibold text-[#1E201C]">Ubicación privilegiada</p>
              <p>A sólo 25 km de la Ciudad de Mendoza, en la prestigiosa zona de Lunlunta, Maipú.</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              defaultSubject="Consulta general desde la web"
              title="Formulario de contacto"
            />
          </div>
        </div>

        {/* Bloque de contacto al pie unificado */}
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
