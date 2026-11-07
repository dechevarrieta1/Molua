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

const AppContent: React.FC = () => {
  const { currentRoute } = useNavigation();

  return (
    <div className="min-h-screen bg-[#FEF6E9] text-[#1E201C] flex flex-col font-light selection:bg-[#3489C2]/20 selection:text-[#1E201C]">
      <Toaster richColors position="top-right" />
      <Header />
      <main className="flex-1 min-h-[70vh]">
        {currentRoute === 'home' && <HomePage />}
        {currentRoute === 'nosotros' && <NosotrosPage />}
        {currentRoute === 'productos' && <ProductosPage />}
        {currentRoute === 'turismo' && <TurismoPage />}
        {currentRoute === 'contacto' && <ContactoPage />}
      </main>
      {/* El footer solo se muestra en la página Home */}
      {currentRoute === 'home' && <Footer />}
    </div>
  );
};

export function App() {
  return (
    <NavigationProvider>
      <AppContent />
    </NavigationProvider>
  );
}

export default App;
