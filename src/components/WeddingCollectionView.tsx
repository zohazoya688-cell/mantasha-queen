import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { IMG_BRIDAL_GOWN, IMG_ENGAGEMENT_DRESS, IMG_WEDDING_GUEST } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl } from '../config/whatsapp';
import { initLuxuryScrollAnimations } from '../utils/gsapAnimations';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

const WEDDING_STYLES = [
  'All Wedding',
  'Bridal Gown',
  'Engagement & Reception',
  'Embroidered',
  'Wedding Guest',
  'Traditional',
  'Modern',
  'Party-Wear',
];

const WEDDING_SIZES = ['all', 'XS', 'S', 'M', 'L', 'XL'];

export const WeddingCollectionView: React.FC = () => {
  const { products, whatsappNumber } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedStyle, setSelectedStyle] = useState<string>('All Wedding');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1400);

  const weddingPieces = useMemo(
    () => products.filter((p) => p.category === 'wedding'),
    [products]
  );

  const filteredWedding = useMemo(() => {
    return weddingPieces.filter((piece) => {
      if (selectedStyle !== 'All Wedding') {
        const hasTag = piece.styleTags?.some(
          (t) => t.toLowerCase() === selectedStyle.toLowerCase()
        );
        if (!hasTag) return false;
      }
      if (selectedSize !== 'all' && !piece.sizes.includes(selectedSize)) {
        return false;
      }
      if (piece.price > maxPrice) {
        return false;
      }
      return true;
    });
  }, [weddingPieces, selectedStyle, selectedSize, maxPrice]);

  useEffect(() => {
    return initLuxuryScrollAnimations(containerRef.current);
  }, []);

  const hasFilters =
    selectedStyle !== 'All Wedding' || selectedSize !== 'all' || maxPrice < 1400;

  return (
    <div ref={containerRef} className="bg-[#FAF8F5]">
      {/* Bridal & Wedding Editorial Hero */}
      <section className="border-b border-[#E6DFD5] bg-[#F2EDE7]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-20">
            <p
              data-gsap="hero-stagger"
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#9A7440]"
            >
              Bridal &amp; Ceremonial House
            </p>
            <h1
              data-gsap="hero-stagger"
              className="mt-3 font-display text-4xl font-medium leading-[1.08] text-[#1C1917] sm:text-5xl lg:text-6xl"
            >
              The Wedding &amp; Bridal Collection
            </h1>
            <p
              data-gsap="hero-stagger"
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#6B625B] sm:text-base"
            >
              Hand-embroidered bridal gowns, champagne-blush engagement &amp; reception dresses,
              ceremonial wedding abayas, and refined formal attire for wedding guests.
            </p>

            <div data-gsap="hero-stagger" className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedStyle('Bridal Gown')}
                className="bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#9A7440]"
              >
                Bridal Gowns
              </button>
              <button
                type="button"
                onClick={() => setSelectedStyle('Engagement & Reception')}
                className="border border-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#FAF8F5]"
              >
                Engagement &amp; Reception
              </button>
              <a
                href={buildWhatsAppChatUrl(
                  whatsappNumber,
                  'Hello Manty Queen! I would like to book a bridal fitting or inquire about your Wedding Collection.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#128C7E] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#075E54]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Bridal Fitting on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1 bg-[#E6DFD5] lg:col-span-6">
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_BRIDAL_GOWN}
                alt="Ivory Botanical Embroidered Bridal Gown"
                focusClass="object-[42%_20%]"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_ENGAGEMENT_DRESS}
                alt="Champagne Pearl Engagement & Reception Gown"
                focusClass="object-[50%_18%]"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_WEDDING_GUEST}
                alt="Burgundy Satin Formal Wedding Guest Dress"
                focusClass="object-[50%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Wedding Showcase */}
      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <div data-gsap="reveal" className="border-b border-[#E6DFD5] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7440]">
                Occasion &amp; Silhouette
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#1C1917]">
                Curate Your Celebration Wardrobe
              </h2>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedStyle('All Wedding');
                  setSelectedSize('all');
                  setMaxPrice(1400);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7440] hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {WEDDING_STYLES.map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedStyle === style
                    ? 'bg-[#1C1917] text-[#FAF8F5]'
                    : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917] hover:text-[#1C1917]'
                }`}
              >
                {style}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6DFD5] pt-6 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Size</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {WEDDING_SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedSize === size
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917]'
                    }`}
                  >
                    {size === 'all' ? 'All' : size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="wedding-price" className="font-semibold text-[#1C1917]">
                  Max Price
                </label>
                <span className="tabular-nums font-medium text-[#6B625B]">Up to ${maxPrice}</span>
              </div>
              <input
                id="wedding-price"
                type="range"
                min={350}
                max={1400}
                step={50}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#9A7440]"
              />
              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#6B625B]">
                <span>$350</span>
                <span>$850</span>
                <span>$1,400</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <p className="mb-6 text-xs font-medium tabular-nums text-[#6B625B]">
            Showing {filteredWedding.length} wedding &amp; bridal pieces
          </p>

          <div
            data-gsap="stagger-grid"
            className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredWedding.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
