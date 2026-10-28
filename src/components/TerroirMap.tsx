import React from 'react';
import { MapPin, Navigation, Car, Clock, ExternalLink } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const TerroirMap: React.FC = () => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Olivicola Molua La Falda 188 Lunlunta Maipu Mendoza')}`;

  return (
    <section className="py-20 bg-[#EFECE6]/50 border-t border-[#9B907B]/20 relative paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase block mb-2">
            [ UBICACIÓN & TERROIR ]
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif text-[#1C1E1A] mb-3">
            En el Corazón de Lunlunta, Maipú
          </h2>
          <p className="text-sm text-[#706E66] font-light">
            A tan sólo 25 km de la Ciudad de Mendoza, un oasis de olivos centenarios con el marco imponente de la Cordillera.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Map Frame / OpenStreetMap */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-[#9B907B]/30 shadow-md min-h-[380px] sm:min-h-[460px] relative">
            <iframe
              title="Ubicación Olivícola Moluá en Lunlunta"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13386.13837920155!2d-68.835!3d-33.023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e0a8110b42f63%3A0x67db238b68aa4a85!2sLunlunta%2C%20Mendoza!5e0!3m2!1ses!2sar!4v1714000000000!5m2!1ses!2sar"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full filter saturate-[0.85] contrast-[1.05]"
            />
            {/* Overlay badge on map */}
            <div className="absolute top-4 left-4 bg-[#161813]/90 text-[#F8F7F3] p-3 rounded-lg border border-[#9B907B]/40 shadow-lg backdrop-blur-sm pointer-events-none">
              <div className="flex items-center gap-1.5 text-xs font-serif font-bold text-white mb-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                Olivícola Moluá
              </div>
              <p className="text-[10px] font-mono text-[#9B907B]">
                {MOLUA_DATA.brand.coordinates}
              </p>
            </div>
          </div>

          {/* Location Info & How to get there */}
          <div className="lg:col-span-4 flex flex-col justify-between p-6 sm:p-8 rounded-2xl bg-[#F8F7F3] border border-[#9B907B]/25 shadow-sm">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#9B907B] uppercase block mb-2">
                [ REFERENCIA OPERATIVA ]
              </span>
              <h3 className="text-xl font-serif font-bold text-[#1C1E1A] mb-4">
                Cómo Llegar a la Finca
              </h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#9B907B] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono font-bold uppercase text-[#1C1E1A] block">Dirección</span>
                    <p className="text-xs text-[#706E66]">{MOLUA_DATA.brand.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono font-bold uppercase text-[#1C1E1A] block">Distancia</span>
                    <p className="text-xs text-[#706E66]">25 minutos desde Mendoza Capital por Acceso Sur y Ruta 60.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#525B44] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono font-bold uppercase text-[#1C1E1A] block">Atención con Reserva</span>
                    <p className="text-xs text-[#706E66]">Lunes a Sábados de 09:00 a 18:00 hs previa coordinación.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#9B907B]/20">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded bg-[#161813] text-[#F8F7F3] font-mono text-xs tracking-wider uppercase hover:bg-[#9B907B] transition-colors shadow-sm"
              >
                <Navigation className="w-4 h-4 text-[#C5A059]" />
                Abrir en Google Maps
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
