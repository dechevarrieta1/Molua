import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, MapPin, Clock } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mendozaTime, setMendozaTime] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Update Mendoza time (UTC-3)
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('es-AR', {
        timeZone: 'America/Argentina/Mendoza',
        hour: '2-digit',
        minute: '2-digit',
      });
      setMendozaTime(timeStr);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Sustentabilidad', href: '#sustentabilidad' },
    { label: 'Productos', href: '#productos' },
    { label: 'Turismo & Catas', href: '#turismo' },
    { label: 'Renill Malbec', href: '#renill' },
    { label: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Swiss Editorial Bar */}
      <div className="bg-[#161813] text-[#9B907B] text-[11px] font-mono tracking-wider py-1.5 px-4 sm:px-8 border-b border-[#9B907B]/20">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#C5A059]" />
              {MOLUA_DATA.brand.coordinates} • {MOLUA_DATA.brand.locationShort}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              COSECHA & TURISMO ACTIVO
            </span>
            <span className="text-white/40">|</span>
            <span className="flex items-center gap-1 text-[#F8F7F3]">
              <Clock className="w-3 h-3 text-[#9B907B]" />
              MENDOZA {mendozaTime}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={MOLUA_DATA.brand.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3 h-3" />
              <span className="hidden md:inline">WHATSAPP:</span> {MOLUA_DATA.brand.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`transition-all duration-300 px-4 sm:px-8 ${
          isScrolled
            ? 'bg-[#F8F7F3]/95 backdrop-blur-md shadow-sm border-b border-[#9B907B]/20 py-3'
            : 'bg-[#F8F7F3]/80 backdrop-blur-sm py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <img
              src="/brand/molua-logo-color.png"
              alt="Olivícola Moluá"
              className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden lg:flex flex-col border-l border-[#9B907B]/30 pl-3">
              <span className="text-[10px] tracking-[0.2em] font-mono text-[#9B907B] uppercase">
                Lunlunta • Maipú
              </span>
              <span className="text-xs font-serif italic text-[#1C1E1A]/80">
                Aceite de Oliva Virgen Extra
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs lg:text-[13px] font-medium tracking-wide text-[#1C1E1A]/80 hover:text-[#9B907B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#9B907B] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Direct CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contacto"
              className="px-4 py-2 text-xs font-mono tracking-wider uppercase bg-[#161813] text-[#F8F7F3] rounded hover:bg-[#9B907B] transition-all duration-300 shadow-sm"
            >
              Coordinar Visita
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1C1E1A] hover:text-[#9B907B] transition-colors"
            aria-label="Abrir menú"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F8F7F3] border-b border-[#9B907B]/30 px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#1C1E1A] hover:text-[#9B907B] transition-colors py-2 border-b border-[#9B907B]/10"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href={MOLUA_DATA.brand.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-700 text-white font-mono text-xs tracking-wider rounded"
              >
                <MessageCircle className="w-4 h-4" />
                Contactar por WhatsApp
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-full py-2.5 bg-[#161813] text-[#F8F7F3] font-mono text-xs tracking-wider rounded"
              >
                Enviar Consulta
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
