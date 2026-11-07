import React from 'react';
import { MapPin, Mail, Phone, MessageCircle, ExternalLink } from 'lucide-react';
import { useNavigation, type Route } from '../context/NavigationContext';

export const Footer: React.FC = () => {
  const { navigate } = useNavigation();

  const navItems: { route: Route; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'nosotros', label: 'Nosotros' },
    { route: 'productos', label: 'Productos' },
    { route: 'turismo', label: 'Turismo' },
    { route: 'contacto', label: 'Contacto' },
  ];

  return (
    <footer className="bg-[#5F6450] text-[#FEF6E9] border-t border-[#4A4E3E] pt-12 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Logotipo Moluá blanco centrado fiel a la franja inferior de la referencia */}
        <div className="flex flex-col items-center justify-center pb-8 border-b border-white/20">
          <button
            onClick={() => navigate('home')}
            className="cursor-pointer focus:outline-none transition-transform hover:scale-[1.02]"
            aria-label="Ir al inicio"
          >
            <img
              src="/brand/molua-logo-white-hd.png"
              alt="Olivícola Moluá"
              className="h-14 sm:h-16 w-auto drop-shadow-xs"
            />
          </button>
          <span className="text-xs uppercase tracking-widest text-[#EFE7D8]/80 font-mono mt-2 font-light">
            ACEITE DE OLIVA VIRGEN EXTRA • LUNLUNTA, MAIPÚ, MENDOZA
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Columna 1: Marca y Filosofía */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-xs uppercase tracking-widest text-[#EFE7D8] font-semibold">
              Olivícola Moluá
            </h5>
            <p className="text-sm text-[#EFE7D8]/90 font-light leading-relaxed">
              Empresa familiar dedicada a la extracción de aceite de oliva virgen extra de alta gama desde el año 2009.
            </p>
            <p className="text-xs text-[#EFE7D8] font-serif italic">
              «Los esperamos con mucho gusto.» — Vanina y Pablo
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="text-xs uppercase tracking-widest text-[#EFE7D8] font-semibold">
              Navegación
            </h5>
            <ul className="space-y-2 text-sm text-[#EFE7D8]/90">
              {navItems.map((item) => (
                <li key={item.route}>
                  <button
                    onClick={() => navigate(item.route)}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3: Ubicación y Contacto directo */}
          <div className="md:col-span-5 space-y-3 text-xs text-[#EFE7D8]/90">
            <h5 className="text-xs uppercase tracking-widest text-[#EFE7D8] font-semibold">
              Contacto & Finca
            </h5>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#EFE7D8] shrink-0 mt-0.5" />
              <span>La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#EFE7D8] shrink-0" />
              <a href="mailto:aceitemolua@gmail.com" className="hover:text-white underline decoration-white/40">
                aceitemolua@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#EFE7D8] shrink-0" />
              <a href="tel:+5492616811168" className="hover:text-white">
                +54 (0261) 156811168
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
              <a
                href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#EFE7D8] hover:text-white font-medium"
              >
                +54 (0261) 156811168 (WhatsApp)
              </a>
            </div>

            <div className="flex items-center gap-4 pt-3">
              <a
                href="https://www.instagram.com/aceitemolua/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#EFE7D8] hover:text-white transition-colors"
              >
                <span>Instagram @aceitemolua</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-white/40">•</span>
              <a
                href="https://www.tripadvisor.es/Attraction_Review-g12192381-d15279065-Reviews-Olivicola_Molua-Lunlunta_Province_of_Mendoza_Cuyo.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-[#EFE7D8] hover:text-white transition-colors"
              >
                <span>TripAdvisor</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior de copyright */}
        <div className="pt-8 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#EFE7D8]/80">
          <p>© 2026 Olivícola Moluá. Todos los derechos reservados.</p>
          <p className="tracking-wide">Lunlunta, Maipú, Mendoza, Argentina</p>
        </div>
      </div>
    </footer>
  );
};
