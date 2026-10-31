import { X, Download, MessageCircle, Award, Droplets, Utensils, Wind, Eye } from 'lucide-react';
import type { ProductItem } from '../data/moluaContent';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useLockBodyScroll(Boolean(product), onClose);

  if (!product) return null;

  const whatsappInquiry = `https://wa.me/5492616811168?text=Hola%20Oliv%C3%ADcola%20Molu%C3%A1%2C%20quisiera%20consultar%20por%20el%20producto%3A%20${encodeURIComponent(product.name)}`;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#F8F7F3] dark:bg-[#181C15] rounded-3xl border border-[#9B907B]/40 dark:border-[#9B907B]/50 shadow-2xl transition-colors duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 p-3 rounded-full bg-[#EFECE6] dark:bg-[#252A20] text-[#1C1E1A] dark:text-[#F8F7F3] hover:bg-[#9B907B] dark:hover:bg-[#C5A059] hover:text-white dark:hover:text-[#121410] transition-colors cursor-pointer shadow-md"
          aria-label="Cerrar modal"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 p-8 sm:p-14">
          {/* Left Column: Product Bottle Image */}
          <div className="md:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-b from-[#EFECE6]/90 dark:from-[#252A20]/90 to-[#EFECE6]/40 dark:to-[#181C15]/40 border border-[#9B907B]/25 dark:border-[#9B907B]/35 relative">
            {product.hasIGMendoza && (
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#141712] dark:bg-[#252A20] text-[#C5A059] text-xs font-mono tracking-wider font-semibold border dark:border-[#9B907B]/30">
                <Award className="w-3.5 h-3.5" />
                INDICACIÓN GEOGRÁFICA MENDOZA
              </div>
            )}
            <img
              src={product.imageHD || product.image}
              alt={product.name}
              className="h-80 sm:h-[480px] w-auto object-contain filter drop-shadow-2xl transition-transform duration-500 hover:scale-105"
            />
            <div className="mt-6 text-center">
              <span className="text-xs sm:text-sm font-mono tracking-widest text-[#706E66] dark:text-[#A6A298] uppercase block font-semibold">
                {product.presentation}
              </span>
            </div>
          </div>

          {/* Right Column: Tasting Notes & Technical Specifications */}
          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              {/* Category & Badge */}
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs sm:text-sm font-mono tracking-widest text-[#9B907B] dark:text-[#C5A059] uppercase font-bold">
                  {product.categoryLabel}
                </span>
                <span className="text-[#9B907B]/40">•</span>
                <span className="text-xs sm:text-sm font-mono text-[#525B44] dark:text-[#84936F] font-bold">
                  Intensidad: {product.intensity}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-[#1C1E1A] dark:text-[#F8F7F3] mb-4">
                {product.name}
              </h3>

              {/* Full Description */}
              <p className="text-base sm:text-lg text-[#595751] dark:text-[#CBC7BE] leading-relaxed mb-8 font-light">
                {product.fullDesc}
              </p>

              {/* Sensory Tasting Notes Cards */}
              <div className="space-y-4 mb-8">
                <div className="p-4 rounded-xl bg-[#EFECE6]/80 dark:bg-[#252A20]/80 border border-[#9B907B]/20 dark:border-[#9B907B]/30">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase mb-1.5">
                    <Eye className="w-4 h-4 text-[#C5A059]" />
                    Color Visual
                  </div>
                  <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#CBC7BE]">{product.tastingNotes.color}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#EFECE6]/80 dark:bg-[#252A20]/80 border border-[#9B907B]/20 dark:border-[#9B907B]/30">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase mb-1.5">
                    <Wind className="w-4 h-4 text-[#525B44] dark:text-[#84936F]" />
                    Aroma en Nariz
                  </div>
                  <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#CBC7BE]">{product.tastingNotes.aroma}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#EFECE6]/80 dark:bg-[#252A20]/80 border border-[#9B907B]/20 dark:border-[#9B907B]/30">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase mb-1.5">
                    <Droplets className="w-4 h-4 text-[#9B907B] dark:text-[#C5A059]" />
                    Sabor en Boca
                  </div>
                  <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#CBC7BE]">{product.tastingNotes.sabor}</p>
                </div>

                <div className="p-4 rounded-xl bg-[#EFECE6]/80 dark:bg-[#252A20]/80 border border-[#9B907B]/20 dark:border-[#9B907B]/30">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-mono font-bold text-[#1C1E1A] dark:text-[#F8F7F3] uppercase mb-1.5">
                    <Utensils className="w-4 h-4 text-[#C5A059]" />
                    Maridaje Sugerido
                  </div>
                  <p className="text-sm sm:text-base text-[#4A4740] dark:text-[#CBC7BE]">{product.tastingNotes.maridaje}</p>
                </div>
              </div>
            </div>

            {/* Actions: Download PDF & WhatsApp Inquiry */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-[#9B907B]/20 dark:border-[#9B907B]/30">
              <a
                href={product.pdfDoc}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#141712] dark:bg-[#F8F7F3] text-[#F8F7F3] dark:text-[#121410] font-mono text-sm tracking-wider uppercase hover:bg-[#9B907B] dark:hover:bg-[#C5A059] transition-colors font-semibold shadow-md"
              >
                <Download className="w-4 h-4" />
                Descargar Ficha Técnica PDF
              </a>
              <a
                href={whatsappInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-700 text-white font-mono text-sm tracking-wider uppercase hover:bg-emerald-800 transition-colors font-semibold shadow-md"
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
