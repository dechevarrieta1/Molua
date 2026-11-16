import React, { useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowRight,
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useNavigation } from "../context/NavigationContext";

const HERO_SLIDES = [
  {
    imageDesktop: "/images/finca/carousel/cartel-molua-almazara-desktop.webp",
    imageMobile: "/images/finca/carousel/cartel-molua-almazara-mobile.webp",
    alt: "Almazara Moluá en Lunlunta, Maipú",
  },
  {
    imageDesktop: "/images/finca/carousel/finca-patio-olivo-desktop.webp",
    imageMobile: "/images/finca/carousel/finca-patio-olivo-mobile.webp",
    alt: "Galería y olivo centenario en finca Lunlunta",
  },
  {
    imageDesktop: "/images/finca/carousel/hero-botellas-clean-desktop.webp",
    imageMobile: "/images/finca/carousel/hero-botellas-clean-mobile.webp",
    alt: "Aceite de Oliva Virgen Extra Moluá en Lunlunta, Maipú",
  },
  {
    imageDesktop: "/images/finca/carousel/olivos-frutos-cosecha-desktop.webp",
    imageMobile: "/images/finca/carousel/olivos-frutos-cosecha-mobile.webp",
    alt: "Olivares de Moluá con frutos en óptimo punto de madurez",
  },
  {
    imageDesktop:
      "/images/finca/carousel/trio-botellas-varietales-desktop.webp",
    imageMobile: "/images/finca/carousel/trio-botellas-varietales-mobile.webp",
    alt: "Línea de Aceites de Oliva Virgen Extra Moluá",
  },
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
    author: "Facundo Ferreyra",
    badge: "Local Guide",
    rating: 5,
    date: "Hace 3 años",
    text: "Una pequeña Olivícola con una gran propuesta. Esta Olivícola elabora excelentes aceites de olivas, todos los productos son de excelente calidad. Me encantó el saborizado con albahaca. Muy buena la atención y la explicación de cómo elaboran sus productos. Merece la pena ir a visitarlos.",
  },
  {
    author: "Carlos Rogel",
    badge: "Local Guide • Santa Cruz",
    rating: 5,
    date: "Visita reciente",
    text: "Super recomendable. Pablo te atiende de maravilla, lo notamos que le pone pasión y dedicación al producto, el resultado excelente, un producto de primera calidad. Saludos desde Puerto Deseado, Santa Cruz.",
  },
  {
    author: "Ludmila Lon",
    rating: 5,
    date: "Hace 1 año",
    text: "Visité la fábrica, excelente atención. Proyecto familiar que se nota le ponen pasión y dedicación para hacer excelentes productos. Si degustás este aceite, ya nada será lo mismo, ¡otro nivel! ¡Sigan así!",
  },
  {
    author: "Pablo Savarro",
    badge: "Local Guide",
    rating: 5,
    date: "Hace 2 años",
    text: "Hermosa experiencia. Probamos el mejor aceite de oliva de nuestras vidas y viendo cómo lo fabrican y el amor que le ponen a cada etapa, entendemos por qué es tan bueno. Muchas gracias Vanina por la visita con toda la paciencia.",
  },
  {
    author: "Ale B",
    badge: "Local Guide",
    rating: 5,
    date: "Hace 4 años",
    text: "Espectacular. Una pequeña olivícola trabajada y atendida por sus dueños. Cuidan mucho la calidad del producto y se nota en el aroma y sabor exquisito de sus aceites. Excelente la visita guiada que hacen, con degustación incluida. Los recomiendo 100%.",
  },
  {
    author: "Ana Ruiz",
    rating: 5,
    date: "Hace 6 meses",
    text: "Increíble atención y exquisita calidad los aceites. Trabajan en familia, están en todos los detalles. Muy bonito el lugar y su vista.",
  },
  {
    author: "Francisco Cortese",
    badge: "Local Guide",
    rating: 5,
    date: "Hace 2 años",
    text: "Definitivamente Mendoza no es solo vinos. Si uno quiere aprender sobre el aceite de oliva, desde que la planta crece, hasta que se envasa, no dude en visitar este lugar.",
  },
  {
    author: "Aleidy Alfonzo",
    rating: 5,
    date: "Hace 3 años",
    text: "Olivícola familiar donde sus dueños, Vanina y Pablo te atienden con esmero. Los aceites son de excelente calidad, son exquisitos, me encantó la degustación. La atención es de primera.",
  },
  {
    author: "Demian Leandro",
    badge: "Local Guide",
    rating: 5,
    date: "Hace 6 años",
    text: "Agradezco la atención y la pasión que demuestran en su trabajo, lo pasamos genial, degustamos y aprendimos la diferencia entre un aceite de oliva de verdad y el comercial. ¡La mejor para ustedes!",
  },
  {
    author: "Carla Gregor",
    badge: "Local Guide",
    rating: 5,
    date: "Hace 8 años",
    text: "Atención impecable, cordial, muy clara la explicación de Pablo. El aceite de lo mejor, bien logrado, de mucha calidad. El blend y el aromatizado con albahaca exquisitos.",
  },
];

