import React, { useState, useRef } from 'react';
import {
  ChevronDown,
  ChevronUp,
  FileText,
  Download,
  Check,
  MapPin,
  Mail,
  Phone,
  MessageCircle,
  X,
  ArrowRight,
  ArrowUp,
  Sparkles,
} from 'lucide-react';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface TastingNotes {
  color: string;
  aroma: string;
  sabor: string;
  maridaje: string;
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
      sabor: 'Equilibrado frutado, amargo y picante de intensidad media. Se caracteriza por sus notas de almendra verde y pimienta negra en el cierre.',
      maridaje: 'Combina a la perfección con verduras asadas, pastas frescas, arroces, setas y carnes blancas o rojas.'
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
      sabor: 'Frutado a aceituna intenso con notas herbáceas. Amargo y picante intenso. Muy complejo con notas verdes a pasto recién cortado, hoja de tomate y almendra fresca al final.',
      maridaje: 'Carnes a la parrilla, carnes de caza, quesos maduros y curados, ensaladas amargas de carácter.'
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
      sabor: 'Caracterizado por las notas de almendra verde, alcaucil, hoja de tomate y notas frescas de manzana verde.',
      maridaje: 'Ensaladas mixtas, pizzas al horno de barro, pastas secas, tostadas de masa madre y tabla de embutidos.'
    }
  },
  {
    id: 'bag-in-box',
    name: 'Moluá Bag in Box – Frutado medio',
    image: '/images/products/Caja de aceite de oliva Moluá.png',
    hasIGMendoza: false,
    desc: 'Cada año realizamos un corte de nuestros aceites para obtener este aceite de oliva virgen extra de intensidad media. Debido a la cosecha de aceitunas en su punto óptimo de maduración, el envero, y sumado a su inmediata molienda obtenemos de frutado fresco y herbáceo, con notas de amargor y picante equilibrados. El envase bag in box proporciona una óptima conservación debido a la barrera anti oxígeno de la bolsa contenedora y de la ausencia de luz debido a la caja. Además el aceite de oliva permanece al vacío durante todo su consumo.',
    presentation: 'Bag in box de 3 litros (caja de 4x3 litros)',
    pdfUrl: '/docs/ficha-tecnica-bag-in-box.pdf',
    tastingNotes: {
      color: 'Amarillo dorado con intensos reflejos verdes.',
      aroma: 'En nariz tiene un frutado medio complejo y elegante. Presenta una sensación que recuerda a la almendra fresca, cáscara de banana y hoja de tomate.',
      sabor: 'Frutado complejo con aromas a hierbas recién cortadas y frutos secos. Amargos y picantes decididos muy bien expresados y equilibrados.',
      maridaje: 'Cocina diaria de excelencia, salteados de vegetales, pastas, ensaladas y frituras de alta gastronomía.'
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
      sabor: 'Su sabor recuerda a la hoja de albahaca fresca, que junto con el amargor y picante medio del aceite recuerda a la salsa pesto.',
      maridaje: 'Pastas al dente, burratas, caprese, sopas frías, arroces y bruschettas.'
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
      sabor: 'Amargo y picante de intensidad media. En boca presenta sensación de frescor a frutado de aceituna con sabor que recuerda al aroma de cítricos frescos.',
      maridaje: 'Ensaladas verdes, carpaccios, pescados a la plancha, pechugas de ave y recetas de pastelería.'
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
      sabor: 'Amargo y picante de intensidad media. En boca presenta frutado de aceituna fresca combinado con la frescura de la selección de aromáticas que lo componen. Armónico y persistente.',
      maridaje: 'Arroces de campo, guisados, pizzas a la leña, pescados al horno y carnes asadas.'
    }
  }
];

