import { useState } from 'react';
import { Award, ChevronRight, Eye, Download, MessageCircle, LayoutGrid, List } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';
import type { ProductItem } from '../data/moluaContent';
import { ProductModal } from './ProductModal';

export const ProductsCatalog: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'aove' | 'saborizado'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'index'>('grid');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = MOLUA_DATA.products.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="productos" className="py-24 md:py-36 bg-[#EFECE6]/30 relative paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] uppercase block mb-3 font-semibold">
            [ CATÁLOGO DE TERROIR ]
          </span>
          <h2 className="text-4xl sm:text-6xl font-serif text-[#1C1E1A] leading-[1.1] mb-6">
            Nuestros Aceites de Oliva Virgen Extra y Saborizados
          </h2>
          <p className="text-lg sm:text-xl text-[#595751] font-light leading-relaxed">
            Elaborados exclusivamente a partir de la molienda temprana de aceitunas recolectadas manualmente en su óptimo estado de madurez y procesadas inmediatamente en frío.
          </p>
        </div>

        {/* Category Header Banners (Photos 007 & 008 as specified in doc) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Box 1: Aceite de Oliva Virgen Extra (Foto 007) */}
          <div
            onClick={() => setFilter('aove')}
            className={`group relative overflow-hidden rounded-3xl border cursor-pointer transition-all duration-300 min-h-[260px] flex items-end p-8 ${
              filter === 'aove'
                ? 'border-[#9B907B] ring-2 ring-[#9B907B]/50 shadow-lg'
                : 'border-[#9B907B]/25 hover:border-[#9B907B]/60'
            }`}
          >
            <img
              src="/images/products/cat-aove.webp"
              alt="Línea Aceite de Oliva Virgen Extra Moluá"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/90 via-[#141712]/40 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-1 font-semibold">
                [ CUADRO FOTO 07 • LÍNEA VIRGEN EXTRA ]
              </span>
              <h3 className="text-3xl font-serif font-bold text-white mb-2">
                Aceite de Oliva Virgen Extra
              </h3>
              <p className="text-sm sm:text-base text-white/85 font-light max-w-md mb-4 leading-relaxed">
                Corte Único con sello IG Mendoza, varietales 100% Arauco y 100% Nevadillo, y Bag in Box 3L.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-mono text-[#C5A059] uppercase tracking-wider font-semibold group-hover:translate-x-1 transition-transform">
                Ver variedad Virgen Extra <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Box 2: Saborizados (Foto 008) */}
          <div
            onClick={() => setFilter('saborizado')}
            className={`group relative overflow-hidden rounded-3xl border cursor-pointer transition-all duration-300 min-h-[260px] flex items-end p-8 ${
              filter === 'saborizado'
                ? 'border-[#9B907B] ring-2 ring-[#9B907B]/50 shadow-lg'
                : 'border-[#9B907B]/25 hover:border-[#9B907B]/60'
            }`}
          >
            <img
              src="/images/products/cat-saborizados.webp"
              alt="Línea Aceites Saborizados Moluá"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#141712]/90 via-[#141712]/40 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-xs font-mono tracking-widest text-[#C5A059] uppercase block mb-1 font-semibold">
                [ CUADRO FOTO 08 • LÍNEA SABORIZADOS ]
              </span>
              <h3 className="text-3xl font-serif font-bold text-white mb-2">
                Aceites Saborizados
              </h3>
              <p className="text-sm sm:text-base text-white/85 font-light max-w-md mb-4 leading-relaxed">
                Molienda directa y maceración de aromáticas frescas: Albahaca, Limón y Finas Hierbas.
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-mono text-[#C5A059] uppercase tracking-wider font-semibold group-hover:translate-x-1 transition-transform">
                Ver variedad Saborizados <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

        {/* View Mode & Filter Controls (High-contrast, Minimalist) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-14 pb-6 border-b border-[#9B907B]/20">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-full text-sm font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer font-semibold ${
                filter === 'all'
                  ? 'bg-[#141712] text-[#F8F7F3] shadow-md'
                  : 'bg-[#F8F7F3] text-[#706E66] border border-[#9B907B]/30 hover:bg-[#9B907B]/10 hover:text-[#1C1E1A]'
              }`}
            >
              Todos los Productos ({MOLUA_DATA.products.length})
            </button>
            <button
              onClick={() => setFilter('aove')}
              className={`px-6 py-3 rounded-full text-sm font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer font-semibold ${
                filter === 'aove'
                  ? 'bg-[#141712] text-[#F8F7F3] shadow-md'
                  : 'bg-[#F8F7F3] text-[#706E66] border border-[#9B907B]/30 hover:bg-[#9B907B]/10 hover:text-[#1C1E1A]'
              }`}
            >
              Virgen Extra (AOVE)
            </button>
            <button
              onClick={() => setFilter('saborizado')}
              className={`px-6 py-3 rounded-full text-sm font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer font-semibold ${
                filter === 'saborizado'
                  ? 'bg-[#141712] text-[#F8F7F3] shadow-md'
                  : 'bg-[#F8F7F3] text-[#706E66] border border-[#9B907B]/30 hover:bg-[#9B907B]/10 hover:text-[#1C1E1A]'
              }`}
            >
              Aceites Saborizados
            </button>
          </div>

          {/* Dual-Mode View Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-[#EFECE6] border border-[#9B907B]/30">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[#141712] text-white shadow-sm'
                  : 'text-[#706E66] hover:text-[#1C1E1A]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Grilla</span>
            </button>
            <button
              onClick={() => setViewMode('index')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                viewMode === 'index'
                  ? 'bg-[#141712] text-white shadow-sm'
                  : 'text-[#706E66] hover:text-[#1C1E1A]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>Índice</span>
            </button>
          </div>
        </div>

        {/* View Mode 1: Grilla Monumental */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-3xl bg-[#F8F7F3] border border-[#9B907B]/20 p-8 shadow-sm hover:shadow-2xl transition-all duration-500 hover:border-[#9B907B]/60"
              >
                <div>
                  {/* Top Badges */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono tracking-wider px-3.5 py-1.5 rounded-full bg-[#9B907B]/15 text-[#9B907B] uppercase font-bold">
                      {product.badge}
                    </span>
                    {product.hasIGMendoza && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#C5A059] bg-[#141712] px-3.5 py-1.5 rounded-full">
                        <Award className="w-3.5 h-3.5" />
                        IG MENDOZA
                      </span>
                    )}
                  </div>

                  {/* Product Bottle Visual (Big, High-Res, Monumental) */}
                  <div
                    onClick={() => setSelectedProduct(product)}
                    className="cursor-pointer relative h-[380px] sm:h-[440px] w-full flex items-center justify-center py-6 bg-gradient-to-b from-[#EFECE6]/50 to-transparent rounded-2xl mb-8 overflow-hidden"
                  >
                    <img
                      src={product.imageHD || product.image}
                      alt={product.name}
                      className="h-full w-auto object-contain filter drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#141712]/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-5 py-2.5 rounded-full bg-[#141712]/90 text-[#F8F7F3] text-sm font-mono tracking-wider flex items-center gap-2 font-semibold shadow-lg">
                        <Eye className="w-4 h-4 text-[#C5A059]" />
                        Ver Ficha de Cata
                      </span>
                    </div>
                  </div>

                  {/* Content (Legible, Large, Beautiful) */}
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1E1A] mb-3 group-hover:text-[#9B907B] transition-colors leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-base text-[#595751] font-light leading-relaxed mb-6">
                    {product.shortDesc}
                  </p>

                  {/* Presentation metadata */}
                  <div className="py-3 px-4 rounded-xl bg-[#EFECE6]/70 border border-[#9B907B]/20 mb-8 text-xs sm:text-sm font-mono text-[#1C1E1A]">
                    <span className="text-[#706E66] block mb-0.5 uppercase tracking-wider font-semibold">Formato:</span>
                    <span className="font-bold">{product.presentation}</span>
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="space-y-3 border-t border-[#9B907B]/20 pt-6">
                  <button
                    onClick={() => setSelectedProduct(product)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#141712] text-[#F8F7F3] font-mono text-sm tracking-wider uppercase hover:bg-[#9B907B] transition-colors cursor-pointer font-semibold shadow-sm"
                  >
                    <Eye className="w-4 h-4 text-[#C5A059]" />
                    Ficha de Cata Completa
                  </button>

                  <div className="flex gap-3">
                    <a
                      href={product.pdfDoc}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#EFECE6] text-[#1C1E1A] border border-[#9B907B]/30 font-mono text-xs tracking-wider uppercase hover:bg-[#9B907B]/20 transition-colors font-semibold"
                    >
                      <Download className="w-4 h-4 text-[#706E66]" />
                      PDF Oficial
                    </a>
                    <a
                      href={`https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por%20${encodeURIComponent(product.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-4 py-3 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-colors font-semibold"
                      title="Consultar por WhatsApp"
                    >
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* View Mode 2: Modo Índice Editorial Suizo (Inspired by Porto Rocha & Blond) */
          <div className="divide-y divide-[#9B907B]/20 rounded-3xl bg-[#F8F7F3] border border-[#9B907B]/25 overflow-hidden shadow-sm">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="group p-6 sm:p-8 hover:bg-[#EFECE6]/60 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-6 cursor-pointer"
              >
                <div className="flex items-center gap-6">
                  <span className="text-sm font-mono text-[#9B907B] font-bold">
                    [{String(idx + 1).padStart(2, '0')}]
                  </span>
                  <div className="w-16 h-20 shrink-0 flex items-center justify-center bg-[#EFECE6]/50 rounded-lg p-2">
                    <img
                      src={product.imageHD || product.image}
                      alt={product.name}
                      className="max-h-full w-auto object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-mono text-[#706E66] uppercase tracking-wider font-semibold">
                        {product.categoryLabel}
                      </span>
                      {product.hasIGMendoza && (
                        <span className="text-xs font-mono text-[#C5A059] font-bold">
                          • IG MENDOZA
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-[#1C1E1A] group-hover:text-[#9B907B] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-[#595751] font-light max-w-xl mt-1 line-clamp-1">
                      {product.shortDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0 justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-[#9B907B]/15">
                  <div className="text-right hidden sm:block">
                    <span className="text-xs font-mono text-[#706E66] block uppercase tracking-wider">Presentación</span>
                    <span className="text-xs font-mono font-bold text-[#1C1E1A]">{product.presentation}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProduct(product);
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141712] text-white text-xs font-mono uppercase tracking-wider font-semibold hover:bg-[#9B907B] transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
                    Ver Cata
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tasting Modal Drawer */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};
