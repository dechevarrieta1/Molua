import React from 'react';
import { HomeHeroSlider } from '../components/home/HomeHeroSlider';
import { HomeQuienesSomos } from '../components/home/HomeQuienesSomos';
import { HomeSustentabilidad } from '../components/home/HomeSustentabilidad';
import { HomeGoogleReviews } from '../components/home/HomeGoogleReviews';
import { HomeIGMendoza } from '../components/home/HomeIGMendoza';
import { HomeProductsTeaser } from '../components/home/HomeProductsTeaser';
import { HomeTurismoTeaser } from '../components/home/HomeTurismoTeaser';
import { HomeLocationContact } from '../components/home/HomeLocationContact';

export const HomePage: React.FC = () => {
  return (
    <div className="bg-[#FAF9F5] text-[#2C2A26] animate-fadeIn">
      {/* 1. Bienvenidos y Carrusel limpio sin texto sobreimpreso */}
      <HomeHeroSlider />

      {/* 2. Quiénes Somos al principio */}
      <HomeQuienesSomos />

      {/* 3. Innovación y Sustentabilidad a continuación */}
      <HomeSustentabilidad />

      {/* 4. Reseñas de Google con alta presencia y calificación 5.0 */}
      <HomeGoogleReviews />

      {/* 5. Módulo editorial de Indicación Geográfica Mendoza (IG Mendoza) */}
      <HomeIGMendoza />

      {/* 6. Teaser de Catálogo de Aceites Virgen Extra y Saborizados */}
      <HomeProductsTeaser />

      {/* 7. Teaser de Turismo y Experiencias guiadas por Vanina y Pablo */}
      <HomeTurismoTeaser />

      {/* 8. Encuéntranos en: Mapa interactivo, Instagram y Canales de Contacto */}
      <HomeLocationContact />
    </div>
  );
};

export default HomePage;