export const ProductosPage: React.FC = () => {
  // Estado para la categoría abierta: 'aove' | 'saborizados' | null
  const [activeCategory, setActiveCategory] = useState<'aove' | 'saborizados' | null>(null);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  const catalogSectionRef = useRef<HTMLDivElement | null>(null);
  const topCategoriesRef = useRef<HTMLDivElement | null>(null);

  useLockBodyScroll(Boolean(selectedProductModal), () => setSelectedProductModal(null));

  const scrollToCatalog = () => {
    setTimeout(() => {
      catalogSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 90);
  };

  const scrollToTopCategories = () => {
    topCategoriesRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleSelectCategory = (cat: 'aove' | 'saborizados') => {
    setActiveCategory(cat);
    scrollToCatalog();
  };

  const handleToggleButton = (e: React.MouseEvent, cat: 'aove' | 'saborizados') => {
    e.stopPropagation();
    if (activeCategory === cat) {
      setActiveCategory(null);
    } else {
      setActiveCategory(cat);
      scrollToCatalog();
    }
  };

  return (
    <div className="bg-[#FEF6E9] text-[#1E201C] min-h-screen py-12 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Encabezado con estilo de referencia */}
        <div
          ref={topCategoriesRef}
          className="scroll-mt-24 border-b border-[#3489C2]/20 pb-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-10 sm:h-12 bg-[#3489C2] block" />
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1E201C] font-semibold tracking-wider uppercase">
              PRODUCTOS
            </h1>
          </div>

          {/* Indicador guía para orientar al usuario */}
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF5EB] border border-[#3489C2]/30 text-xs text-[#1E201C] shadow-2xs self-start sm:self-auto">
            <Sparkles className="w-3.5 h-3.5 text-[#3489C2] shrink-0" />
            <span>
              {activeCategory === null
                ? 'Tocá una categoría abajo para ver sus variedades'
                : activeCategory === 'aove'
                ? 'Viendo: Línea Virgen Extra (4 variedades)'
                : 'Viendo: Línea Saborizados (3 variedades)'}
            </span>
            {activeCategory !== null && (
              <button
                onClick={scrollToCatalog}
                className="ml-1 text-[#3489C2] font-semibold underline cursor-pointer hover:text-[#2B73A4]"
              >
                Ir al listado ↓
              </button>
            )}
          </div>
        </div>

        {/* ============================================================== */}
        {/* LOS DOS BOTONES / CUADROS PRINCIPALES                         */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Cuadro 1: Aceite de Oliva virgen extra */}
          <div
            onClick={() => handleSelectCategory('aove')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectCategory('aove');
              }
            }}
            className={`group rounded-lg overflow-hidden border transition-all duration-300 bg-[#FAF5EB] cursor-pointer ${
              activeCategory === 'aove'
                ? 'border-[#3489C2] ring-2 ring-[#3489C2]/30 shadow-md'
                : 'border-[#E8DEC8] hover:border-[#3489C2]/60 shadow-xs hover:shadow-md'
            }`}
          >
            <div className="relative aspect-16/10 overflow-hidden bg-[#FEF6E9]">
              <img
                src="/images/products/cat-aove.webp"
                srcSet="/images/products/cat-aove.webp 1x, /images/products/cat-aove.webp 2x"
                alt="Aceite de Oliva Virgen Extra Moluá"
                decoding="sync"
                className="w-full h-full object-cover sm:transition-transform sm:duration-500 sm:group-hover:scale-103"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-xs text-white text-[11px] font-mono tracking-wider uppercase font-semibold">
                4 Variedades
              </div>
              {activeCategory === 'aove' && (
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#3489C2] text-white text-[11px] font-mono tracking-wider uppercase font-semibold shadow-sm">
                  Seleccionado ✓
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal group-hover:text-[#3489C2] transition-colors">
                  Aceite de Oliva virgen extra
                </h3>
                <p className="text-xs text-[#6B685F] mt-1 font-light">
                  Corte Único IG Mendoza, Arauco, Nevadillo y Bag in Box 3L
                </p>
              </div>

              <button
                onClick={(e) => handleToggleButton(e, 'aove')}
                className="px-5 py-2.5 text-xs tracking-wider uppercase font-semibold rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs bg-[#3489C2] text-white hover:bg-[#2B73A4]"
              >
                <span>{activeCategory === 'aove' ? 'Ocultar' : 'Ver productos'}</span>
                {activeCategory === 'aove' ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4 animate-bounce" />
                )}
              </button>
            </div>
          </div>

          {/* Cuadro 2: Saborizados */}
          <div
            onClick={() => handleSelectCategory('saborizados')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelectCategory('saborizados');
              }
            }}
            className={`group rounded-lg overflow-hidden border transition-all duration-300 bg-[#FAF5EB] cursor-pointer ${
              activeCategory === 'saborizados'
                ? 'border-[#3489C2] ring-2 ring-[#3489C2]/30 shadow-md'
                : 'border-[#E8DEC8] hover:border-[#3489C2]/60 shadow-xs hover:shadow-md'
            }`}
          >
            <div className="relative aspect-16/10 overflow-hidden bg-[#FEF6E9]">
              <img
                src="/images/products/cat-saborizados.webp"
                srcSet="/images/products/cat-saborizados.webp 1x, /images/products/cat-saborizados.webp 2x"
                alt="Aceites Saborizados Moluá — Molienda Directa"
                decoding="sync"
                className="w-full h-full object-cover sm:transition-transform sm:duration-500 sm:group-hover:scale-103"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/65 backdrop-blur-xs text-white text-[11px] font-mono tracking-wider uppercase font-semibold">
                3 Variedades
              </div>
              {activeCategory === 'saborizados' && (
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#3489C2] text-white text-[11px] font-mono tracking-wider uppercase font-semibold shadow-sm">
                  Seleccionado ✓
                </div>
              )}
            </div>
            <div className="p-6 sm:p-8 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-[#1E201C] font-normal group-hover:text-[#3489C2] transition-colors">
                  Saborizados
                </h3>
                <p className="text-xs text-[#6B685F] mt-1 font-light">
                  Albahaca, Limón y Finas Hierbas en botellas de 250 ml
                </p>
              </div>

              <button
                onClick={(e) => handleToggleButton(e, 'saborizados')}
                className="px-5 py-2.5 text-xs tracking-wider uppercase font-semibold rounded-sm transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 shadow-xs bg-[#3489C2] text-white hover:bg-[#2B73A4]"
              >
                <span>{activeCategory === 'saborizados' ? 'Ocultar' : 'Ver productos'}</span>
                {activeCategory === 'saborizados' ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4 animate-bounce" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Ancla de desplazamiento automático para que el usuario nunca se pierda */}
        <div ref={catalogSectionRef} className="scroll-mt-24">
          {/* Barra de navegación rápida entre categorías cuando hay una abierta */}
          {activeCategory !== null && (
            <div className="sticky top-20 z-30 -mx-4 px-4 sm:mx-0 sm:px-0 py-3 bg-[#FEF6E9]/95 backdrop-blur-md border-y border-[#3489C2]/25 mb-8 flex flex-wrap items-center justify-between gap-3 shadow-xs">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#5F6450] hidden sm:inline mr-1">
                  Línea activa:
                </span>
                <button
                  onClick={() => handleSelectCategory('aove')}
                  className={`px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    activeCategory === 'aove'
                      ? 'bg-[#3489C2] text-white shadow-xs'
                      : 'bg-[#FAF5EB] text-[#1E201C] border border-[#E8DEC8] hover:border-[#3489C2]'
                  }`}
                >
                  Virgen Extra (4)
                </button>
                <button
                  onClick={() => handleSelectCategory('saborizados')}
                  className={`px-3.5 py-2 rounded-sm text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    activeCategory === 'saborizados'
                      ? 'bg-[#3489C2] text-white shadow-xs'
                      : 'bg-[#FAF5EB] text-[#1E201C] border border-[#E8DEC8] hover:border-[#3489C2]'
                  }`}
                >
                  Saborizados (3)
                </button>
              </div>

              <button
                onClick={scrollToTopCategories}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-[#3489C2] hover:text-[#1E201C] font-semibold cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Categorías</span>
              </button>
            </div>
          )}

          {/* ============================================================== */}
          {/* DESPLEGABLE: ACEITE DE OLIVA VIRGEN EXTRA                     */}
          {/* ============================================================== */}
          {activeCategory === 'aove' && (
            <section className="pt-2 pb-12 space-y-10 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-[#3489C2] block" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#3489C2] font-mono">
                      LÍNEA VIRGEN EXTRA • 4 PRODUCTOS
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1C1E1A] font-normal mt-0.5">
                      Aceites de Oliva Virgen Extra
                    </h2>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {AOVE_PRODUCTS.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-[#FAF5EB] rounded-lg border border-[#E8DEC8] p-5 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs hover:border-[#3489C2]/50 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="relative h-96 sm:h-[420px] rounded-md overflow-hidden bg-white border border-[#E8DEC8] flex items-center justify-center">
                        <img
                          src={prod.image}
                          srcSet={`${prod.image} 1x, ${prod.image} 2x`}
                          alt={prod.name}
                          decoding="sync"
                          className="max-h-full max-w-full w-auto h-full object-contain p-2 sm:p-3"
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

              {/* Tarjeta guía al final de Virgen Extra para pasar directo a Saborizados */}
              <div className="mt-10 p-6 sm:p-8 rounded-lg bg-[#FAF5EB] border border-[#3489C2]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#3489C2] font-semibold block mb-1">
                    SIGUIENTE CATEGORÍA DEL CATÁLOGO
                  </span>
                  <h4 className="font-display text-xl sm:text-2xl text-[#1E201C]">
                    ¿Querés conocer nuestra línea de Aceites Saborizados?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B685F] font-light mt-1">
                    Descubrí nuestras variedades de Albahaca, Limón y Finas Hierbas elaboradas por molienda directa y maceración.
                  </p>
                </div>
                <button
                  onClick={() => handleSelectCategory('saborizados')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <span>Ver Saborizados (3)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          )}

          {/* ============================================================== */}
          {/* DESPLEGABLE: SABORIZADOS                                      */}
          {/* ============================================================== */}
          {activeCategory === 'saborizados' && (
            <section className="pt-2 pb-12 space-y-10 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-[#3489C2] block" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-widest text-[#3489C2] font-mono">
                      LÍNEA ESPECIALIDADES • 3 PRODUCTOS
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl text-[#1E201C] font-normal mt-0.5">
                      Aceites Saborizados
                    </h2>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {SABORIZADOS_PRODUCTS.map((prod) => (
                  <div
                    key={prod.id}
                    className="bg-[#FAF5EB] rounded-lg border border-[#E8DEC8] p-5 sm:p-6 flex flex-col justify-between space-y-5 shadow-xs hover:border-[#3489C2]/50 transition-colors"
                  >
                    <div className="space-y-4">
                      <div className="relative h-96 sm:h-[400px] rounded-md overflow-hidden bg-white border border-[#E8DEC8] flex items-center justify-center">
                        <img
                          src={prod.image}
                          srcSet={`${prod.image} 1x, ${prod.image} 2x`}
                          alt={prod.name}
                          decoding="sync"
                          className="max-h-full max-w-full w-auto h-full object-contain p-2 sm:p-3"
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

              {/* Tarjeta guía al final de Saborizados para pasar directo a Virgen Extra */}
              <div className="mt-10 p-6 sm:p-8 rounded-lg bg-[#FAF5EB] border border-[#3489C2]/35 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#3489C2] font-semibold block mb-1">
                    OTRA CATEGORÍA DEL CATÁLOGO
                  </span>
                  <h4 className="font-display text-xl sm:text-2xl text-[#1E201C]">
                    ¿Querés explorar nuestros Aceites de Oliva Virgen Extra?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#6B685F] font-light mt-1">
                    Conocé nuestro Corte Único con sello IG Mendoza, varietales Arauco y Nevadillo, y Bag in Box 3 Litros.
                  </p>
                </div>
                <button
                  onClick={() => handleSelectCategory('aove')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <span>Ver Virgen Extra (4)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </section>
          )}
        </div>

        {/* ============================================================== */}
        {/* BLOQUE DE CONTACTO AL PIE                                      */}
        {/* ============================================================== */}
        <div className="pt-8 border-t border-[#3489C2]/20 space-y-4">
          <a
            href="https://www.google.com/maps/place/Molu%C3%A1/@-33.0497306,-68.8139908,17z/data=!3m1!4b1!4m6!3m5!1s0x967e747f8b5995a3:0xc5a56ca1c08acb0b!8m2!3d-33.0497306!4d-68.8139908!16s%2Fg%2F11w7_f_wpx?entry=ttu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-start gap-3 text-sm text-[#4A4740] hover:text-[#1E201C] transition-colors group"
            title="Ver ubicación exacta en Google Maps"
          >
            <MapPin className="w-5 h-5 text-[#3489C2] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
            <span className="group-hover:underline decoration-[#3489C2]/40">
              La Falda 188 (a 150m de Franklin Villanueva) - Lunlunta - Maipú - Mendoza - Argentina
            </span>
          </a>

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
              className="absolute top-4 right-4 p-2 text-[#6B685F] hover:text-[#1E201C] transition-colors cursor-pointer z-10"
              aria-label="Cerrar ficha"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full h-80 sm:h-96 bg-white flex items-center justify-center rounded-md border border-[#E8DEC8]">
              <img
                src={selectedProductModal.image}
                srcSet={`${selectedProductModal.image} 1x, ${selectedProductModal.image} 2x`}
                alt={selectedProductModal.name}
                decoding="sync"
                className="max-h-full max-w-full w-auto h-full object-contain p-3"
              />
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#5F6450] font-semibold font-mono">
                FICHA TÉCNICA OFICIAL
              </span>
              <h3 className="font-display text-2xl text-[#1E201C] font-normal mt-1">
                {selectedProductModal.name}
              </h3>
            </div>

            {/* Especificaciones y Notas de Cata */}
            <div className="space-y-4 pt-4 border-t border-[#E8DEC8]">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1E201C] font-mono">
                ESPECIFICACIONES Y NOTAS DE CATA
              </h4>

              <div className="space-y-3 text-sm text-[#3A3832]">
                <div>
                  <span className="font-semibold text-[#1E201C]">Presentación: </span>
                  <span className="font-light">{selectedProductModal.presentation}</span>
                </div>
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
                <div>
                  <span className="font-semibold text-[#1E201C]">Maridaje: </span>
                  <span className="font-light">{selectedProductModal.tastingNotes.maridaje}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8DEC8] flex items-center justify-between gap-4">
              {selectedProductModal.pdfUrl && (
                <a
                  href={selectedProductModal.pdfUrl}
                  download
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors shadow-xs"
                >
                  <Download className="w-4 h-4" />
                  <span>Descargar PDF</span>
                </a>
              )}

              <button
                onClick={() => setSelectedProductModal(null)}
                className="px-6 py-2.5 text-xs tracking-wider uppercase font-semibold text-white bg-[#3489C2] hover:bg-[#2B73A4] rounded-sm transition-colors cursor-pointer ml-auto shadow-xs"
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
