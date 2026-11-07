import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, Download, Check, MapPin, Mail, Phone, MessageCircle, X } from 'lucide-react';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface TastingNotes {
  color: string;
  aroma: string;
  sabor: string;
}

interface Product {
  id: string;
  name: string;
  image: string;
  hasIGMendoza?: boolean;
  desc: string;
  presentation: string;
  pdfUrl?: string;
  tastingNotes: TastingNotes;
}

const AOVE_PRODUCTS: Product[] = [
  {
    id: 'corte-unico',
    name: 'Moluá Corte Único',
    image: '/images/products/Aceite corte unico.png',
    hasIGMendoza: true,
    desc: 'Cada año realizamos un corte especial de nuestros aceites varietales Nevadillo, Frantoio y Arauco logrando un blend que combina a la perfección con verduras, pastas, arroces, setas, carnes blancas o rojas. Este blend posee el sello distintivo de calidad de la Indicación geográfica Mendoza.',
    presentation: 'Botella de vidrio 500 ml (caja 6 x 500ml o caja 12 x 500ml)',
    pdfUrl: '/docs/ficha-tecnica-corte-unico.pdf',
    tastingNotes: {
      color: 'Amarillo dorado con reflejos verdes.',
      aroma: 'En nariz presenta un frutado medio con notas herbáceas. Su aroma recuerda al tomate maduro, lechuga y fruta exótica, con notas de cáscara de banana y manzana verde.',
      sabor: 'Equilibrado frutado, amargo y picante de intensidad media. Se caracteriza por sus notas de almendra verde y pimienta negra en el cierre.'
    }
  },
  {
    id: 'arauco',
    name: 'Moluá varietal Arauco',
    image: '/images/products/Aceite Arauco.png',
    hasIGMendoza: false,
    desc: 'Obtenido por molienda directa de aceitunas variedad Arauco en su óptimo estado de madurez. Rico en polifenoles. Su frutado a aceituna intenso con notas herbáceas, amargo y picante lo hace especial para marinar carnes asadas y carnes de caza, para quesos fuertes y ensaladas de carácter.',
    presentation: 'Botella de vidrio 500 ml (caja 6 x 500ml o caja 12x500ml)',
    pdfUrl: '/docs/ficha-tecnica-arauco.pdf',
    tastingNotes: {
      color: 'Límpido e intenso dorado con tonalidad hacia los verdes.',
      aroma: 'Presenta mucha expresión aromática y mucha complejidad de atributos positivos. Característico aroma a alcachofa y planta de tomate. Presenta una sensación que recuerda a la hierba fresca recién cortada y a hoja de olivo fresca.',
      sabor: 'Frutado a aceituna intenso con notas herbáceas. Amargo y picante intenso. Muy complejo con notas verdes a pasto recién cortado, hoja de tomate y almendra fresca al final.'
    }
  },
  {
    id: 'nevadillo',
    name: 'Moluá varietal Nevadillo',
    image: '/images/products/Aceite Nevadillo.png',
    hasIGMendoza: false,
    desc: 'Obtenido por molienda directa de aceitunas variedad Nevadillo en su óptimo estado de madurez. Su frutado complejo con aromas a hierbas recién cortadas y frutos secos, con picante medio lo convierte ideal para ensaladas, pizzas y pastas, exquisito con pan tostado y embutidos.',
    presentation: 'Botella de vidrio 500 ml (caja 6 x 500ml o caja 12x500ml)',
    pdfUrl: '/docs/ficha-tecnica-nevadillo.pdf',
    tastingNotes: {
      color: 'Límpido e intenso dorado con reflejos verdes.',
      aroma: 'En nariz presenta un frutado medio, complejo y elegante, con aroma a hierbas recién cortadas y frutos secos.',
      sabor: 'Caracterizado por las notas de almendra verde, alcaucil, hoja de tomate y notas frescas de manzana verde.'
    }
  },
  {
    id: 'bag-in-box',
    name: 'Moluá Bag in Box – Frutado medio',
    image: '/images/products/Caja de aceite de oliva Moluá.png',
    hasIGMendoza: false,
    desc: 'Cada año realizamos un corte de nuestros aceites para obtener este aceite de oliva virgen extra de intensidad media. Debido a la cosecha de aceitunas en su punto óptimo de maduración, el envero, y sumado a su inmediata molienda obtenemos de frutado fresco y herbáceo, con notas de amargor y picante equilibrados. El envase bag in box proporciona una óptima conservación debido a la barrera anti oxígeno de la bolsa contenedora y de la ausencia de luz debido a la caja. Además el aceite de oliva permanece al vacío durante todo su consumo.',
    presentation: 'Bag in box de 3 litros',
    pdfUrl: '/docs/ficha-tecnica-bag-in-box.pdf',
    tastingNotes: {
      color: 'Amarillo dorado con intensos reflejos verdes.',
      aroma: 'En nariz tiene un frutado medio complejo y elegante. Presenta una sensación que recuerda a la almendra fresca, cáscara de banana y hoja de tomate.',
      sabor: 'Frutado complejo con aromas a hierbas recién cortadas y frutos secos. Amargos y picantes decididos muy bien expresados y equilibrados.'
    }
  }
];