const INSTAGRAM_PHOTOS = [
  {
    image: "/images/finca/cata-cucharas-degustacion.webp",
    title: "Cata técnica oficial",
  },
  {
    image: "/images/finca/almazara-cartel-azulejos.webp",
    title: "Almazara Moluá",
  },
  {
    image: "/images/finca/maridaje-arauco-quesos.webp",
    title: "Moluá Arauco & Maridaje",
  },
  {
    image: "/images/finca/maridaje-limon-citricos.webp",
    title: "Saborizado al Limón",
  },
  {
    image: "/images/finca/corte-unico-presentacion.webp",
    title: "Corte Único IG Mendoza",
  },
  {
    image: "/images/finca/fuente-azulejos-cosecha.webp",
    title: "Mural de azulejos de la cosecha",
  },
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

  const displayedReviews = showAllReviews
    ? REAL_GOOGLE_REVIEWS
    : REAL_GOOGLE_REVIEWS.slice(0, 2);

  return (
    <div className="bg-[#FEF6E9] text-[#1E201C]">
      {/* ============================================================== */}
      {/* HERO BANNER: CARRUSEL PRINCIPAL DE LA FINCA                    */}
      {/* ============================================================== */}
      <section className="relative w-full overflow-hidden bg-[#2C2A26]">
        <div className="relative w-full aspect-[4/5] sm:aspect-[7/4] max-h-[710px]">
          {HERO_SLIDES.map((slide, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
              }`}
            >
              <picture className="w-full h-full block">
                <source
                  media="(min-width: 640px)"
                  srcSet={slide.imageDesktop}
                  width="2880"
                  height="1230"
                />
                <img
                  src={slide.imageMobile}
                  alt={slide.alt}
                  width="2160"
                  height="2160"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </picture>
            </div>
          ))}

          {/* Controles de navegación del carrusel */}
          <button
            onClick={prevSlide}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/85 hover:bg-[#3489C2] text-[#1E201C] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105"
            aria-label="Foto anterior"
          >
            <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 sm:w-12 h-10 sm:h-12 rounded-full bg-white/85 hover:bg-[#3489C2] text-[#1E201C] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-md hover:scale-105"
            aria-label="Foto siguiente"
          >
            <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6" />
          </button>

          {/* Indicadores de diapositiva */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 transition-all rounded-full cursor-pointer ${
                  idx === currentSlide
                    ? "w-8 bg-[#3489C2] shadow-sm"
                    : "w-2.5 bg-white/75 hover:bg-white"
                }`}
                aria-label={`Ir a foto ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Franja divisoria azul institucional de la referencia */}
        <div className="w-full h-3 sm:h-4 bg-[#3489C2]" />
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 1: BIENVENIDOS A OLIVÍCOLA MOLUÁ                       */}
      {/* ============================================================== */}
      <section className="py-12 sm:py-16 border-b border-[#3489C2]/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3 shrink-0">
              <span className="w-1.5 h-8 sm:h-10 bg-[#3489C2] block shrink-0" />
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1E201C] font-normal tracking-wide">
                Bienvenidos a Olivícola Moluá
              </h1>
            </div>
            <p className="text-[#6B685F] text-base sm:text-lg md:text-right font-light whitespace-normal md:whitespace-nowrap">
              Somos una empresa familiar comprometida con la calidad
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 2: INNOVACIÓN Y SUSTENTABILIDAD                        */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#3489C2]/20 bg-[#FAF5EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Foto del proceso de extracción en almazara */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-md bg-[#FEF6E9] aspect-[3/4] w-full max-w-sm sm:max-w-md">
                <img
                  src="/images/finca/almazara-extraccion-en-frio.webp"
                  alt="Extracción de aceite de oliva mediante un proceso moderno y sustentable en Olivícola Moluá"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Contenido exacto del cliente */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#3489C2] block" />
                <h2 className="font-display text-2xl sm:text-3xl text-[#1E201C] uppercase tracking-wider font-normal">
                  INNOVACIÓN Y SUSTENTABILIDAD
                </h2>
              </div>

              <p className="text-lg sm:text-xl text-[#4A4740] font-light leading-relaxed">
                Podrán vivenciar la experiencia de la extracción del aceite de
                oliva mediante un proceso moderno y sustentable.
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigate("nosotros")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer group shadow-xs"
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
      <section className="py-16 sm:py-24 border-b border-[#3489C2]/20 bg-[#FEF6E9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-[#3489C2]/20 pb-5">
            <div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-8 bg-[#3489C2] block" />
                <h2 className="font-display text-2xl sm:text-3xl text-[#1E201C] font-normal tracking-wide">
                  Lo que dicen nuestros visitantes
                </h2>
              </div>
            </div>
          </div>

          {/* Reseñas 100% reales de visitantes de Google Maps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {displayedReviews.map((rev, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-[#FAF5EB] border border-[#E8DEC8] flex flex-col justify-between space-y-4 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#3A3832] font-light italic leading-relaxed">
                    «{rev.text}»
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8DEC8]/80 flex items-center justify-between text-xs text-[#6B685F]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[#1E201C]">
                      {rev.author}
                    </span>
                    {rev.badge && (
                      <span className="text-[10px] text-[#5F6450] bg-white px-2 py-0.5 rounded border border-[#E8DEC8]">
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
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs uppercase tracking-wider font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer shadow-xs"
            >
              <span>
                {showAllReviews
                  ? "Ver menos opiniones"
                  : `Ver más opiniones (${REAL_GOOGLE_REVIEWS.length - 2} más)`}
              </span>
              {showAllReviews ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <a
              href="https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#3489C2] hover:text-[#2B73A4] transition-colors"
            >
              <span>Ver todas en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 5: ACEITE DE OLIVA VIRGEN EXTRA Y SABORIZADOS          */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#3489C2]/20 bg-[#FAF5EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Foto representativa en su encuadre natural sin zoom */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-md border border-[#E8DEC8] bg-[#FEF6E9] aspect-[4/3]">
                <img
                  src="/images/finca/aceite-oliva-virgen-extra-saborizados.webp"
                  alt="Botella de aceite de oliva virgen extra Moluá Corte Único acompañada de pan casero y cuenco de degustación"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* Textos y contenido */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-7 bg-[#3489C2] block" />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1E201C] font-normal tracking-wide">
                  Aceite de oliva virgen extra y saborizados
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#4A4740] font-light leading-relaxed">
                El aceite de oliva virgen extra proviene de la molienda temprana
                de aceitunas recolectadas manualmente en su óptimo estado de
                madurez y procesadas inmediatamente mediante un sistema de
                extracción en frío. Su acidez menor al 0,3% es indicativa de su
                calidad.
              </p>

              <p className="text-base sm:text-lg text-[#4A4740] font-light leading-relaxed">
                Nuestro blend insignia{" "}
                <strong className="font-medium text-[#1E201C]">
                  Moluá Corte Único
                </strong>{" "}
                cuenta con el sello distintivo de calidad de la{" "}
                <strong className="font-medium text-[#1E201C]">
                  Indicación Geográfica Mendoza (IG Mendoza)
                </strong>{" "}
                y fue galardonado con el 1.º Puesto al Mejor Aceite de Oliva
                Virgen Extra del país en el concurso{" "}
                <em>«Experiencias del Sabor»</em> de la feria{" "}
                <a
                  href="https://caminosysabores.com.ar/prensa/un-viaje-de-sabores-y-tradicion-el-legado-de-una-familia-mendocina-en-la-industria-del-aceite-de-oliva/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3489C2] underline hover:text-[#1E201C] font-medium inline-flex items-center gap-1"
                >
                  <span>Caminos y Sabores</span>
                  <ExternalLink className="w-3 h-3 inline" />
                </a>
                .
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigate("productos")}
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer shadow-sm group"
                >
                  <span>Ver productos…</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 6: TURISMO                                            */}
      {/* ============================================================== */}
      <section className="py-16 sm:py-24 border-b border-[#3489C2]/20 bg-[#FEF6E9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Contenido de Turismo */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-7 bg-[#3489C2] block" />
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#1E201C] font-normal tracking-wide">
                  Turismo y Visitas Guiadas
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#4A4740] font-light leading-relaxed">
                En una de las mejores zonas olivícolas, en Lunlunta, Maipú, a
                tan sólo 25km de la ciudad. Los invitamos a conocer todo acerca
                del aceite de oliva, visitar la planta de extracción y
                finalmente degustar los aceites.
              </p>

              <p className="text-base sm:text-lg text-[#4A4740] font-light leading-relaxed">
                Los esperamos con mucho gusto.
              </p>

              <p className="font-serif italic text-2xl text-[#1E201C]">
                — Vanina y Pablo
              </p>

              <div className="pt-2">
                <button
                  onClick={() => navigate("turismo")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer group shadow-sm"
                >
                  <span>CONOCER VISITAS Y CATAS…</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Mural de azulejos de la cosecha */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-md border border-[#E8DEC8] bg-[#FAF5EB] p-2">
                <img
                  src="/images/finca/mural-azulejos-cosecha.webp"
                  alt="Mural de azulejos de la cosecha tradicional en Olivícola Moluá, Lunlunta, Maipú"
                  className="w-full h-auto object-contain rounded-xl block mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/* SECCIÓN 7: ENCUÉNTRANOS EN (Mapa + Instagram + Datos)          */}
      {/* ============================================================== */}
      <section className="pt-16 sm:pt-24 pb-10 bg-[#FAF5EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-1.5 h-7 bg-[#3489C2] block" />
              <h3 className="font-display text-2xl sm:text-3xl text-[#1E201C] font-normal tracking-wide">
                Encuéntranos en Lunlunta, Maipú
              </h3>
            </div>

            {/* Mapa interactivo */}
            <div className="rounded-2xl overflow-hidden border border-[#E8DEC8] shadow-md min-h-[440px] sm:min-h-[500px] relative bg-white">
              <iframe
                title="Ubicación Olivícola Moluá en Lunlunta"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4733.341280713751!2d-68.81399078750924!3d-33.04973057699439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e747f8b5995a3%3A0xc5a56ca1c08acb0b!2zTW9sdcOh!5e1!3m2!1ses-419!2sar!4v1793715235592!5m2!1ses-419!2sar"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "440px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full filter saturate-[0.85] contrast-[1.05] transition-opacity"
              />
            </div>
          </div>

          {/* Tira de fotos de Instagram */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-[#1E201C] font-mono">
                INSTAGRAM @ACEITEMOLUA
              </h4>
              <a
                href="https://www.instagram.com/aceitemolua"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#3489C2] hover:text-[#1E201C] font-semibold transition-colors"
              >
                <span>Ver perfil oficial</span>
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
                  className="group relative aspect-square rounded overflow-hidden bg-[#EAE6DF] border border-[#E8DEC8]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center text-white text-[11px] font-medium">
                    {item.title}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
