import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Heart, MessageCircle, Minus, Plus, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, buildWhatsAppChatUrl } from '../config/whatsapp';
import { ProductImage } from './ProductImage';

export const QuickViewModal: React.FC = () => {
  const {
    quickViewProductId,
    closeQuickView,
    products,
    addToCart,
    toggleWishlist,
    isWishlisted,
    navigate,
    whatsappNumber,
  } = useStore();

  const product = quickViewProductId
    ? products.find((p) => p.id === quickViewProductId) || null
    : null;

  const [selectedSize, setSelectedSize] = useState('One Size');
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0] || 'One Size');
    setSelectedColorIdx(0);
    setQuantity(1);
    setActiveImageIndex(0);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, closeQuickView]);

  if (!product) return null;

  const selectedColor = product.colors[selectedColorIdx] || product.colors[0];
  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.name, focusClass: product.imageFocus }];
  const currentImg = galleryImages[activeImageIndex] || galleryImages[0];
  const wishlisted = isWishlisted(product.id);

  const whatsappUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    buildProductWhatsAppMessage(product, selectedSize, selectedColor, quantity)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${product.name}`}
      onClick={closeQuickView}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#F8DDE5] bg-[#FFFDF9] p-5 shadow-[0_32px_80px_-20px_rgba(11,11,11,0.45)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F8DDE5] bg-white text-[#1F1B1D] transition-colors hover:border-[#FF8BA7] hover:bg-[#FDF0F4]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:items-start">
          {/* Left Gallery */}
          <div className="space-y-3 md:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F8DDE5] bg-[#FDF0F4]">
              <ProductImage
                src={currentImg.src}
                alt={currentImg.alt}
                focusClass={currentImg.focusClass}
                fallbackTitle={product.name}
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {galleryImages.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    className={`aspect-[4/3] overflow-hidden rounded-xl border transition-all ${
                      idx === activeImageIndex
                        ? 'border-[#D15677] ring-1 ring-[#D15677]'
                        : 'border-[#F8DDE5] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ProductImage
                      src={img.src}
                      alt={img.alt}
                      focusClass={img.focusClass}
                      fallbackTitle={product.name}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Details */}
          <div className="flex flex-col justify-between md:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D15677]">
                {product.brand} <span aria-hidden="true">·</span> {product.subCategory}
              </p>

              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#1F1B1D] sm:text-3xl">
                {product.name}
              </h2>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#5E5256]">
                <span className="inline-flex items-center gap-1 font-medium text-[#1F1B1D]">
                  <Star className="h-3.5 w-3.5 fill-[#FF8BA7] text-[#FF8BA7]" />
                  <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                  <span className="text-[#5E5256]">({product.reviewCount} reviews)</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#1F1B1D]">
                  {product.inStock ? 'In Stock' : 'Waitlist'}
                </span>
              </div>

              <div className="mt-4 flex items-baseline gap-2.5 border-y border-[#F8DDE5] py-3 tabular-nums">
                <span className="text-2xl font-bold text-[#1F1B1D]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-[#5E5256] line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#5E5256]">{product.description}</p>

              {product.fabric && (
                <div className="mt-3 rounded-xl border border-[#F8DDE5] bg-[#FDF6F9] px-3.5 py-2.5 text-xs text-[#1F1B1D]">
                  <span className="font-semibold text-[#D15677]">Material: </span>
                  <span>{product.fabric}</span>
                </div>
              )}

              {/* Colors */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1F1B1D]">Color / Finish</span>
                  <span className="text-[#5E5256]">{selectedColor.name}</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition-colors ${
                        idx === selectedColorIdx
                          ? 'border-[#D15677] bg-[#FDF0F4] font-semibold text-[#1F1B1D]'
                          : 'border-[#F8DDE5] bg-white text-[#5E5256] hover:border-[#FF8BA7]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-[#1F1B1D]/20"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mt-4">
                <span className="block text-xs font-semibold text-[#1F1B1D]">Size / Format</span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                        selectedSize === size
                          ? 'bg-[#1F1B1D] text-[#FFFBE6]'
                          : 'border border-[#F8DDE5] bg-white text-[#1F1B1D] hover:border-[#FF8BA7]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Highlights */}
              {product.craftDetails.length > 0 && (
                <ul className="mt-4 space-y-1 text-xs text-[#5E5256]">
                  {product.craftDetails.slice(0, 2).map((detail) => (
                    <li key={detail} className="flex items-start gap-1.5">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D15677]" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 space-y-2.5 border-t border-[#F8DDE5] pt-4">
              <div className="flex items-center gap-2.5">
                <div className="inline-flex h-11 items-center rounded-xl border border-[#F8DDE5] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-9 items-center justify-center text-[#1F1B1D] hover:bg-[#FDF0F4]"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-xs font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-full w-9 items-center justify-center text-[#1F1B1D] hover:bg-[#FDF0F4]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(product, selectedSize, selectedColor, quantity);
                    closeQuickView();
                  }}
                  className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#1F1B1D] px-4 text-xs font-semibold uppercase tracking-wider text-[#FFFBE6] transition-colors hover:bg-[#FF8BA7] hover:text-[#0B0B0B]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Add to Cart · ${(product.price * quantity).toFixed(2)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                    wishlisted
                      ? 'border-[#FF8BA7] bg-[#FDF0F4] text-[#D15677]'
                      : 'border-[#F8DDE5] bg-white text-[#1F1B1D] hover:border-[#FF8BA7]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#FF8BA7] text-[#FF8BA7]' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0F4C3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A2C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Order on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    closeQuickView();
                    navigate('product', { productId: product.id });
                  }}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#F8DDE5] bg-[#FDF6F9] px-4 text-xs font-semibold text-[#1F1B1D] transition-colors hover:border-[#FF8BA7] hover:bg-[#F8DDE5]"
                >
                  <span>Full Product Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
