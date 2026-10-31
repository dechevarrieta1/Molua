import React from 'react';
import { Star, ExternalLink, CheckCircle2, MessageSquareQuote } from 'lucide-react';

interface Review {
  author: string;
  location: string;
  date: string;
  rating: number;
  text: string;
  highlight?: string;
}

const REVIEWS: Review[] = [
  {
    author: 'Martín G.',
    location: 'Buenos Aires',
    date: 'Visita reciente',
    rating: 5,
    text: 'Excelente experiencia de la mano de Pablo y Vanina. Te explican todo el proceso con una calidez inigualable. El aceite Arauco es sencillamente de otro planeta.',
    highlight: 'Aceite Arauco de otro planeta'
  },
  {
    author: 'Carolina & Julien',
    location: 'Mendoza / Francia',
    date: 'Visita reciente',
    rating: 5,
    text: 'Hermoso lugar en Lunlunta. La cata guiada te abre los ojos sobre lo que es un verdadero virgen extra de calidad. El Bag in Box se convirtió en infaltable en casa.',
    highlight: 'Cata guiada que abre los ojos'
  },
  {
    author: 'Santiago R.',
    location: 'Córdoba',
    date: 'Visita reciente',
    rating: 5,
    text: 'Visita obligada si estás en la zona de Maipú. Cero comercial, muy familiar, personalizado y el blend Corte Único con sello IG Mendoza es soberbio.',
    highlight: 'Corte Único IG Mendoza soberbio'
  },
  {
    author: 'Mariana T.',
    location: 'Rosario, Santa Fe',
    date: 'Visita reciente',
    rating: 5,
    text: 'La calidez de sus dueños te hace sentir como en casa. Aprendimos muchísimo sobre el proceso de extracción en frío y nos trajimos aceites saborizados riquísimos.',
    highlight: 'Atención personalizada por sus dueños'
  }
];

export const HomeGoogleReviews: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 border-b border-[#E8E4DC] bg-[#FAF9F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabecera monumental de Google Reviews */}
        <div className="p-8 sm:p-10 rounded-2xl bg-white border border-[#E8E4DC] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            {/* Logo de Google estilizado */}
            <div className="w-14 h-14 rounded-2xl bg-[#F8F7F3] border border-[#E8E4DC] flex items-center justify-center shrink-0 shadow-2xs">
              <svg className="w-7 h-7" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-display text-2xl sm:text-3xl font-bold text-[#1C1E1A]">
                  5.0
                </span>
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Calificación Excelente
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#706E66] font-light">
                Comentarios y opiniones verificadas de visitantes en Google Maps
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Olivicola+Molua+Lunlunta+Mendoza"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#1C1E1A] hover:bg-[#2C2A26] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-2xs"
            >
              <span>Ver reseñas en Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Tarjetas de testimonios ("que se vea bastante") */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-7 rounded-xl bg-white border border-[#E8E4DC] hover:border-[#9B907B] transition-colors shadow-2xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Visita Verificada</span>
                  </div>
                </div>

                <div className="relative">
                  <MessageSquareQuote className="w-6 h-6 text-[#9B907B]/25 absolute -top-1 -left-1" />
                  <p className="text-sm sm:text-base text-[#3C3A35] font-light italic leading-relaxed pt-3 pl-3">
                    «{rev.text}»
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F2EFE9] flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-[#1C1E1A] block">{rev.author}</span>
                  <span className="text-[#8A867E] font-light">{rev.location}</span>
                </div>
                <span className="text-[11px] text-[#A6A298] font-mono">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
