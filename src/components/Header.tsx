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
    <header className="sticky top-0 z-50 bg-[#3489C2] border-b border-[#2B73A4] shadow-sm transition-all">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo a la izquierda en blanco fiel al diseño de referencia */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center focus:outline-none cursor-pointer group"
            aria-label="Olivícola Moluá — Inicio"
          >
            <img
              src="/brand/molua-logo-white-hd.png"
              alt="Olivícola Moluá"
              className="h-11 sm:h-13 w-auto transition-transform duration-200 group-hover:scale-[1.02] drop-shadow-xs"
            />
          </button>

          {/* Menú de navegación desktop con separadores de barra vertical | exactos */}
          <nav className="hidden md:flex items-center">
            {navItems.map((item, index) => {
              const isActive = currentRoute === item.route;
              return (
                <React.Fragment key={item.route}>
                  {index > 0 && (
                    <span className="text-white/40 text-sm font-light select-none px-1 lg:px-2">
                      |
                    </span>
                  )}
                  <button
                    onClick={() => handleNavClick(item.route)}
                    className={`px-3 py-2 text-xs lg:text-sm uppercase tracking-wider transition-all cursor-pointer relative ${
                      isActive
                        ? 'text-white font-bold'
                        : 'text-white/85 hover:text-white font-medium'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-white rounded-full" />
                    )}
                  </button>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Botón WhatsApp a la derecha */}
          <div className="hidden sm:flex items-center">
            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-semibold text-[#1E5C85] bg-white hover:bg-[#FEF6E9] rounded-full transition-all duration-200 shadow-xs hover:scale-102"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Botón menú mobile */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-white hover:text-white/80"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle className="w-5 h-5 text-white" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white hover:text-white/80 focus:outline-none"
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#276F9F] border-b border-[#1E5C85] px-4 pt-3 pb-6 space-y-1 animate-fadeIn text-white">
          {navItems.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <button
                key={item.route}
                onClick={() => handleNavClick(item.route)}
                className={`block w-full text-left px-4 py-3 text-sm uppercase tracking-wider font-medium transition-colors rounded ${
                  isActive
                    ? 'bg-white/20 text-white font-bold'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 border-t border-white/20 px-4">
            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-2.5 text-xs uppercase tracking-wider font-semibold text-[#1E5C85] bg-white hover:bg-[#FEF6E9] rounded-full transition-colors shadow-xs"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>Contactar por WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
