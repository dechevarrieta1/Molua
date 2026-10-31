import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type Route = 'home' | 'nosotros' | 'productos' | 'turismo' | 'contacto';

interface NavigationContextType {
  currentRoute: Route;
  navigate: (route: Route) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

function getRouteFromPath(pathname: string): Route {
  const clean = pathname.toLowerCase().replace(/^\/es/, '').replace(/\/$/, '') || '/';
  
  if (clean === '' || clean === '/' || clean === '/home') return 'home';
  if (clean.includes('nosotros')) return 'nosotros';
  if (clean.includes('productos') || clean.includes('catalogo')) return 'productos';
  if (clean.includes('turismo') || clean.includes('visitas')) return 'turismo';
  if (clean.includes('contacto')) return 'contacto';
  
  // Also check hash fallback (#/nosotros or #nosotros)
  const hash = window.location.hash.toLowerCase().replace(/^#\/?/, '');
  if (hash === 'nosotros') return 'nosotros';
  if (hash === 'productos') return 'productos';
  if (hash === 'turismo') return 'turismo';
  if (hash === 'contacto') return 'contacto';
  if (hash === 'home' || hash === 'inicio') return 'home';

  return 'home';
}

function getPathForRoute(route: Route): string {
  switch (route) {
    case 'home':
      return '/';
    case 'nosotros':
      return '/nosotros';
    case 'productos':
      return '/productos';
    case 'turismo':
      return '/turismo';
    case 'contacto':
      return '/contacto';
    default:
      return '/';
  }
}

export const NavigationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRoute, setCurrentRoute] = useState<Route>(() => 
    getRouteFromPath(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(getRouteFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: Route) => {
    const path = getPathForRoute(route);
    if (window.location.pathname !== path) {
      window.history.pushState({ route }, '', path);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <NavigationContext.Provider value={{ currentRoute, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = (): NavigationContextType => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
};
