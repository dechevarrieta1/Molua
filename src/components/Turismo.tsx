import { useState } from 'react';
import { Clock, MessageCircle, X } from 'lucide-react';
import { motion } from 'motion/react';
import { MOLUA_DATA } from '../data/moluaContent';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

export const Turismo: React.FC = () => {
  const [activePhoto, setActivePhoto] = useState<{ src: string; title: string; caption: string } | null>(null);

  useLockBodyScroll(Boolean(activePhoto), () => setActivePhoto(null));

  return (
    <section id="turismo" className="py-24 md:py-36 relative paper-grain transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-20"
        >
          <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block mb-3 font-semibold">
            {MOLUA_DATA.turismo.badge}
          </span>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3] leading-[1.1] mb-6">
            {MOLUA_DATA.turismo.title}
          </h2>
          <p className="text-lg sm:text-xl text-[#595751] dark:text-[#CBC7BE] font-light leading-relaxed">
            {MOLUA_DATA.turismo.intro}
          </p>
        </motion.div>

        {/* Tourism Experience Cards (Individuales y Familiares) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          {MOLUA_DATA.turismo.experiences.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="p-10 sm:p-12 rounded-3xl bg-[#EFECE6]/80 dark:bg-[#1C2018] border border-[#9B907B]/25 dark:border-[#9B907B]/35 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141712] dark:bg-[#252A20] text-[#C5A059] font-mono text-xs sm:text-sm tracking-wider uppercase font-semibold border dark:border-[#9B907B]/30">
                    <Clock className="w-4 h-4" />
                    Duración: {exp.duration}
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-[#706E66] dark:text-[#A6A298] font-semibold">
                    [ LUNLUNTA, MAIPÚ ]
                  </span>
                </div>

                <h3 className="text-3xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-6">
                  {exp.title}
                </h3>

                <ul className="space-y-4 mb-10">
                  {exp.features.map((item, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-base text-[#1C1E1A] dark:text-[#E8E6E0]">
                      <span className="w-2 h-2 rounded-full bg-[#9B907B] dark:bg-[#C5A059] mt-2.5 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-[#9B907B]/20 dark:border-[#9B907B]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
                <p className="text-xs sm:text-sm font-mono text-[#595751] dark:text-[#A6A298]">
                  {exp.bookingNotice}
                </p>
                <a
                  href={`https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20disponibilidad%20para%20la%20experiencia%3A%20${encodeURIComponent(exp.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#141712] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#121410] font-mono text-xs sm:text-sm tracking-wider uppercase hover:bg-[#9B907B] dark:hover:bg-[#C5A059] transition-colors shrink-0 font-semibold shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 dark:text-emerald-700" />
                  Consultar Horarios
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Photographic Gallery: Photos 014 to 019 */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase block font-semibold">
                EXPERIENCIAS & PAISAJE
              </span>
              <h3 className="text-3xl font-serif text-[#1C1E1A] dark:text-[#F8F7F3]">
                Recorrido Visual por Olivícola Moluá
              </h3>
            </div>
            <span className="hidden sm:inline text-xs sm:text-sm font-mono text-[#706E66] dark:text-[#A6A298]">
              Click en cada fotografía para ampliar en alta resolución
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
            {MOLUA_DATA.turismo.gallery.map((photo, idx) => (
              <div
                key={idx}
                onClick={() => setActivePhoto(photo)}
                className="group relative h-56 sm:h-64 rounded-2xl overflow-hidden cursor-pointer border border-[#9B907B]/20 dark:border-[#9B907B]/35 shadow-sm"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-white">
                  <span className="text-xs font-mono text-[#C5A059] block uppercase font-semibold">
                    REGISTRO 0{idx + 1}
                  </span>
                  <span className="text-sm font-serif font-semibold">{photo.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-5xl max-h-[92vh] bg-[#141712] text-[#F8F7F3] rounded-3xl overflow-hidden border border-[#9B907B]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute top-6 right-6 z-20 p-3 rounded-full bg-white/10 hover:bg-[#9B907B] text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.title}
              className="max-h-[72vh] w-auto mx-auto object-contain"
            />
            <div className="p-8 bg-[#141712]">
              <h4 className="text-2xl font-serif font-bold text-white mb-2">
                {activePhoto.title}
              </h4>
              <p className="text-sm sm:text-base font-light text-[#9B907B]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
