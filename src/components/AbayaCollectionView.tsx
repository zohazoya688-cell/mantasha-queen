import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { IMG_BUTTERFLY_ABAYA, IMG_COLORED_ABAYA, IMG_IRANIAN_BLACK_ABAYA } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl } from '../config/whatsapp';
import { initLuxuryScrollAnimations } from '../utils/gsapAnimations';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

const ABAYA_STYLES = [
  'All Styles',
  'Iranian',
  'Butterfly',
  'Open-Front',
  'Closed-Front',
  'Black',
  'Colored',
  'Embroidered',
  'Party-Wear',
  'Traditional',
  'Modern',
  'Casual',
];

const ABAYA_COLORS = [
  { label: 'All Colors', value: 'all', hex: null },
  { label: 'Black / Raven', value: 'black', hex: '#141414' },
  { label: 'Rose / Champagne', value: 'champagne', hex: '#D1A7A3' },
  { label: 'Emerald / Sage', value: 'emerald', hex: '#637A6B' },
  { label: 'Limestone / Sand', value: 'limestone', hex: '#D8CEBF' },
  { label: 'Gold / Bronze', value: 'gold', hex: '#B3925B' },
];

const ABAYA_SIZES = ['all', 'XS', 'S', 'M', 'L', 'XL'];

