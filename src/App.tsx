import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Sustentabilidad } from './components/Sustentabilidad';
import { Nosotros } from './components/Nosotros';
import { ProductsCatalog } from './components/ProductsCatalog';
import { VinoRenill } from './components/VinoRenill';
import { Turismo } from './components/Turismo';
import { TerroirMap } from './components/TerroirMap';
import { InstagramFeed } from './components/InstagramFeed';
import { Contacto } from './components/Contacto';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  return (
    <div className="min-h-screen bg-[#F8F7F3] text-[#1C1E1A] selection:bg-[#9B907B]/30 selection:text-[#1C1E1A]">
      <Toaster richColors position="top-right" />
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <Sustentabilidad />
        <Nosotros />
        <ProductsCatalog />
        <VinoRenill />
        <Turismo />
        <TerroirMap />
        <InstagramFeed />
        <Contacto />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