const SABORIZADOS_PRODUCTS: Product[] = [
  {
    id: 'albahaca',
    name: 'Moluá a la Albahaca',
    image: '/images/products/Aceite a la Albahaca.png',
    desc: 'Obtenido por molienda directa de aceitunas y albahaca fresca, obteniéndose un aderezo para pastas, sopas, ensaladas, arroces y quesos.',
    presentation: 'Botella de vidrio 250 ml (caja 12 x 250ml)',
    pdfUrl: '/docs/ficha-tecnica-albahaca.pdf',
    tastingNotes: {
      color: 'Amarillo dorado con reflejos verdes.',
      aroma: 'Combina aromáticamente el aroma de la albahaca fresca y el frutado de aceituna. Presenta una agradable y delicada persistencia.',
      sabor: 'Su sabor recuerda a la hoja de albahaca fresca, que junto con el amargor y picante medio del aceite recuerda a la salsa pesto.'
    }
  },
  {
    id: 'limon',
    name: 'Moluá al Limón',
    image: '/images/products/Aceite al limon.png',
    desc: 'Obtenido por molienda directa de aceitunas y limón, obteniéndose un aderezo para ensaladas verdes, carnes de aves o pescados y repostería.',
    presentation: 'Botella de vidrio 250 ml (caja 12 x 250ml)',
    pdfUrl: '/docs/ficha-tecnica-limon.pdf',
    tastingNotes: {
      color: 'Amarillo dorado con reflejos verdes.',
      aroma: 'Sensación olfativa que recuerda a la cáscara de limón y al frutado fresco y herbáceo de las aceitunas. Es muy aromático y aporta frescura.',
      sabor: 'Amargo y picante de intensidad media. En boca presenta sensación de frescor a frutado de aceituna con sabor que recuerda al aroma de cítricos frescos.'
    }
  },
  {
    id: 'finas-hierbas',
    name: 'Moluá a las Finas hierbas',
    image: '/images/products/Aceite a las finas hierbas.png',
    desc: 'Obtenido por molienda de aceitunas y macerado con una selección de hierbas aromáticas (tomillo, laurel, orégano y romero), obteniéndose un aderezo ideal para enriquecer arroces, salsas, pizzas y todo tipo de carnes, especialmente pescados.',
    presentation: 'Botella de vidrio 250 ml (caja 12 x 250ml)',
    pdfUrl: '/docs/ficha-tecnica-finas-hierbas.pdf',
    tastingNotes: {
      color: 'Amarillo dorado con tonalidades verdes.',
      aroma: 'Sensación olfativa que recuerda a las hierbas frescas de tomillo, laurel, orégano y romero. Es muy aromático y fresco.',
      sabor: 'Amargo y picante de intensidad media. En boca presenta frutado de aceituna fresca combinado con la frescura de la selección de aromáticas que lo componen. Armónico y persistente.'
    }
  }
];

