import { X, Download, MessageCircle, Award, Droplets, Utensils, Wind, Eye } from 'lucide-react';
import type { ProductItem } from '../data/moluaContent';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const whatsappInquiry = `https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por%20el%20producto%3A%20${encodeURIComponent(product.name)}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F8F7F3] rounded-2xl border border-[#9B907B]/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-[#EFECE6] text-[#1C1E1A] hover:bg-[#9B907B] hover:text-white transition-colors cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 p-6 sm:p-10">
          {/* Left Column: Product Bottle Image */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-xl bg-gradient-to-b from-[#EFECE6]/80 to-[#EFECE6]/30 border border-[#9B907B]/20 relative">
            {product.hasIGMendoza && (
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161813] text-[#C5A059] text-[10px] font-mono tracking-wider">
                <Award className="w-3 h-3" />
                INDICACIÓN GEOGRÁFICA MENDOZA
              </div>
            )}
            <img
              src={product.imageHD || product.image}
              alt={product.name}
              className="h-72 sm:h-96 w-auto object-contain filter drop-shadow-xl transition-transform duration-500 hover:scale-105"
            />
            <div className="mt-4 text-center">
              <span className="text-[11px] font-mono tracking-widest text-[#706E66] uppercase block">
                {product.presentation}
              </span>
            </div>
          </div>

          {/* Right Column: Tasting Notes & Technical Specifications */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              {/* Category & Badge */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono tracking-widest text-[#9B907B] uppercase">
                  {product.categoryLabel}
                </span>
                <span className="text-[#9B907B]/40">•</span>
                <span className="text-xs font-mono text-[#525B44] font-semibold">
                  Intensidad: {product.intensity}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1C1E1A] mb-4">
                {product.name}
              </h3>

              {/* Full Description */}
              <p className="text-sm text-[#706E66] leading-relaxed mb-6 font-light">
                {product.fullDesc}
              </p>

              {/* Sensory Tasting Notes Cards */}
              <div className="space-y-3 mb-6">
                <div className="p-3.5 rounded-lg bg-[#EFECE6]/70 border border-[#9B907B]/20">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1C1E1A] uppercase mb-1">
                    <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
                    Color Visual
                  </div>
                  <p className="text-xs text-[#706E66]">{product.tastingNotes.color}</p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#EFECE6]/70 border border-[#9B907B]/20">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1C1E1A] uppercase mb-1">
                    <Wind className="w-3.5 h-3.5 text-[#525B44]" />
                    Aroma en Nariz
                  </div>
                  <p className="text-xs text-[#706E66]">{product.tastingNotes.aroma}</p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#EFECE6]/70 border border-[#9B907B]/20">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1C1E1A] uppercase mb-1">
                    <Droplets className="w-3.5 h-3.5 text-[#9B907B]" />
                    Sabor en Boca
                  </div>
                  <p className="text-xs text-[#706E66]">{product.tastingNotes.sabor}</p>
                </div>

                <div className="p-3.5 rounded-lg bg-[#EFECE6]/70 border border-[#9B907B]/20">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1C1E1A] uppercase mb-1">
                    <Utensils className="w-3.5 h-3.5 text-[#C5A059]" />
                    Maridaje Sugerido
                  </div>
                  <p className="text-xs text-[#706E66]">{product.tastingNotes.maridaje}</p>
                </div>
              </div>
            </div>

            {/* Actions: Download PDF & WhatsApp Inquiry */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#9B907B]/20">
              <a
                href={product.pdfDoc}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-[#161813] text-[#F8F7F3] font-mono text-xs tracking-wider uppercase hover:bg-[#9B907B] transition-colors"
              >
                <Download className="w-4 h-4" />
                Descargar Ficha Técnica PDF
              </a>
              <a
                href={whatsappInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-emerald-700 text-white font-mono text-xs tracking-wider uppercase hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
