import React from 'react';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

export const ContactoPage: React.FC = () => {
  return (
    <div className="bg-[#FAF9F5] text-[#2C2A26] min-h-screen py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado */}
        <div className="border-b border-[#E8E4DC] pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B] block mb-2">
            CANALES DE ATENCIÓN
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C1E1A] font-normal tracking-wide">
            Contacto
          </h1>
        </div>

        {/* Mapa con reseñas */}
        <div className="rounded-lg overflow-hidden border border-[#E8E4DC] shadow-xs bg-white">
          <iframe
              title="Ubicación Olivícola Moluá en Lunlunta"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4733.341280713751!2d-68.81399078750924!3d-33.04973057699439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e747f8b5995a3%3A0xc5a56ca1c08acb0b!2zTW9sdcOh!5e1!3m2!1ses-419!2sar!4v1793715235592!5m2!1ses-419!2sar"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '440px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="w-full h-full filter saturate-[0.85] contrast-[1.05] dark:opacity-90 transition-opacity"
            />
        </div>

        {/* Datos de contacto y Formulario */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="font-display text-2xl text-[#1C1E1A] font-normal mb-3">
                Olivícola Moluá
              </h3>
              <p className="text-sm text-[#5A5750] font-light leading-relaxed">
                Estamos a tu disposición para consultas comerciales, venta de partidas limitadas de aceite de oliva virgen extra y reservas de visitas a nuestra almazara en Lunlunta.
              </p>
            </div>

            <div className="space-y-4 pt-2 text-sm text-[#4A4740]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#9B907B] shrink-0 mt-0.5" />
                <span>La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#9B907B] shrink-0" />
                <a href="mailto:aceitemolua@gmail.com" className="hover:text-[#1C1E1A] underline decoration-[#9B907B]/40">
                  aceitemolua@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#9B907B] shrink-0" />
                <a href="tel:+5492616811168" className="hover:text-[#1C1E1A]">
                  +54 (0261) 156811168
                </a>
              </div>

              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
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

            <div className="p-4 rounded-md bg-[#F4F1EA] border border-[#E8E4DC] text-xs text-[#6E6B63] space-y-1">
              <p className="font-semibold text-[#1C1E1A]">Ubicación privilegiada</p>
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
      </div>
    </div>
  );
};
