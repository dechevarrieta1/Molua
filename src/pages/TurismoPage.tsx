import React, { useState } from 'react';
import { Clock, Users, Heart, MapPin, Mail, Phone, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { ContactForm } from '../components/ContactForm';

const TOURISM_GALLERY = [
  { image: '/images/tourism/014.webp', title: 'Cata guiada y reconocimiento del buen aceite' },
  { image: '/images/tourism/015.webp', title: 'Planta de extracción en frío y almazara' },
  { image: '/images/tourism/016.webp', title: 'Recorrido por el olivar de Lunlunta' },
  { image: '/images/tourism/017.webp', title: 'Copas de degustación técnica oficial' },
  { image: '/images/tourism/018.webp', title: 'Línea de embotellado en origen' },
  { image: '/images/tourism/019.webp', title: 'Experiencias familiares con niños en finca' },
];

export const TurismoPage: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <div className="bg-[#FAF9F5] text-[#2C2A26] min-h-screen py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado */}
        <div className="border-b border-[#E8E4DC] pb-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B] block mb-2">
            EXPERIENCIAS EN FINCA
          </span>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C1E1A] font-normal tracking-wide">
            TURISMO
          </h1>
        </div>

        {/* ============================================================== */}
        {/* GALERÍA DE FOTOS (Fotos 014, 015, 016, 017, 018, 019)         */}
        {/* ============================================================== */}
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden border border-[#E8E4DC] bg-[#EFECE6] aspect-16/9 sm:aspect-21/9 max-h-[500px]">
            <img
              src={TOURISM_GALLERY[activePhoto].image}
              alt={TOURISM_GALLERY[activePhoto].title}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-light drop-shadow-xs">
              {TOURISM_GALLERY[activePhoto].title}
            </div>

            <button
              onClick={() => setActivePhoto((prev) => (prev === 0 ? TOURISM_GALLERY.length - 1 : prev - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/70 hover:bg-white text-[#1C1E1A] flex items-center justify-center cursor-pointer shadow-xs transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActivePhoto((prev) => (prev + 1) % TOURISM_GALLERY.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/70 hover:bg-white text-[#1C1E1A] flex items-center justify-center cursor-pointer shadow-xs transition-colors"
              aria-label="Foto siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Miniaturas de la galería */}
          <div className="grid grid-cols-6 gap-2 sm:gap-3">
            {TOURISM_GALLERY.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhoto(idx)}
                className={`relative aspect-4/3 rounded overflow-hidden border transition-all cursor-pointer ${
                  activePhoto === idx ? 'ring-2 ring-[#525B44] border-transparent' : 'border-[#E8E4DC] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* TEXTO DESCRIPTIVO EXACTO                                      */}
        {/* ============================================================== */}
        <div className="max-w-4xl space-y-6 text-base sm:text-lg text-[#4A4740] font-light leading-relaxed">
          <p>
            En Moluá podrán introducirse en el mundo del cultivo del olivo, conocer el proceso de extracción hasta el embotellado y finalmente mediante una cata dirigida conocer las cualidades del aceite de oliva, sus variedades, sus usos, sus maridajes y reconocimiento del buen aceite.
          </p>
        </div>

        {/* ============================================================== */}
        {/* LAS 2 MODALIDADES DE VISITA EXACTAS                          */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Modalidad 1 */}
          <div className="bg-white p-6 sm:p-8 rounded-lg border border-[#E8E4DC] shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#525B44]/10 text-[#525B44] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-[#1C1E1A] font-normal">
              Visitas individuales o grupales
            </h3>
            <div className="space-y-2 text-sm text-[#5A5750] pt-2 border-t border-[#EFECE6]">
              <div>
                <span className="font-semibold text-[#1C1E1A]">Horarios: </span>
                <span className="font-light">contactar por teléfono, WhatsApp o mail</span>
              </div>
              <div className="flex items-center gap-2 text-[#525B44] font-medium">
                <Clock className="w-4 h-4 text-[#9B907B]" />
                <span>Duración: 40 minutos</span>
              </div>
            </div>
          </div>

          {/* Modalidad 2 */}
          <div className="bg-white p-6 sm:p-8 rounded-lg border border-[#E8E4DC] shadow-xs space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#9B907B]/15 text-[#9B907B] flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl text-[#1C1E1A] font-normal">
              Visitas familiares orientadas para niños
            </h3>
            <div className="space-y-2 text-sm text-[#5A5750] pt-2 border-t border-[#EFECE6]">
              <div>
                <span className="font-semibold text-[#1C1E1A]">Horarios: </span>
                <span className="font-light">contactar por teléfono, WhatsApp o mail</span>
              </div>
              <div className="flex items-center gap-2 text-[#525B44] font-medium">
                <Clock className="w-4 h-4 text-[#9B907B]" />
                <span>Duración: 30 minutos</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOS ESPERAMOS EN (Mapa + Reseñas + Formulario)                */}
        {/* ============================================================== */}
        <div className="pt-12 border-t border-[#E8E4DC] space-y-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#9B907B] font-semibold block mb-2">
              LUNLUNTA, MAIPÚ
            </span>
            <h3 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] font-normal">
              Los esperamos en
            </h3>
          </div>

          {/* Mapa con reseñas */}
          <div className="rounded-lg overflow-hidden border border-[#E8E4DC] shadow-xs bg-white">
            <iframe
              title="Ubicación y reseñas de Olivícola Moluá en Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13386.13837920155!2d-68.835!3d-33.023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e0a8110b42f63%3A0x67db238b68aa4a85!2sLunlunta%2C%20Mendoza!5e0!3m2!1ses!2sar!4v1714000000000!5m2!1ses!2sar"
              width="100%"
              height="340"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Grid: Datos a la izquierda, Formulario a la derecha */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
            <div className="lg:col-span-5 space-y-4">
              <h4 className="font-display text-xl text-[#1C1E1A] font-normal">
                Canales de Reserva
              </h4>
              <p className="text-sm text-[#5A5750] font-light leading-relaxed">
                Recomendamos reservar con anticipación para coordinar el horario de visita guiada con los productores.
              </p>

              <div className="space-y-3 pt-3 text-sm text-[#4A4740]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#9B907B] shrink-0 mt-0.5" />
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
                    href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Quisiera%20reservar%20una%20visita%20guiada."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-800 font-medium"
                  >
                    +54 (0261) 156811168 (WhatsApp)
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                defaultSubject="Reserva de Visita y Cata Guiada"
                title="Formulario de contacto para visitas"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
