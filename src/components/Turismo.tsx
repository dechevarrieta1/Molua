import { useState } from 'react';
import { Clock, MessageCircle, X } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Turismo: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<{ src: string; title: string; caption: string } | null>(null);

  return (
    <section id="turismo" className="py-20 md:py-32 relative paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase block mb-3">
            {MOLUA_DATA.turismo.badge}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1E1A] leading-tight mb-6">
            {MOLUA_DATA.turismo.title}
          </h2>
          <p className="text-base sm:text-lg text-[#706E66] font-light leading-relaxed">
            {MOLUA_DATA.turismo.intro}
          </p>
        </div>

        {/* Tourism Experience Cards (Individuales y Familiares) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {MOLUA_DATA.turismo.experiences.map((exp) => (
            <div
              key={exp.id}
              className="p-8 rounded-2xl bg-[#EFECE6]/70 border border-[#9B907B]/25 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161813] text-[#C5A059] font-mono text-[11px] tracking-wider uppercase">
                    <Clock className="w-3.5 h-3.5" />
                    Duración: {exp.duration}
                  </span>
                  <span className="text-xs font-mono text-[#706E66]">
                    [ LUNLUNTA, MAIPÚ ]
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] mb-4">
                  {exp.title}
                </h3>

                <ul className="space-y-3 mb-8">
                  {exp.features.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1E1A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9B907B] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-[#9B907B]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-[11px] font-mono text-[#706E66]">
                  {exp.bookingNotice}
                </p>
                <a
                  href={`https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20disponibilidad%20para%20la%20experiencia%3A%20${encodeURIComponent(exp.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-[#161813] text-[#F8F7F3] font-mono text-xs tracking-wider uppercase hover:bg-[#9B907B] transition-colors shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  Consultar Horarios
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Photographic Gallery: Photos 014 to 019 */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-[#9B907B] uppercase block">
                [ GALERÍA FOTOGRÁFICA • FOTOS 014 A 019 ]
              </span>
              <h3 className="text-2xl font-serif text-[#1C1E1A]">
                Recorrido Visual por Olivícola Moluá
              </h3>
            </div>
            <span className="hidden sm:inline text-xs font-mono text-[#706E66]">
              Click en cada imagen para ampliar detalles
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {MOLUA_DATA.turismo.gallery.map((photo, idx) => (
              <div
                key={idx}
                onClick={() => setActivePhoto(photo)}
                className="group relative h-48 sm:h-56 rounded-xl overflow-hidden cursor-pointer border border-[#9B907B]/20 shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 text-white">
                  <span className="text-[10px] font-mono text-[#C5A059] block uppercase">
                    [ FOTO {14 + idx} ]
                  </span>
                  <span className="text-xs font-serif font-semibold">{photo.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] bg-[#161813] text-[#F8F7F3] rounded-2xl overflow-hidden border border-[#9B907B]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 hover:bg-[#9B907B] text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[70vh] w-auto mx-auto object-contain"
            />
            <div className="p-6 bg-[#161813]">
              <h4 className="text-lg font-serif font-bold text-white mb-1">
                {activePhoto.title}
              </h4>
              <p className="text-xs font-light text-[#9B907B]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
