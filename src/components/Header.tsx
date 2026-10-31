import React, { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useNavigation, type Route } from '../context/NavigationContext';

export const Header: React.FC = () => {
  const { currentRoute, navigate } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { route: Route; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'nosotros', label: 'Nosotros' },
    { route: 'productos', label: 'Productos' },
    { route: 'turismo', label: 'Turismo' },
    { route: 'contacto', label: 'Contacto' },
  ];

  const handleNavClick = (route: Route) => {
    navigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FDFCFA]/95 backdrop-blur-sm border-b border-[#E8E4DC] transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo a la izquierda */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center focus:outline-none cursor-pointer group"
            aria-label="Olivícola Moluá — Inicio"
          >
            <img
              src="/brand/molua-logo-color.svg"
              alt="Olivícola Moluá"
              className="h-10 sm:h-12 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </button>

          {/* Menú de navegación desktop (Centro / Derecha) */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3.5 py-2 text-sm tracking-wide transition-colors cursor-pointer rounded-sm ${
                    isActive
                      ? 'text-[#1C1E1A] font-semibold border-b-2 border-[#9B907B]'
                      : 'text-[#6E6B63] hover:text-[#1C1E1A] font-normal'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Botón WhatsApp a la derecha */}
          <div className="hidden sm:flex items-center">
            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wider font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 rounded-full transition-all duration-200 shadow-2xs hover:shadow-xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Botón menú mobile */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-emerald-700 hover:text-emerald-800"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#4A4740] hover:text-[#1C1E1A] focus:outline-none"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FDFCFA] border-b border-[#E8E4DC] px-4 pt-2 pb-6 space-y-1 animate-fadeIn">
          {navItems.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => handleNavClick(item.route)}
                className={`block w-full text-left px-4 py-3 text-base transition-colors rounded ${
                  isActive
                    ? 'bg-[#EFECE6]/60 text-[#1C1E1A] font-semibold'
                    : 'text-[#6E6B63] hover:bg-[#F4F1EA] hover:text-[#1C1E1A]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 border-t border-[#E8E4DC] px-4">
            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-medium text-white bg-[#525B44] hover:bg-[#434b37] rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
