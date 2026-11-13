import React, { useState } from 'react';
import { Users, Heart, MapPin, Mail, Phone, MessageCircle, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

const TOURISM_GALLERY = [
  { image: '/images/finca/cata-cucharas-degustacion.webp', title: 'Cata guiada y reconocimiento del buen aceite' },
  { image: '/images/finca/almazara-extraccion-en-frio.webp', title: 'Planta de extracción en frío y moderna almazara' },
  { image: '/images/finca/finca-patio-olivo.webp', title: 'Paseo por la finca y olivo centenario en Lunlunta' },
  { image: '/images/finca/espacio-chimenea-degustacion.webp', title: 'Sala de visitas y calidez en degustación' },
  { image: '/images/finca/fuente-azulejos-cosecha.webp', title: 'Fuente y mural tradicional de la cosecha' },
  { image: '/images/finca/almazara-recepcion-molienda.webp', title: 'Recepción de aceitunas y tolva de molienda' },
];

export const TurismoPage: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <div className="bg-[#FEF6E9] text-[#1E201C] min-h-screen py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado con estilo de referencia */}
        <div className="border-b border-[#3489C2]/20 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-10 sm:h-12 bg-[#3489C2] block" />
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E201C] font-semibold tracking-wider uppercase">
              TURISMO
            </h1>
          </div>
        </div>

        {/* ============================================================== */}
        {/* GALERÍA DE FOTOS (Fotos 014, 015, 016, 017, 018, 019)         */}
        {/* ============================================================== */}
        <div className="max-w-5xl mx-auto space-y-4 w-full">
          <div className="w-full mx-auto relative rounded-xl overflow-hidden border border-[#E8DEC8] bg-[#FAF5EB] aspect-4/3 sm:aspect-16/10 lg:aspect-[16/9.5] max-h-[620px] shadow-sm">
            <img
              src={TOURISM_GALLERY[activePhoto].image}
              alt={TOURISM_GALLERY[activePhoto].title}
              className="w-full h-full object-cover object-center transition-opacity duration-300"
            />

            <button
              onClick={() => setActivePhoto((prev) => (prev === 0 ? TOURISM_GALLERY.length - 1 : prev - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-[#3489C2] text-[#1E201C] hover:text-white flex items-center justify-center cursor-pointer shadow-sm transition-colors"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setActivePhoto((prev) => (prev + 1) % TOURISM_GALLERY.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 hover:bg-[#3489C2] text-[#1E201C] hover:text-white flex items-center justify-center cursor-pointer shadow-sm transition-colors"
              aria-label="Foto siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="text-center text-xs text-[#6B685F] font-light tracking-wide px-1 font-mono">
            [ {activePhoto + 1} / {TOURISM_GALLERY.length} ] {TOURISM_GALLERY[activePhoto].title}
          </div>

          {/* Miniaturas de la galería */}
          <div className="grid grid-cols-6 gap-2 sm:gap-3 w-full mx-auto">
            {TOURISM_GALLERY.map((item, idx) => (
              <button
                key={idx}
                onClick={() => setActivePhoto(idx)}
                className={`relative aspect-4/3 rounded-lg overflow-hidden border transition-all cursor-pointer ${
                  activePhoto === idx ? 'ring-2 ring-[#3489C2] border-transparent scale-[1.02]' : 'border-[#E8DEC8] opacity-70 hover:opacity-100'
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
        <div className="max-w-4xl space-y-6 text-base sm:text-lg text-[#3A3832] font-light leading-relaxed">
          <p>
            En Moluá podrán introducirse en el mundo del cultivo del olivo, conocer el proceso de extracción hasta el embotellado y finalmente mediante una cata dirigida conocer las cualidades del aceite de oliva, sus variedades, sus usos, sus maridajes y reconocimiento del buen aceite.
          </p>
        </div>

        {/* ============================================================== */}
        {/* LAS 2 MODALIDADES DE VISITA EXACTAS                          */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Modalidad 1 */}
          <div className="bg-[#FAF5EB] p-6 sm:p-8 rounded-lg border border-[#E8DEC8] shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#3489C2]/15 text-[#3489C2] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal">
                Visitas individuales o grupales
              </h3>
            </div>
            <div className="text-sm text-[#4A4740] pt-4 border-t border-[#E8DEC8] space-y-2">
              <div>
                <span className="font-semibold text-[#1E201C]">Horarios: </span>
                <span className="font-light">contactar por teléfono, WhatsApp o mail</span>
              </div>
              <div className="flex items-center gap-2 text-[#3489C2] font-medium">
                <Clock className="w-4 h-4 text-[#3489C2]" />
                <span>Duración: 40 minutos</span>
              </div>
            </div>
          </div>

          {/* Modalidad 2 */}
          <div className="bg-[#FAF5EB] p-6 sm:p-8 rounded-lg border border-[#E8DEC8] shadow-sm flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-[#3489C2]/15 text-[#3489C2] flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal">
                Visitas familiares orientadas para niños
              </h3>
            </div>
            <div className="text-sm text-[#4A4740] pt-4 border-t border-[#E8DEC8] space-y-2">
              <div>
                <span className="font-semibold text-[#1E201C]">Horarios: </span>
                <span className="font-light">contactar por teléfono, WhatsApp o mail</span>
              </div>
              <div className="flex items-center gap-2 text-[#3489C2] font-medium">
                <Clock className="w-4 h-4 text-[#3489C2]" />
                <span>Duración: 30 minutos</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOS ESPERAMOS EN (Mapa + Reseñas + Formulario)                */}
        {/* ============================================================== */}
        <div className="pt-12 border-t border-[#3489C2]/20 space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="w-1.5 h-6 bg-[#3489C2] block" />
              <span className="text-xs uppercase tracking-widest text-[#3489C2] font-semibold font-mono">
                LUNLUNTA, MAIPÚ
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#1E201C] font-normal">
              Los esperamos en nuestra almazara
            </h3>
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

          {/* Bloque de contacto al pie (Igual que en Nosotros) */}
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
    </div>
  );
};
