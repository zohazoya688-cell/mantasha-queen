import React, { useState } from 'react';
import { Check, Eye, Heart, MessageCircle, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/store';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, buildWhatsAppChatUrl } from '../config/whatsapp';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, toggleWishlist, isWishlisted, addToCart, openQuickView, whatsappNumber } =
    useStore();
  const wishlisted = isWishlisted(product.id);
  const [justAdded, setJustAdded] = useState(false);

  const defaultSize = product.sizes.includes('M')
    ? 'M'
    : product.sizes[0] || 'One Size';
  const defaultColor = product.colors[0];

  const discountPercent =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : null;

  const badgeLabel = discountPercent
    ? `Sale · ${discountPercent}% Off`
    : product.shortTag || null;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, defaultSize, defaultColor, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    openQuickView(product.id);
  };

  const whatsappUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    buildProductWhatsAppMessage(product, defaultSize, defaultColor, 1)
  );

  return (
    <article
      onClick={() => navigate('product', { productId: product.id })}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate('product', { productId: product.id });
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View ${product.name}`}
      className="group flex cursor-pointer flex-col rounded-2xl border border-[#F8DDE5] bg-white p-3.5 shadow-[0_12px_32px_-18px_rgba(31,27,29,0.16)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#FF8BA7] hover:shadow-[0_22px_44px_-18px_rgba(255,139,167,0.34)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF8BA7]"
    >
      {/* Large High-Quality Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#FDF0F4]">
        <ProductImage
          src={product.image}
          alt={product.name}
          focusClass={product.imageFocus}
          fallbackTitle={product.name}
          className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B0B]/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />

        {/* Single Cute Sale / Signature Tag */}
        {badgeLabel && (
          <span
            className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-[11px] font-semibold tracking-wide shadow-xs backdrop-blur-xs ${
              discountPercent
                ? 'bg-[#FF8BA7] text-[#0B0B0B]'
                : 'border border-[#F8DDE5] bg-[#FFFBE6]/95 text-[#1F1B1D]'
            }`}
          >
            {badgeLabel}
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#F8DDE5] bg-white/95 text-[#1F1B1D] shadow-sm transition-all duration-150 hover:scale-105 hover:border-[#FF8BA7] hover:bg-[#F8DDE5] focus-visible:outline-2 focus-visible:outline-[#FF8BA7]"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              wishlisted ? 'fill-[#FF8BA7] text-[#FF8BA7]' : 'text-[#1F1B1D]'
            }`}
            strokeWidth={1.7}
          />
        </button>

        {/* Quick View Trigger */}
        <button
          type="button"
          onClick={handleQuickView}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 flex h-9 items-center gap-1.5 rounded-lg border border-[#F8DDE5] bg-white/95 px-3 text-[11px] font-semibold text-[#1F1B1D] shadow-sm backdrop-blur-xs transition-all duration-150 hover:border-[#FF8BA7] hover:bg-[#FF8BA7] hover:text-[#0B0B0B] sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
        >
          <Eye className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
          <span>Quick View</span>
        </button>
      </div>

      {/* Editorial Product Details */}
      <div className="flex flex-1 flex-col justify-between pt-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#5E5256]">
            <span className="truncate tracking-wide">
              {product.brand} <span aria-hidden="true">·</span> {product.subCategory}
            </span>
            <span className="flex shrink-0 items-center gap-1 tabular-nums text-[#1F1B1D]">
              <Star className="h-3 w-3 fill-[#FF8BA7] text-[#FF8BA7]" />
              <span>{product.rating.toFixed(1)}</span>
            </span>
          </div>

          <h3 className="mt-1.5 line-clamp-1 font-display text-[17px] font-semibold leading-snug text-[#1F1B1D] transition-colors group-hover:text-[#D15677]">
            {product.name}
          </h3>

          <div className="mt-2.5 flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-[16px] font-bold text-[#1F1B1D]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-[#5E5256]/75 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5" aria-label="Available shades or colors">
              {product.colors.slice(0, 4).map((color) => (
                <span
                  key={color.name}
                  title={color.name}
                  className="h-3 w-3 rounded-full border border-[#1F1B1D]/20 shadow-2xs"
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          {(product.fabric || product.sizes.length > 1) && (
            <p className="mt-2 truncate text-[11px] text-[#5E5256]">
              {product.fabric ? product.fabric : `Sizes: ${product.sizes.slice(0, 4).join(' · ')}`}
            </p>
          )}
        </div>

        {/* Add to Cart & WhatsApp Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#F8DDE5] pt-3.5">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#1F1B1D] px-3 py-2 text-xs font-semibold tracking-wide text-[#FFFBE6] whitespace-nowrap transition-colors duration-150 hover:bg-[#FF8BA7] hover:text-[#0B0B0B] focus-visible:outline-2 focus-visible:outline-[#FF8BA7]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#F8DDE5] bg-[#FDF6F9] px-3 py-2 text-xs font-semibold tracking-wide text-[#1F1B1D] whitespace-nowrap transition-colors duration-150 hover:border-[#0F4C3A] hover:bg-[#0F4C3A] hover:text-white focus-visible:outline-2 focus-visible:outline-[#0F4C3A]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
};
