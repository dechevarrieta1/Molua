import React from 'react';
import { Toaster } from 'sonner';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { Header } from './components/Header';
import { HomePage } from './pages/HomePage';
import { NosotrosPage } from './pages/NosotrosPage';
import { ProductosPage } from './pages/ProductosPage';
import { TurismoPage } from './pages/TurismoPage';
import { ContactoPage } from './pages/ContactoPage';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const PageContent: React.FC = () => {
  const { currentRoute } = useNavigation();

  return (
    <main className="min-h-[70vh]">
      {currentRoute === 'home' && <HomePage />}
      {currentRoute === 'nosotros' && <NosotrosPage />}
      {currentRoute === 'productos' && <ProductosPage />}
      {currentRoute === 'turismo' && <TurismoPage />}
      {currentRoute === 'contacto' && <ContactoPage />}
    </main>
  );
};

export function App() {
  return (
    <NavigationProvider>
      <div className="min-h-screen bg-[#FAF9F5] text-[#2C2A26] flex flex-col font-light selection:bg-[#9B907B]/20 selection:text-[#1C1E1A]">
        <Toaster richColors position="top-right" />
        <Header />
        <div className="flex-1">
          <PageContent />
        </div>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </NavigationProvider>
  );
}

export default App;
