import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, MapPin, Mail, Phone, MessageCircle, ArrowRight, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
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

interface Review {
  author: string;
  badge?: string;
  rating: number;
  text: string;
  date: string;
}

const REAL_GOOGLE_REVIEWS: Review[] = [
  {
    author: 'Facundo Ferreyra',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 3 años',
    text: 'Una pequeña Olivícola con una gran propuesta. Esta Olivícola elabora excelentes aceites de olivas, todos los productos son de excelente calidad. Me encantó el saborizado con albahaca. Muy buena la atención y la explicación de cómo elaboran sus productos. Merece la pena ir a visitarlos.'
  },
  {
    author: 'Carlos Rogel',
    badge: 'Local Guide • Santa Cruz',
    rating: 5,
    date: 'Visita reciente',
    text: 'Super recomendable. Pablo te atiende de maravilla, lo notamos que le pone pasión y dedicación al producto, el resultado excelente, un producto de primera calidad. Saludos desde Puerto Deseado, Santa Cruz.'
  },
  {
    author: 'Ludmila Lon',
    rating: 5,
    date: 'Hace 1 año',
    text: 'Visité la fábrica, excelente atención. Proyecto familiar que se nota le ponen pasión y dedicación para hacer excelentes productos. Si degustás este aceite, ya nada será lo mismo, ¡otro nivel! ¡Sigan así!'
  },
  {
    author: 'Pablo Savarro',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 2 años',
    text: 'Hermosa experiencia. Probamos el mejor aceite de oliva de nuestras vidas y viendo cómo lo fabrican y el amor que le ponen a cada etapa, entendemos por qué es tan bueno. Muchas gracias Vanina por la visita con toda la paciencia.'
  },
  {
    author: 'Ale B',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 4 años',
    text: 'Espectacular. Una pequeña olivícola trabajada y atendida por sus dueños. Cuidan mucho la calidad del producto y se nota en el aroma y sabor exquisito de sus aceites. Excelente la visita guiada que hacen, con degustación incluida. Los recomiendo 100%.'
  },
  {
    author: 'Ana Ruiz',
    rating: 5,
    date: 'Hace 6 meses',
    text: 'Increíble atención y exquisita calidad los aceites. Trabajan en familia, están en todos los detalles. Muy bonito el lugar y su vista.'
  },
  {
    author: 'Francisco Cortese',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 2 años',
    text: 'Definitivamente Mendoza no es solo vinos. Si uno quiere aprender sobre el aceite de oliva, desde que la planta crece, hasta que se envasa, no dude en visitar este lugar.'
  },
  {
    author: 'Aleidy Alfonzo',
    rating: 5,
    date: 'Hace 3 años',
    text: 'Olivícola familiar donde sus dueños, Vanina y Pablo te atienden con esmero. Los aceites son de excelente calidad, son exquisitos, me encantó la degustación. La atención es de primera.'
  },
  {
    author: 'Sebastian Garcia Burgos',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 8 años',
    text: 'Hermosa experiencia. Participamos de la molienda y probamos el exquisito aceite arauco recién elaborado. Muy buena la atención de Vanina y Pablo.'
  },
  {
    author: 'Fernando Bou',
    badge: 'Local Guide',
    rating: 5,
    date: 'Visita reciente',
    text: 'Unos capis los dueños... te asesoran con mucha onda.'
  },
  {
    author: 'Demian Leandro',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 6 años',
    text: 'Agradezco la atención y la pasión que demuestran en su trabajo, lo pasamos genial, degustamos y aprendimos la diferencia entre un aceite de oliva de verdad y el comercial. ¡La mejor para ustedes!'
  },
  {
    author: 'Carla Gregor',
    badge: 'Local Guide',
    rating: 5,
    date: 'Hace 8 años',
    text: 'Atención impecable, cordial, muy clara la explicación de Pablo. El aceite de lo mejor, bien logrado, de mucha calidad. El blend y el aromatizado con albahaca exquisitos.'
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
  const [showAllReviews, setShowAllReviews] = useState(false);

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

  const displayedReviews = showAllReviews ? REAL_GOOGLE_REVIEWS : REAL_GOOGLE_REVIEWS.slice(0, 6);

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
      {/* SECCIÓN 4: RESEÑAS REALES DE GOOGLE MAPS + CAMINOS Y SABORES   */}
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

            <div className="flex items-center gap-2.5">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-[#1C1E1A]">5.0 en Google</span>
              <span className="text-xs text-[#706E66]">• Opiniones reales</span>
            </div>
          </div>

          {/* Distinción Nacional: Caminos y Sabores */}
          <div className="p-6 sm:p-7 rounded-lg bg-[#FAF9F5] border border-[#E8E4DC] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-[#9B907B]">
                RECONOCIMIENTO NACIONAL • FERIA CAMINOS Y SABORES
              </span>
              <h3 className="font-display text-lg sm:text-xl text-[#1C1E1A] font-normal">
                1.º Puesto y Premio al Mejor Aceite de Oliva Virgen Extra del País
              </h3>
              <p className="text-xs sm:text-sm text-[#5A5750] font-light">
                Moluá Corte Único fue consagrado ganador en el concurso <em>«Experiencias del Sabor»</em> en el predio La Rural, Buenos Aires.
              </p>
            </div>
            <a
              href="https://www.caminosysabores.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-colors shrink-0"
            >
              <span>caminosysabores.com.ar</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#525B44]" />
            </a>
          </div>

          {/* Reseñas 100% reales de visitantes de Google Maps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {displayedReviews.map((rev, idx) => (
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
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#1C1E1A]">{rev.author}</span>
                    {rev.badge && (
                      <span className="text-[10px] text-[#9B907B] bg-white px-2 py-0.5 rounded border border-[#E8E4DC]">
                        {rev.badge}
                      </span>
                    )}
                  </div>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Controles para ver más reseñas y enlace a Google Maps */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs uppercase tracking-wider font-semibold text-[#1C1E1A] bg-[#EFECE6] hover:bg-[#E5E0D8] border border-[#9B907B]/30 rounded-sm transition-colors cursor-pointer"
            >
              <span>{showAllReviews ? 'Ver menos opiniones' : `Ver más opiniones (${REAL_GOOGLE_REVIEWS.length - 6} más)`}</span>
              {showAllReviews ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Olivicola+Molua+Lunlunta+Mendoza"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#525B44] hover:text-[#1C1E1A] transition-colors"
            >
              <span>Ver todas en Google Maps</span>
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

            <p className="text-sm text-[#706E66] font-light leading-relaxed">
              Nuestro blend insignia <strong className="font-medium text-[#1C1E1A]">Moluá Corte Único</strong> cuenta con el sello distintivo de calidad de la <strong className="font-medium text-[#1C1E1A]">Indicación Geográfica Mendoza (IG Mendoza)</strong> y fue galardonado con el 1.º Puesto al Mejor Aceite de Oliva Virgen Extra del país en el concurso <em>«Experiencias del Sabor»</em> de la feria{' '}
              <a
                href="https://www.caminosysabores.com.ar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#525B44] underline hover:text-[#1C1E1A] font-medium inline-flex items-center gap-1"
              >
                <span>Caminos y Sabores</span>
                <ExternalLink className="w-3 h-3 inline" />
              </a>.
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
