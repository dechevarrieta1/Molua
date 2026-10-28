import { useState } from 'react';
import { Award, ChevronRight, Eye, Download, MessageCircle } from 'lucide-react';
import { MOLUA_DATA } from '../data/moluaContent';
import type { ProductItem } from '../data/moluaContent';
import { ProductModal } from './ProductModal';

export const ProductsCatalog: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'aove' | 'saborizado'>('all');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = MOLUA_DATA.products.filter((p) => {
    if (filter === 'all') return true;
    return p.category === filter;
  });

  return (
    <section id="productos" className="py-20 md:py-32 bg-[#EFECE6]/30 relative paper-grain">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase block mb-3">
            [ CATÁLOGO DE TERROIR ]
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif text-[#1C1E1A] leading-tight mb-4">
            Nuestros Aceites de Oliva Virgen Extra y Saborizados
          </h2>
          <p className="text-sm sm:text-base text-[#706E66] font-light leading-relaxed">
            Elaborados exclusivamente a partir de la molienda temprana de aceitunas recolectadas manualmente en su óptimo estado de madurez y procesadas inmediatamente en frío.
          </p>
        </div>

        {/* Category Header Banners (Photos 007 & 008 as specified in doc) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Box 1: Aceite de Oliva Virgen Extra (Foto 007) */}
          <div
            onClick={() => setFilter('aove')}
            className={`group relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 min-h-[220px] flex items-end p-6 ${
              filter === 'aove'
                ? 'border-[#9B907B] ring-2 ring-[#9B907B]/40 shadow-md'
                : 'border-[#9B907B]/20 hover:border-[#9B907B]/60'
            }`}
          >
            <img
              src="/images/products/cat-aove.webp"
              alt="Línea Aceite de Oliva Virgen Extra Moluá"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/90 via-[#161813]/40 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block mb-1">
                [ CUADRO FOTO 07 • LÍNEA VIRGEN EXTRA ]
              </span>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                Aceite de Oliva Virgen Extra
              </h3>
              <p className="text-xs text-white/80 font-light max-w-sm mb-3">
                Corte Único con sello IG Mendoza, varietales 100% Arauco y 100% Nevadillo, y Bag in Box 3L.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C5A059] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Ver variedad Virgen Extra <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Box 2: Saborizados (Foto 008) */}
          <div
            onClick={() => setFilter('saborizado')}
            className={`group relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-300 min-h-[220px] flex items-end p-6 ${
              filter === 'saborizado'
                ? 'border-[#9B907B] ring-2 ring-[#9B907B]/40 shadow-md'
                : 'border-[#9B907B]/20 hover:border-[#9B907B]/60'
            }`}
          >
            <img
              src="/images/products/cat-saborizados.webp"
              alt="Línea Aceites Saborizados Moluá"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161813]/90 via-[#161813]/40 to-transparent" />
            <div className="relative z-10 text-white">
              <span className="text-[10px] font-mono tracking-widest text-[#C5A059] uppercase block mb-1">
                [ CUADRO FOTO 08 • LÍNEA SABORIZADOS ]
              </span>
              <h3 className="text-2xl font-serif font-bold text-white mb-2">
                Aceites Saborizados
              </h3>
              <p className="text-xs text-white/80 font-light max-w-sm mb-3">
                Molienda directa y maceración de aromáticas frescas: Albahaca, Limón y Finas Hierbas.
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#C5A059] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                Ver variedad Saborizados <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              filter === 'all'
                ? 'bg-[#161813] text-[#F8F7F3] shadow-md'
                : 'bg-[#F8F7F3] text-[#706E66] border border-[#9B907B]/30 hover:bg-[#9B907B]/10 hover:text-[#1C1E1A]'
            }`}
          >
            Todos los Productos ({MOLUA_DATA.products.length})
          </button>
          <button
            onClick={() => setFilter('aove')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              filter === 'aove'
                ? 'bg-[#161813] text-[#F8F7F3] shadow-md'
                : 'bg-[#F8F7F3] text-[#706E66] border border-[#9B907B]/30 hover:bg-[#9B907B]/10 hover:text-[#1C1E1A]'
            }`}
          >
            Virgen Extra (AOVE)
          </button>
          <button
            onClick={() => setFilter('saborizado')}
            className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 cursor-pointer ${
              filter === 'saborizado'
                ? 'bg-[#161813] text-[#F8F7F3] shadow-md'
                : 'bg-[#F8F7F3] text-[#706E66] border border-[#9B907B]/30 hover:bg-[#9B907B]/10 hover:text-[#1C1E1A]'
            }`}
          >
            Aceites Saborizados
          </button>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col justify-between rounded-2xl bg-[#F8F7F3] border border-[#9B907B]/20 p-6 shadow-sm hover:shadow-xl transition-all duration-500 hover:border-[#9B907B]/60"
            >
              <div>
                {/* Top Badges */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-[#9B907B]/15 text-[#9B907B] uppercase font-semibold">
                    {product.badge}
                  </span>
                  {product.hasIGMendoza && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#C5A059] bg-[#161813] px-2.5 py-1 rounded-full">
                      <Award className="w-3 h-3" />
                      IG MENDOZA
                    </span>
                  )}
                </div>

                {/* Product Bottle Visual */}
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="cursor-pointer relative h-72 sm:h-80 w-full flex items-center justify-center py-4 bg-gradient-to-b from-[#EFECE6]/40 to-transparent rounded-xl mb-6 overflow-hidden"
                >
                  <img
                    src={product.imageHD || product.image}
                    alt={product.name}
                    className="h-full w-auto object-contain filter drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#161813]/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#161813]/80 text-[#F8F7F3] text-xs font-mono tracking-wider flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
                      Ver Notas de Cata
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-serif font-bold text-[#1C1E1A] mb-2 group-hover:text-[#9B907B] transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#706E66] font-light leading-relaxed mb-4">
                  {product.shortDesc}
                </p>

                {/* Presentation metadata */}
                <div className="py-2.5 px-3 rounded bg-[#EFECE6]/60 border border-[#9B907B]/15 mb-6 text-[11px] font-mono text-[#1C1E1A]">
                  <span className="text-[#706E66] block">Presentación:</span>
                  <span className="font-semibold">{product.presentation}</span>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="space-y-2 border-t border-[#9B907B]/15 pt-4">
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded bg-[#161813] text-[#F8F7F3] font-mono text-xs tracking-wider uppercase hover:bg-[#9B907B] transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
                  Ficha de Cata Completa
                </button>

                <div className="flex gap-2">
                  <a
                    href={product.pdfDoc}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded bg-[#EFECE6] text-[#1C1E1A] border border-[#9B907B]/30 font-mono text-[11px] tracking-wider uppercase hover:bg-[#9B907B]/20 transition-colors"
                  >
                    <Download className="w-3 h-3 text-[#706E66]" />
                    PDF Oficial
                  </a>
                  <a
                    href={`https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por%20${encodeURIComponent(product.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center p-2 rounded bg-emerald-700 text-white hover:bg-emerald-800 transition-colors"
                    title="Consultar disponibilidad por WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tasting Modal Drawer */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
};
