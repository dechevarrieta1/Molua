import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, Mail, Phone, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { useNavigation } from '../context/NavigationContext';

const HERO_SLIDES = [
  {
    image: '/images/terroir/001.webp',
    alt: 'Olivar centenario de Lunlunta con vista a la Cordillera de los Andes',
  },
  {
    image: '/images/terroir/002.webp',
    alt: 'Olivos centenarios cultivados con respeto al ecosistema natural',
  },
  {
    image: '/images/terroir/003.webp',
    alt: 'Cosecha manual de aceitunas en su óptimo punto de envero',
  }
];

const GOOGLE_REVIEWS = [
  {
    author: 'Mariana Gomez',
    rating: 5,
    text: 'Hermosa experiencia. La visita guiada por sus propios dueños es cálida, instructiva y apasionante. El aceite Arauco y el Corte Único son sublimes.',
    date: 'Hace 2 meses'
  },
  {
    author: 'Carlos Benítez',
    rating: 5,
    text: 'La calidez de Pablo y Vanina no tiene comparación. Explicaron todo el proceso en la almazara y la cata fue fantástica. 100% recomendable.',
    date: 'Hace 3 meses'
  },
  {
    author: 'Sofía Rossi',
    rating: 5,
    text: 'Un rincón mágico en Lunlunta. Calidad de nivel internacional con el encanto de una empresa familiar mendocina.',
    date: 'Hace 1 mes'
  },
  {
    author: 'Santiago Reinoso',
    rating: 5,
    text: 'Visita obligada en Maipú. Cero comercial, muy familiar, personalizado y el blend Corte Único con sello IG Mendoza es insuperable.',
    date: 'Hace 3 semanas'
  }
];

const INSTAGRAM_PHOTOS = [
  { image: '/images/tourism/014.webp', title: 'Cata guiada en finca' },
  { image: '/images/tourism/015.webp', title: 'Nuestra almazara en frío' },
  { image: '/images/tourism/016.webp', title: 'El olivar al atardecer' },
  { image: '/images/tourism/017.webp', title: 'Degustación y copas de cata' },
  { image: '/images/tourism/018.webp', title: 'Embotellado en origen' },
  { image: '/images/tourism/019.webp', title: 'Visitas familiares en Lunlunta' },
];

