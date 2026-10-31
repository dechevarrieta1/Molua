import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  image: string;
  alt: string;
}

const HERO_SLIDES: Slide[] = [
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
  },
];

export const HomeHeroSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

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
    <section className="pt-8 pb-14 sm:pt-12 sm:pb-18 border-b border-[#E8E4DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-3 mb-6 sm:mb-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#9B907B] font-semibold block mb-1">
              FINCA FAMILIAR EN LUNLUNTA, MAIPÚ
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1C1E1A] font-normal tracking-wide">
              Bienvenidos a olivícola Moluá
            </h1>
          </div>
          <p className="text-[#6E6B63] text-sm sm:text-base md:text-right font-light max-w-sm">
            Empresa familiar comprometida con la pureza y calidad de cada cosecha
          </p>
        </div>

        {/* Carrusel de fotografía limpia sin texto sobreimpreso */}
        <div className="relative rounded-xl overflow-hidden shadow-sm bg-[#EFECE6] aspect-16/9 sm:aspect-21/9 max-h-[540px]">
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
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
            </div>
          ))}

          {/* Controles de navegación */}
          <button
            onClick={prevSlide}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#1C1E1A] flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105"
            aria-label="Fotografía anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-[#1C1E1A] flex items-center justify-center transition-all cursor-pointer shadow-sm hover:scale-105"
            aria-label="Fotografía siguiente"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Indicadores minimalistas */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 transition-all rounded-full cursor-pointer ${
                  idx === currentSlide ? 'w-8 bg-white shadow-xs' : 'w-2.5 bg-white/60'
                }`}
                aria-label={`Ir a foto ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
