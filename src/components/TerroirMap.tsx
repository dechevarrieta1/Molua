import React from 'react';
import { MapPin, Navigation, Car, Clock, ExternalLink } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const TerroirMap: React.FC = () => {
  const googleMapsUrl = 'https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu';

  return (
    <section className="py-24 bg-[#EFECE6]/50 dark:bg-[#141712]/50 border-t border-[#9B907B]/20 dark:border-[#9B907B]/30 relative paper-grain transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block mb-3 font-semibold">
            [ UBICACIÓN & TERROIR ]
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3] mb-4 leading-tight">
            En el Corazón de Lunlunta, Maipú
          </h2>
          <p className="text-base sm:text-lg text-[#595751] dark:text-[#CBC7BE] font-light leading-relaxed">
            A tan sólo 25 km de la Ciudad de Mendoza, un oasis de olivos centenarios con el marco imponente de la Cordillera de los Andes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Interactive Map Frame */}
          <div className="lg:col-span-8 rounded-3xl overflow-hidden border border-[#9B907B]/30 dark:border-[#9B907B]/40 shadow-md min-h-[440px] sm:min-h-[520px] relative">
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
            {/* Overlay badge on map */}
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-6 left-6 bg-[#141712]/95 dark:bg-[#1C2018]/95 text-[#F8F7F3] p-4 rounded-xl border border-[#9B907B]/40 shadow-xl backdrop-blur-sm hover:border-[#C5A059] transition-colors"
              title="Ver ubicación exacta en Google Maps"
            >
              <div className="flex items-center gap-2 text-sm font-serif font-bold text-white mb-1">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                Olivícola Moluá
              </div>
              <p className="text-xs font-mono text-[#9B907B] dark:text-[#C5A059]">
                {MOLUA_DATA.brand.coordinates}
              </p>
            </a>
          </div>

          {/* Location Info & How to get there */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-[#F8F7F3] dark:bg-[#1C2018] border border-[#9B907B]/25 dark:border-[#9B907B]/35 shadow-sm">
            <div>
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block mb-3 font-semibold">
                [ REFERENCIA OPERATIVA ]
              </span>
              <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-6">
                Cómo Llegar a la Finca
              </h3>

              <div className="space-y-6 mb-8">
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                  title="Ver ubicación exacta en Google Maps"
                >
                  <MapPin className="w-6 h-6 text-[#9B907B] dark:text-[#C5A059] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <div>
                    <span className="text-xs sm:text-sm font-mono font-bold uppercase text-[#1C1E1A] dark:text-[#F8F7F3] block mb-1">
                      Dirección
                    </span>
                    <p className="text-sm sm:text-base text-[#595751] dark:text-[#CBC7BE] group-hover:underline">
                      {MOLUA_DATA.brand.address}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <Car className="w-6 h-6 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs sm:text-sm font-mono font-bold uppercase text-[#1C1E1A] dark:text-[#F8F7F3] block mb-1">
                      Distancia
                    </span>
                    <p className="text-sm sm:text-base text-[#595751] dark:text-[#CBC7BE]">
                      25 minutos desde Mendoza Capital por Acceso Sur y Ruta 60.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-[#525B44] dark:text-[#84936F] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs sm:text-sm font-mono font-bold uppercase text-[#1C1E1A] dark:text-[#F8F7F3] block mb-1">
                      Horarios con Reserva
                    </span>
                    <p className="text-sm sm:text-base text-[#595751] dark:text-[#CBC7BE]">
                      Lunes a Sábados de 09:00 a 18:00 hs previa coordinación.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#9B907B]/20 dark:border-[#9B907B]/30">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full bg-[#141712] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#121410] font-mono text-sm tracking-wider uppercase hover:bg-[#9B907B] dark:hover:bg-[#C5A059] transition-colors shadow-md font-semibold cursor-pointer"
              >
                <Navigation className="w-4 h-4 text-[#C5A059] dark:text-[#121410]" />
                Abrir en Google Maps
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};