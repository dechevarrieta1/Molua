import { MapPin, Phone, Mail, ArrowUp, Award } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';
import { InstagramIcon } from './InstagramIcon';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121410] text-[#F8F7F3] border-t border-[#9B907B]/30 pt-20 pb-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 pb-20 border-b border-white/10">
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-8">
                <img
                  src="/brand/molua-logo-white.png"
                  alt="Olivícola Moluá"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
              <p className="text-base sm:text-lg font-serif italic text-white/80 max-w-md mb-8 leading-relaxed">
                «Elaboramos partidas limitadas con materia prima de máxima calidad en suelo mendocino desde 2009.»
              </p>
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-[#9B907B]/30 text-xs sm:text-sm font-mono text-[#C5A059] font-semibold">
                <Award className="w-4 h-4 text-[#C5A059]" />
                <span>Indicación Geográfica Mendoza (IG)</span>
              </div>
            </div>

            <div className="mt-10 text-xs sm:text-sm font-mono text-[#9B907B]">
              <span>[ COORDENADAS: {MOLUA_DATA.brand.coordinates} ]</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] uppercase mb-6 font-bold">
              Navegación
            </h4>
            <ul className="space-y-3.5 text-sm font-mono">
              <li>
                <a href="#inicio" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [01] Inicio
                </a>
              </li>
              <li>
                <a href="#nosotros" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [02] Nosotros
                </a>
              </li>
              <li>
                <a href="#sustentabilidad" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [03] Sustentabilidad & Almazara
                </a>
              </li>
              <li>
                <a href="#productos" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [04] Catálogo de Aceites
                </a>
              </li>
              <li>
                <a href="#turismo" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [05] Turismo & Catas Guiadas
                </a>
              </li>
              <li>
                <a href="#renill" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [06] Renill Malbec 2026
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-white/80 hover:text-[#C5A059] transition-colors">
                  [07] Contacto & Reservas
                </a>
              </li>
            </ul>
          </div>

          {/* Operational Info & Terroir */}
          <div className="lg:col-span-4">
            <h4 className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] uppercase mb-6 font-bold">
              Finca & Almazara
            </h4>
            <div className="space-y-4 text-sm sm:text-base text-white/85 font-light">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#9B907B] shrink-0 mt-0.5" />
                <span>{MOLUA_DATA.brand.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#9B907B] shrink-0" />
                <span>{MOLUA_DATA.brand.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#9B907B] shrink-0" />
                <span>{MOLUA_DATA.brand.email}</span>
              </p>
            </div>

            <div className="mt-8 pt-8 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs sm:text-sm font-mono text-[#9B907B] font-semibold">
                Síguenos en redes
              </span>
              <a
                href="https://www.instagram.com/aceitemolua"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 hover:bg-[#9B907B] text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs sm:text-sm font-mono text-white/60">
          <div>
            © {new Date().getFullYear()} Olivícola Moluá. Todos los derechos reservados. Lunlunta, Maipú, Mendoza, Argentina.
          </div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[#9B907B] hover:text-white transition-colors py-2 px-4 rounded-full border border-white/15 cursor-pointer font-semibold"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
