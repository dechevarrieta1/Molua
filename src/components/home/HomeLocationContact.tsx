import React from 'react';
import { MapPin, Mail, Phone, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { useNavigation } from '../../context/NavigationContext';

const INSTAGRAM_PHOTOS = [
  { image: '/images/tourism/014.webp', title: 'Cata guiada en finca' },
  { image: '/images/tourism/015.webp', title: 'Almazara en frío' },
  { image: '/images/tourism/016.webp', title: 'El olivar al atardecer' },
  { image: '/images/tourism/017.webp', title: 'Degustación y copas de cata' },
  { image: '/images/tourism/018.webp', title: 'Embotellado en origen' },
  { image: '/images/tourism/019.webp', title: 'Visitas en Lunlunta' },
];

export const HomeLocationContact: React.FC = () => {
  const { navigate } = useNavigation();

  return (
    <section className="py-16 sm:py-24 bg-[#F8F7F3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B] block mb-2">
            UBICACIÓN PRIVILEGIADA EN MAIPÚ
          </span>
          <h3 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] font-normal tracking-wide mb-6">
            Encuéntranos en
          </h3>

          {/* Mapa interactivo */}
          <div className="rounded-xl overflow-hidden border border-[#E8E4DC] shadow-sm bg-white">
            <iframe
              title="Ubicación Olivícola Moluá en Lunlunta, Maipú, Mendoza"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13386.13837920155!2d-68.835!3d-33.023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e0a8110b42f63%3A0x67db238b68aa4a85!2sLunlunta%2C%20Mendoza!5e0!3m2!1ses!2sar!4v1714000000000!5m2!1ses!2sar"
              width="100%"
              height="380"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Tira de fotos de Instagram */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1C1E1A]">
              Momentos en Finca Moluá
            </h4>
            <a
              href="https://www.instagram.com/aceitemolua"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#525B44] hover:text-[#1C1E1A] font-semibold transition-colors"
            >
              <span>@aceitemolua en Instagram</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSTAGRAM_PHOTOS.map((item, idx) => (
              <a
                key={idx}
                href="https://www.instagram.com/aceitemolua"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-lg overflow-hidden bg-[#EAE6DF] border border-[#E8E4DC]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Canales de contacto directos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E8E4DC]">
          <div className="flex items-start gap-3 text-sm text-[#4A4740]">
            <MapPin className="w-5 h-5 text-[#9B907B] shrink-0 mt-0.5" />
            <span>La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina</span>
          </div>

          <div className="space-y-2 text-sm text-[#4A4740]">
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
                href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1C1E1A] font-medium text-emerald-800"
              >
                +54 (0261) 156811168 (WhatsApp)
              </a>
            </div>
          </div>

          <div className="flex md:justify-end items-center">
            <button
              onClick={() => navigate('contacto')}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-[#525B44] hover:bg-[#434b37] rounded-sm transition-all cursor-pointer shadow-xs"
            >
              <span>Contacto…</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