export const AbayaCollectionView: React.FC = () => {
  const { products, whatsappNumber } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedStyle, setSelectedStyle] = useState<string>('All Styles');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(450);

  const allAbayas = useMemo(
    () => products.filter((p) => p.category === 'abayas'),
    [products]
  );

  const filteredAbayas = useMemo(() => {
    return allAbayas.filter((abaya) => {
      if (selectedStyle !== 'All Styles') {
        const matchesTag = abaya.styleTags?.some(
          (t) => t.toLowerCase() === selectedStyle.toLowerCase()
        );
        if (!matchesTag) return false;
      }
      if (selectedSize !== 'all' && !abaya.sizes.includes(selectedSize)) {
        return false;
      }
      if (selectedColor !== 'all') {
        const matchesColor = abaya.colors.some((c) =>
          c.name.toLowerCase().includes(selectedColor.toLowerCase())
        );
        if (!matchesColor) return false;
      }
      if (abaya.price > maxPrice) {
        return false;
      }
      return true;
    });
  }, [allAbayas, selectedStyle, selectedSize, selectedColor, maxPrice]);

  useEffect(() => {
    return initLuxuryScrollAnimations(containerRef.current);
  }, []);

  const hasFilters =
    selectedStyle !== 'All Styles' ||
    selectedColor !== 'all' ||
    selectedSize !== 'all' ||
    maxPrice < 450;

  const resetAbayaFilters = () => {
    setSelectedStyle('All Styles');
    setSelectedColor('all');
    setSelectedSize('all');
    setMaxPrice(450);
  };

  return (
    <div ref={containerRef} className="bg-[#FAF8F5]">
      {/* Dedicated Abaya Editorial Hero */}
      <section className="border-b border-[#E6DFD5] bg-[#1C1917] text-[#FAF8F5]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-20">
            <p
              data-gsap="hero-stagger"
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A472]"
            >
              Dedicated Boutique · {allAbayas.length} Couture Designs
            </p>
            <h1
              data-gsap="hero-stagger"
              className="mt-3 font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              The Abaya &amp; Iranian Couture Collection
            </h1>
            <p
              data-gsap="hero-stagger"
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF8F5]/80 sm:text-base"
            >
              Flowing butterfly silhouettes, jet-black Iranian silk-crepe chadors, colored
              embroidered open-front coats, and hand-beaded occasion abayas crafted for effortless
              grace.
            </p>
            <div data-gsap="hero-stagger" className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedStyle('Butterfly')}
                className="bg-[#FAF8F5] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1C1917] transition-colors hover:bg-[#C5A472]"
              >
                Butterfly Abayas
              </button>
              <button
                type="button"
                onClick={() => setSelectedStyle('Iranian')}
                className="border border-[#FAF8F5]/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
              >
                Iranian Abayas
              </button>
              <a
                href={buildWhatsAppChatUrl(
                  whatsappNumber,
                  'Hello Manty Queen! I would like custom length or styling advice on your Abaya Collection.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#128C7E] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#075E54]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Custom Abaya Inquiry</span>
              </a>
            </div>
          </div>

          {/* 3-Frame Editorial Triptych */}
          <div className="grid grid-cols-3 gap-1 bg-[#141210] lg:col-span-6">
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_IRANIAN_BLACK_ABAYA}
                alt="Black Iranian Silk Crepe Abaya"
                focusClass="object-[50%_20%]"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_BUTTERFLY_ABAYA}
                alt="Dusty Rose Silk Butterfly Abaya"
                focusClass="object-[50%_20%]"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_COLORED_ABAYA}
                alt="Emerald Colored Open-Front Abaya"
                focusClass="object-[48%_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Style, Color, Size & Price Filters */}
      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <div data-gsap="reveal" className="border-b border-[#E6DFD5] pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7440]">
                Filter by Style
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#1C1917]">
                Select Silhouette &amp; Finish
              </h2>
            </div>
            {hasFilters && (
              <button
                type="button"
                onClick={resetAbayaFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7440] hover:underline"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset Abaya Filters</span>
              </button>
            )}
          </div>

          {/* Style Filter Tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {ABAYA_STYLES.map((style) => {
              const active = selectedStyle === style;
              return (
                <button
                  key={style}
                  type="button"
                  onClick={() => setSelectedStyle(style)}
                  className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1C1917] text-[#FAF8F5]'
                      : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917] hover:text-[#1C1917]'
                  }`}
                >
                  {style}
                </button>
              );
            })}
          </div>

          {/* Secondary Filter Bar: Color, Size, Price */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6DFD5] pt-6 md:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Color</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ABAYA_COLORS.map((color) => {
                  const active = selectedColor === color.value;
                  return (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setSelectedColor(color.value)}
                      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#1C1917] bg-[#F2EDE7] font-semibold text-[#1C1917]'
                          : 'border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917]'
                      }`}
                    >
                      {color.hex && (
                        <span
                          className="h-3 w-3 rounded-full border border-[#1C1917]/20"
                          style={{ backgroundColor: color.hex }}
                        />
                      )}
                      <span>{color.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Size</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {ABAYA_SIZES.map((size) => (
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
                <label htmlFor="abaya-price" className="font-semibold text-[#1C1917]">
                  Max Price
                </label>
                <span className="tabular-nums font-medium text-[#6B625B]">Up to ${maxPrice}</span>
              </div>
              <input
                id="abaya-price"
                type="range"
                min={200}
                max={450}
                step={15}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#9A7440]"
              />
              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#6B625B]">
                <span>$200</span>
                <span>$325</span>
                <span>$450</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filtered Results Grid */}
        <div className="mt-8">
          <p className="mb-6 text-xs font-medium tabular-nums text-[#6B625B]">
            Showing {filteredAbayas.length} of {allAbayas.length} Abaya designs
          </p>

          {filteredAbayas.length === 0 ? (
            <div className="border border-[#E6DFD5] bg-[#F2EDE7]/50 px-6 py-16 text-center">
              <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                No abayas match that exact combination
              </h3>
              <p className="mt-2 text-sm text-[#6B625B]">
                Reset filters to browse all Iranian, butterfly, black, and colored abayas.
              </p>
              <button
                type="button"
                onClick={resetAbayaFilters}
                className="mt-5 bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
              >
                Show All Abayas
              </button>
            </div>
          ) : (
            <div
              data-gsap="stagger-grid"
              className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
            >
              {filteredAbayas.map((product) => (
                <div key={product.id} data-gsap-card>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