export const ProductosPage: React.FC = () => {
  // Estado para la categoría abierta: 'aove' | 'saborizados' | null
  const [activeCategory, setActiveCategory] = useState<'aove' | 'saborizados' | null>(null);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  useLockBodyScroll(Boolean(selectedProductModal), () => setSelectedProductModal(null));

  const toggleCategory = (cat: 'aove' | 'saborizados') => {
    setActiveCategory((prev) => (prev === cat ? null : cat));
  };

  return (
    <div className="bg-[#FEF6E9] text-[#1E201C] min-h-screen py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado con estilo de referencia */}
        <div className="border-b border-[#3489C2]/20 pb-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-10 sm:h-12 bg-[#3489C2] block" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#5F6450] font-mono block mb-1">
                CATALOGO
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E201C] font-semibold tracking-wider uppercase">
                PRODUCTOS
              </h1>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOS DOS BOTONES / CUADROS PRINCIPALES                         */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cuadro 1: Aceite de Oliva virgen extra */}
          <div
            className={`group rounded-lg overflow-hidden border transition-all duration-300 bg-[#FAF5EB] ${
              activeCategory === 'aove'
                ? 'border-[#3489C2] ring-2 ring-[#3489C2]/30 shadow-md'
                : 'border-[#E8DEC8] hover:border-[#3489C2]/50 shadow-xs'
            }`}
          >
            <div className="aspect-16/10 overflow-hidden bg-[#FEF6E9]">
              <img
                src="/images/products/cat-aove.webp"
                alt="Aceite de Oliva Virgen Extra Moluá"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
            </div>
            <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal">
                  Aceite de Oliva virgen extra
                </h3>
              </div>

              <button
                onClick={() => toggleCategory('aove')}
                className={`px-5 py-2.5 text-xs tracking-wider uppercase font-semibold rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs ${
                  activeCategory === 'aove'
                    ? 'bg-[#3489C2] text-white'
                    : 'bg-[#FEF6E9] text-[#1E201C] hover:bg-white border border-[#E8DEC8]'
                }`}
              >
                <span>{activeCategory === 'aove' ? 'Ocultar' : 'Ver más'}</span>
                {activeCategory === 'aove' ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Cuadro 2: Saborizados */}
          <div
            className={`group rounded-lg overflow-hidden border transition-all duration-300 bg-[#FAF5EB] ${
              activeCategory === 'saborizados'
                ? 'border-[#3489C2] ring-2 ring-[#3489C2]/30 shadow-md'
                : 'border-[#E8DEC8] hover:border-[#3489C2]/50 shadow-xs'
            }`}
          >
            <div className="aspect-16/10 overflow-hidden bg-[#FEF6E9]">
              <img
                src="/images/products/cat-saborizados.webp"
                alt="Aceites Saborizados Moluá — Molienda Directa"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
              />
            </div>
            <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal">
                  Saborizados
                </h3>
              </div>

              <button
                onClick={() => toggleCategory('saborizados')}
                className={`px-5 py-2.5 text-xs tracking-wider uppercase font-semibold rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs ${
                  activeCategory === 'saborizados'
                    ? 'bg-[#3489C2] text-white'
                    : 'bg-[#FEF6E9] text-[#1E201C] hover:bg-white border border-[#E8DEC8]'
                }`}
              >
                <span>{activeCategory === 'saborizados' ? 'Ocultar' : 'Ver más'}</span>
                {activeCategory === 'saborizados' ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* DESPLEGABLE: ACEITE DE OLIVA VIRGEN EXTRA                     */}
        {/* ============================================================== */}
        {activeCategory === 'aove' && (
          <section className="pt-6 pb-12 border-t border-[#E8E4DC] space-y-10 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#9B907B]">
                  LÍNEA VIRGEN EXTRA
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] font-normal mt-1">
                  Aceites de Oliva Virgen Extra
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {AOVE_PRODUCTS.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-[#FAF5EB] rounded-lg border border-[#E8DEC8] p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs hover:border-[#3489C2]/50 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-4/3 rounded-md overflow-hidden bg-white border border-[#E8DEC8]">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-contain p-4"
                      />
                      {prod.hasIGMendoza && (
                        <div className="absolute top-3 left-3 bg-[#5F6450] text-white text-[10px] tracking-wider font-semibold uppercase px-2.5 py-1 rounded-sm shadow-xs flex items-center gap-1 font-mono">
                          <Check className="w-3 h-3 text-[#C5A059]" />
                          <span>IG Mendoza</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal">
                        {prod.name}
                      </h3>
                      <p className="text-sm text-[#4A4740] font-light leading-relaxed mt-2">
                        {prod.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8DEC8] space-y-3">
                    <div className="text-xs text-[#6B685F]">
                      <span className="font-semibold text-[#1E201C]">Presentación:</span> {prod.presentation}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        onClick={() => setSelectedProductModal(prod)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Ficha Técnica</span>
                      </button>

                      {prod.pdfUrl && (
                        <a
                          href={prod.pdfUrl}
                          download
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs text-[#3489C2] hover:text-[#1E201C] font-semibold transition-colors"
                          title="Descargar PDF oficial"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">PDF</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================== */}
        {/* DESPLEGABLE: SABORIZADOS                                      */}
        {/* ============================================================== */}
        {activeCategory === 'saborizados' && (
          <section className="pt-6 pb-12 border-t border-[#3489C2]/20 space-y-10 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#5F6450] font-mono">
                  LÍNEA ESPECIALIDADES
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-[#1E201C] font-normal mt-1">
                  Aceites Saborizados
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SABORIZADOS_PRODUCTS.map((prod) => (
                <div
                  key={prod.id}
                  className="bg-[#FAF5EB] rounded-lg border border-[#E8DEC8] p-6 flex flex-col justify-between space-y-5 shadow-xs hover:border-[#3489C2]/50 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="aspect-4/3 rounded-md overflow-hidden bg-white border border-[#E8DEC8]">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-contain p-4"
                      />
                    </div>

                    <div>
                      <h3 className="font-display text-lg sm:text-xl text-[#1E201C] font-normal">
                        {prod.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#4A4740] font-light leading-relaxed mt-2">
                        {prod.desc}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E8DEC8] space-y-3">
                    <div className="text-xs text-[#6B685F]">
                      <span className="font-semibold text-[#1E201C]">Presentación:</span> {prod.presentation}
                    </div>

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        onClick={() => setSelectedProductModal(prod)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer shadow-xs"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Ficha Técnica</span>
                      </button>

                      {prod.pdfUrl && (
                        <a
                          href={prod.pdfUrl}
                          download
                          className="inline-flex items-center gap-1 px-2.5 py-2 text-xs text-[#3489C2] hover:text-[#1E201C] font-semibold transition-colors"
                          title="Descargar PDF oficial"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ============================================================== */}
        {/* BLOQUE DE CONTACTO AL PIE                                      */}
        {/* ============================================================== */}
        <div className="pt-8 border-t border-[#3489C2]/20 space-y-4">
          <div className="flex items-start gap-3 text-sm text-[#4A4740]">
            <MapPin className="w-5 h-5 text-[#3489C2] shrink-0 mt-0.5" />
            <span>La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#4A4740] pt-2">
            <a
              href="mailto:aceitemolua@gmail.com"
              className="inline-flex items-center gap-2 hover:text-[#1E201C] underline decoration-[#3489C2]/40"
            >
              <Mail className="w-4 h-4 text-[#3489C2]" />
              <span>aceitemolua@gmail.com</span>
            </a>

            <a
              href="tel:+5492616811168"
              className="inline-flex items-center gap-2 hover:text-[#1E201C]"
            >
              <Phone className="w-4 h-4 text-[#3489C2]" />
              <span>+54 (0261) 156811168</span>
            </a>

            <a
              href="https://wa.me/5492616811168?text=Hola%20Molu%C3%A1.%20Me%20gustar%C3%ADa%20comunicarme%20con%20ustedes."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-800 hover:text-emerald-950 font-semibold"
            >
              <MessageCircle className="w-4 h-4 text-[#25D366]" />
              <span>+54 (0261) 156811168 (WhatsApp)</span>
            </a>
          </div>
        </div>
      </div>

      {/* ============================================================== */}
      {/* MODAL DE NOTAS DE CATA / FICHA TÉCNICA                        */}
      {/* ============================================================== */}
      {selectedProductModal && (
        <div
          onClick={() => setSelectedProductModal(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FEF6E9] border border-[#E8DEC8] rounded-lg max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
          >
            <button
              onClick={() => setSelectedProductModal(null)}
              className="absolute top-4 right-4 p-2 text-[#6B685F] hover:text-[#1E201C] transition-colors cursor-pointer"
              aria-label="Cerrar ficha"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full h-56 bg-white flex items-center justify-center rounded-md border border-[#E8DEC8]">
              <img
                src={selectedProductModal.image}
                alt={selectedProductModal.name}
                className="max-h-full max-w-full object-contain p-4"
              />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#5F6450] font-semibold font-mono">
                FICHA TÉCNICA OFICIAL
              </span>
              <h3 className="font-display text-2xl text-[#1E201C] font-normal mt-1">
                {selectedProductModal.name}
              </h3>
              <p className="text-xs text-[#6B685F] mt-1 font-light">
                {selectedProductModal.presentation}
              </p>
            </div>

            {/* Notas de Cata exactas del Anexo */}
            <div className="space-y-4 pt-4 border-t border-[#E8DEC8]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1E201C] font-mono">
                NOTAS DE CATA ORGANOLÉPTICAS
              </h4>

              <div className="space-y-3 text-sm text-[#3A3832]">
                <div>
                  <span className="font-semibold text-[#1E201C]">Color: </span>
                  <span className="font-light">{selectedProductModal.tastingNotes.color}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1E201C]">Aroma: </span>
                  <span className="font-light">{selectedProductModal.tastingNotes.aroma}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#1E201C]">Sabor: </span>
                  <span className="font-light">{selectedProductModal.tastingNotes.sabor}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DEC8] flex items-center justify-between gap-4">
              {selectedProductModal.pdfUrl && (
                <a
                  href={selectedProductModal.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 text-xs tracking-wider uppercase font-semibold text-[#3489C2] hover:text-[#2B73A4] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar PDF</span>
                </a>
              )}

              <button
                onClick={() => setSelectedProductModal(null)}
                className="px-6 py-2.5 text-xs tracking-wider uppercase font-semibold text-white bg-[#5F6450] hover:bg-[#4A4E3E] rounded-sm transition-colors cursor-pointer ml-auto shadow-xs"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