export const HomePage: React.FC = () => {
  const { navigate } = useNavigation();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-avance suave del carrusel cada 6 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <div className="bg-[#FAF9F5] text-[#2C2A26]">
      {/* ============================================================== */}
      {/* SECCIÓN 1: BIENVENIDOS & CARRUSEL (Fotos limpias sin texto)    */}
      {/* ============================================================== */}
      <section className="pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-[#E8E4DC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4 mb-8 sm:mb-10">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C1E1A] font-normal tracking-wide">
              Bienvenidos a olivícola Moluá
            </h1>
            <p className="text-[#6E6B63] text-base sm:text-lg md:text-right font-light max-w-md">
              Somos una empresa familiar comprometida con la calidad
            </p>
          </div>

          {/* Carrusel limpio sin texto sobreimpreso */}
          <div className="relative rounded-lg overflow-hidden shadow-xs bg-[#EFECE6] aspect-16/9 sm:aspect-21/9 max-h-[560px]">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}

            {/* Controles del carrusel */}
            <button
              onClick={prevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#1C1E1A] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Foto anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#1C1E1A] flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              aria-label="Foto siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Indicadores */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1.5 transition-all rounded-full cursor-pointer ${
                    idx === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
                  }`}
                  aria-label={`Ir a foto ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 2: QUIÉNES SOMOS (Al principio, con foto general)      */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FDFCFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Foto general del olivar centenario de Lunlunta (sin personas) */}
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-[#E8E4DC] shadow-xs bg-[#EFECE6] aspect-4/3 sm:aspect-16/11">
                <img
                  src="/images/terroir/002.webp"
                  alt="Olivar centenario y terruño de Lunlunta en Olivícola Moluá"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Contenido institucional exacto */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] uppercase tracking-wider font-normal">
                QUIÉNES SOMOS
              </h2>

              <p className="text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
                Somos una empresa familiar ubicada en suelo mendocino, dedicada a la producción de aceite de oliva virgen extra desde el año 2009.
              </p>

              <p className="text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
                Elaboramos partidas limitadas con materia prima de máxima calidad. Esto sumado al uso de última tecnología, a la formación continua y a la pasión con que lo hacemos, da como resultado aceites altamente premiados.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigate('nosotros')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wider uppercase font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-colors cursor-pointer group"
                >
                  <span>VER MÁS…</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 3: INNOVACIÓN Y SUSTENTABILIDAD (Foto 015)             */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Foto del proceso de extracción en almazara */}
            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden border border-[#E8E4DC] shadow-xs bg-[#EFECE6] aspect-4/3 sm:aspect-16/11">
                <img
                  src="/images/tourism/015.webp"
                  alt="Extracción de aceite de oliva mediante un proceso moderno y sustentable en Olivícola Moluá"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Contenido exacto del cliente */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] uppercase tracking-wider font-normal">
                INNOVACIÓN Y SUSTENTABILIDAD
              </h2>

              <p className="text-lg sm:text-xl text-[#5A5750] font-light leading-relaxed">
                Podrán vivenciar la experiencia de la extracción del aceite de oliva mediante un proceso moderno y sustentable.
              </p>

              <p className="text-base text-[#6E6B63] font-light leading-relaxed">
                Cuidamos nuestro entorno incorporando energías naturales renovables, disminuyendo los residuos y generando un ciclo productivo sustentable en el corazón de Lunlunta.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigate('nosotros')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wider uppercase font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-colors cursor-pointer group"
                >
                  <span>VER MÁS…</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 4: RESEÑAS DE GOOGLE / MAPS ("Que se vea bastante")    */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FDFCFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#E8E4DC] pb-5">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#9B907B] font-semibold block mb-1">
                OPINIONES EN GOOGLE MAPS
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] font-normal tracking-wide">
                Lo que dicen nuestros visitantes
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#1C1E1A]">5.0 en Google</span>
              <span className="text-xs text-[#706E66]">• Opiniones verificadas</span>
            </div>
          </div>

          {/* Testimonios limpios con la estética sobria original */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {GOOGLE_REVIEWS.map((rev, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex flex-col justify-between space-y-4 shadow-2xs"
              >
                <div className="space-y-2">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#4A4740] font-light italic leading-relaxed">
                    «{rev.text}»
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E4DC]/60 flex items-center justify-between text-xs text-[#706E66]">
                  <span className="font-semibold text-[#1C1E1A]">{rev.author}</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Olivicola+Molua+Lunlunta+Mendoza"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#525B44] hover:text-[#1C1E1A] transition-colors"
            >
              <span>Ver todas las reseñas en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 5: ACEITE DE OLIVA VIRGEN EXTRA Y SABORIZADOS (Foto 004) */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FAF9F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 rounded-lg overflow-hidden shadow-xs border border-[#E8E4DC]">
            <img
              src="/images/terroir/004.webp"
              alt="Molienda temprana y extracción en frío en Olivícola Moluá"
              className="w-full h-64 sm:h-96 object-cover"
            />
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1C1E1A] font-normal tracking-wide">
              Aceite de oliva virgen extra y saborizados
            </h2>

            <p className="text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
              El aceite de oliva virgen extra proviene de la molienda temprana de aceitunas recolectadas manualmente en su óptimo estado de madurez y procesadas inmediatamente mediante un sistema de extracción en frío. Su acidez menor al 0,3% es indicativa de su calidad.
            </p>

            <p className="text-sm text-[#706E66] font-light">
              Nuestro blend insignia <strong className="font-medium text-[#1C1E1A]">Moluá Corte Único</strong> cuenta con el sello distintivo de calidad de la <strong className="font-medium text-[#1C1E1A]">Indicación Geográfica Mendoza (IG Mendoza)</strong>.
            </p>

            <div className="pt-2">
              <button
                onClick={() => navigate('productos')}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm tracking-wider uppercase font-semibold text-white bg-[#525B44] hover:bg-[#434b37] rounded-sm transition-colors cursor-pointer shadow-xs group"
              >
                <span>Ver productos…</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 6: TURISMO (Foto 005)                                 */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FDFCFA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="font-display text-3xl sm:text-4xl text-[#1C1E1A] font-normal tracking-wide">
              Turismo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start mb-10">
            <div className="md:col-span-5 space-y-4">
              <div className="w-12 h-0.5 bg-[#9B907B]" />
              <p className="text-lg sm:text-xl font-medium text-[#1C1E1A] leading-snug">
                Una buena alternativa de turismo rural guiada por sus dueños
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('turismo')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm tracking-wider uppercase font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-colors cursor-pointer group"
                >
                  <span>VER MÁS…</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            <div className="md:col-span-7 space-y-4 text-base sm:text-lg text-[#5A5750] font-light leading-relaxed">
              <p>
                En una de las mejores zonas olivícolas, en Lunlunta, Maipú, a tan sólo 25km de la ciudad. Los invitamos a conocer todo acerca del aceite de oliva, visitar la planta de extracción y finalmente degustar los aceites.
              </p>
              <p>
                Los esperamos con mucho gusto.
              </p>
              <p className="font-serif italic text-xl text-[#1C1E1A] pt-2">
                — Vanina y Pablo
              </p>
            </div>
          </div>

          {/* Foto 005 limpia sin texto */}
          <div className="rounded-lg overflow-hidden shadow-xs border border-[#E8E4DC]">
            <img
              src="/images/terroir/005.webp"
              alt="Turismo rural y visitas guiadas en Olivícola Moluá, Lunlunta, Maipú"
              className="w-full h-72 sm:h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 7: ENCUÉNTRANOS EN (Mapa + Instagram + Datos)          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 bg-[#F8F7F3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] font-normal tracking-wide mb-6">
              Encuéntranos en
            </h3>

            {/* Mapa interactivo */}
            <div className="rounded-lg overflow-hidden border border-[#E8E4DC] shadow-xs bg-white">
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
              <h4 className="text-sm uppercase tracking-wider font-semibold text-[#1C1E1A]">
                Instagram
              </h4>
              <a
                href="https://www.instagram.com/aceitemolua"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#525B44] hover:text-[#1C1E1A] font-semibold transition-colors"
              >
                <span>@aceitemolua</span>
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
                  className="group relative aspect-square rounded overflow-hidden bg-[#EAE6DF] border border-[#E8E4DC]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center text-white text-[11px] font-medium">
                    {item.title}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Datos de contacto limpios y botón Contacto */}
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
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 text-sm tracking-wider uppercase font-semibold text-white bg-[#525B44] hover:bg-[#434b37] rounded-sm transition-colors cursor-pointer shadow-xs"
              >
                <span>Contacto…</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
