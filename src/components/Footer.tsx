import { MapPin, Phone, Mail, ArrowUp, Award } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';
import { InstagramIcon } from './InstagramIcon';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#161813] text-[#F8F7F3] border-t border-[#9B907B]/30 pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Brand Identity & Mission */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <img
                  src="/brand/molua-logo-white.png"
                  alt="Olivícola Moluá"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-sm font-serif italic text-white/70 max-w-sm mb-6 leading-relaxed">
                «Elaboramos partidas limitadas con materia prima de máxima calidad en suelo mendocino desde 2009.»
              </p>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-white/5 border border-[#9B907B]/30 text-xs font-mono text-[#C5A059]">
                <Award className="w-4 h-4 text-[#C5A059]" />
                <span>Indicación Geográfica Mendoza (IG)</span>
              </div>
            </div>

            <div className="mt-8 text-xs font-mono text-[#9B907B]">
              <span>[ COORDENADAS: {MOLUA_DATA.brand.coordinates} ]</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono tracking-widest text-[#9B907B] uppercase mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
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
                  [03] Sustentabilidad & Extracción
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
                  [06] Renill de Lunlunta Malbec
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
            <h4 className="text-xs font-mono tracking-widest text-[#9B907B] uppercase mb-4">
              Finca & Almazara
            </h4>
            <div className="space-y-3 text-xs text-white/80 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#9B907B] shrink-0 mt-0.5" />
                <span>{MOLUA_DATA.brand.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#9B907B] shrink-0" />
                <span>{MOLUA_DATA.brand.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#9B907B] shrink-0" />
                <span>{MOLUA_DATA.brand.email}</span>
              </p>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-[11px] font-mono text-[#9B907B]">
                Síguenos en redes
              </span>
              <a
                href="https://www.instagram.com/aceitemolua"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-[#9B907B] text-white transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-white/50">
          <div>
            © {new Date().getFullYear()} Olivícola Moluá. Todos los derechos reservados. Lunlunta, Maipú, Mendoza, Argentina.
          </div>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-[#9B907B] hover:text-white transition-colors py-1 px-3 rounded border border-white/10 cursor-pointer"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
