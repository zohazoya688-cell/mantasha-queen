import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import {
  IMG_KORIA_BLACK_POCKET,
  IMG_KORIA_BROWN_BEIGE,
  IMG_KORIA_DETAIL_CLOSEUP,
  IMG_KORIA_MAROON_NAVY,
  IMG_KORIA_MODERN_OPEN,
  IMG_KORIA_SHOWCASE,
  KORIA_EMBROIDERY_STYLES,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl } from '../config/whatsapp';
import { initLuxuryScrollAnimations } from '../utils/gsapAnimations';
import { SortOption } from '../types/store';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

const KORIA_STYLES = [
  'All Styles',
  'Open-Front',
  'Closed-Front',
  'Daily-Wear',
  'Casual',
  'Party-Wear',
  'Luxury',
  'Traditional',
  'Modern',
  'With Matching Hijab',
];

const KORIA_COLORS = [
  { label: 'All Colors', value: 'all', hex: null },
  { label: 'Black', value: 'black', hex: '#141312' },
  { label: 'Brown', value: 'brown', hex: '#4B2E22' },
  { label: 'Beige / Taupe', value: 'beige', hex: '#D4BC9C' },
  { label: 'Maroon', value: 'maroon', hex: '#5D1E28' },
  { label: 'Navy Blue', value: 'navy', hex: '#1B2840' },
];

const KORIA_SIZES = ['all', 'XS', 'S', 'M', 'L', 'XL'];

export const KoriaAbayaCollectionView: React.FC = () => {
  const { products, whatsappNumber } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedEmbroidery, setSelectedEmbroidery] = useState<string>('All Embroidery');
  const [selectedStyle, setSelectedStyle] = useState<string>('All Styles');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(350);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const allKoriaAbayas = useMemo(
    () => products.filter((p) => p.category === 'koria-abayas'),
    [products]
  );

  const filteredAbayas = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const list = allKoriaAbayas.filter((abaya) => {
      if (
        selectedEmbroidery !== 'All Embroidery' &&
        abaya.embroideryStyle?.toLowerCase() !== selectedEmbroidery.toLowerCase()
      ) {
        return false;
      }
      if (selectedStyle !== 'All Styles') {
        const matchesStyle = abaya.styleTags?.some(
          (t) => t.toLowerCase() === selectedStyle.toLowerCase()
        );
        if (!matchesStyle) return false;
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
      if (query) {
        const haystack =
          `${abaya.name} ${abaya.subCategory} ${abaya.embroideryStyle || ''} ${abaya.styleTags?.join(' ') || ''} ${abaya.colors.map((c) => c.name).join(' ')} ${abaya.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'top-rated':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => {
          const aFeat = a.collectionTags.includes('featured') ? 0 : 1;
          const bFeat = b.collectionTags.includes('featured') ? 0 : 1;
          return aFeat - bFeat;
        });
        break;
    }
    return sorted;
  }, [
    allKoriaAbayas,
    selectedEmbroidery,
    selectedStyle,
    selectedSize,
    selectedColor,
    maxPrice,
    searchTerm,
    sortBy,
  ]);

  useEffect(() => {
    return initLuxuryScrollAnimations(containerRef.current);
  }, []);

  const hasFilters =
    selectedEmbroidery !== 'All Embroidery' ||
    selectedStyle !== 'All Styles' ||
    selectedColor !== 'all' ||
    selectedSize !== 'all' ||
    searchTerm.trim() !== '' ||
    maxPrice < 350;

  const resetKoriaFilters = () => {
    setSelectedEmbroidery('All Embroidery');
    setSelectedStyle('All Styles');
    setSelectedColor('all');
    setSelectedSize('all');
    setSearchTerm('');
    setMaxPrice(350);
    setSortBy('featured');
  };

  return (
    <div ref={containerRef} className="bg-[#FAF8F5]">
      {/* Dedicated Koria Fabric Editorial Hero */}
      <section className="border-b border-[#E6DFD5] bg-[#1C1917] text-[#FAF8F5]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-20">
            <p
              data-gsap="hero-stagger"
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A472]"
            >
              Korean Nida Textile · {allKoriaAbayas.length} Signature Designs
            </p>
            <h1
              data-gsap="hero-stagger"
              className="mt-3 font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              Koria Fabric Abaya Collection
            </h1>
            <p
              data-gsap="hero-stagger"
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF8F5]/80 sm:text-base"
            >
              Breathable Grade-A Korean Nida abayas tailored in jet black, chocolate brown, sand
              beige, deep maroon, and midnight navy—accented with botanical pocket embroidery,
              ornate cuffs, and matching hijabs &amp; stoles.
            </p>
            <div data-gsap="hero-stagger" className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedEmbroidery('Pocket Embroidery')}
                className="bg-[#FAF8F5] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1C1917] transition-colors hover:bg-[#C5A472]"
              >
                Pocket Embroidery
              </button>
              <button
                type="button"
                onClick={() => setSelectedStyle('Party-Wear')}
                className="border border-[#FAF8F5]/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
              >
                Party &amp; Luxury
              </button>
              <a
                href={buildWhatsAppChatUrl(
                  whatsappNumber,
                  'Hello Manty Queen! I would like to order or customize a Koria Fabric Abaya with matching hijab.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#128C7E] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#075E54]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Multi-Angle Koria Fabric Gallery Grid */}
          <div className="grid grid-cols-3 gap-1 bg-[#141210] lg:col-span-6">
            <div className="col-span-3 aspect-[16/9] overflow-hidden">
              <ProductImage
                src={IMG_KORIA_SHOWCASE}
                alt="Front, three-quarter, and side-drape angles of black, maroon, and beige Koria fabric abayas"
                focusClass="object-[50%_20%]"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <ProductImage
                src={IMG_KORIA_BLACK_POCKET}
                alt="Black Koria fabric abaya with gold pocket embroidery"
                focusClass="object-[50%_20%]"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <ProductImage
                src={IMG_KORIA_BROWN_BEIGE}
                alt="Brown and beige embroidered Koria abayas with matching hijabs"
                focusClass="object-[50%_20%]"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <ProductImage
                src={IMG_KORIA_DETAIL_CLOSEUP}
                alt="Macro detail of botanical pocket and cuff embroidery with silk stole"
                focusClass="object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Angle Craftsmanship Strip */}
      <section className="border-b border-[#E6DFD5] bg-[#F2EDE7]/65 py-6">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-10">
          {[
            {
              title: 'Angle 01 · Front & Three-Quarter Cut',
              sub: 'Open-front coats & closed-front modest silhouettes',
              img: IMG_KORIA_MAROON_NAVY,
            },
            {
              title: 'Angle 02 · Fluid Motion & Side Drape',
              sub: 'Breathable wrinkle-resistant Korean Nida fall',
              img: IMG_KORIA_MODERN_OPEN,
            },
            {
              title: 'Angle 03 · Pocket & Cuff Embroidery',
              sub: 'Hand-guided floral threadwork + matching stole',
              img: IMG_KORIA_DETAIL_CLOSEUP,
            },
          ].map((angle) => (
            <div
              key={angle.title}
              className="flex items-center gap-3.5 border border-[#E6DFD5] bg-[#FAF8F5] p-3"
            >
              <div className="h-16 w-20 shrink-0 overflow-hidden bg-[#F2EDE7]">
                <ProductImage src={angle.img} alt={angle.title} />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#1C1917]">{angle.title}</p>
                <p className="mt-0.5 text-[11px] text-[#6B625B]">{angle.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Embroidery, Style, Color, Size & Price Filters */}
      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <div data-gsap="reveal" className="border-b border-[#E6DFD5] pb-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7440]">
                Filter by Embroidery Style &amp; Silhouette
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#1C1917] sm:text-3xl">
                Refine Koria Fabric Abayas
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B625B]" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search pocket, maroon, hijab..."
                  aria-label="Search Koria abayas"
                  className="h-11 w-full border border-[#E6DFD5] bg-white pl-10 pr-4 text-sm text-[#1C1917] placeholder:text-[#6B625B] focus:border-[#9A7440] focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort Koria abayas"
                className="h-11 border border-[#E6DFD5] bg-white px-4 text-xs font-medium text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="top-rated">Sort: Top Rated</option>
              </select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetKoriaFilters}
                  className="inline-flex h-11 items-center gap-1.5 border border-[#E6DFD5] bg-white px-4 text-xs font-semibold text-[#9A7440] hover:border-[#9A7440]"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Embroidery Style Selector */}
          <div className="mt-6">
            <p className="text-xs font-semibold text-[#1C1917]">Embroidery Style</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {KORIA_EMBROIDERY_STYLES.map((emb) => {
                const active = selectedEmbroidery === emb;
                return (
                  <button
                    key={emb}
                    type="button"
                    onClick={() => setSelectedEmbroidery(emb)}
                    className={`px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917] hover:text-[#1C1917]'
                    }`}
                  >
                    {emb}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Silhouette & Occasion Tabs */}
          <div className="mt-5">
            <p className="text-xs font-semibold text-[#1C1917]">Design &amp; Occasion</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {KORIA_STYLES.map((style) => {
                const active = selectedStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setSelectedStyle(style)}
                    className={`px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#9A7440] text-[#FAF8F5]'
                        : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917] hover:text-[#1C1917]'
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color, Size, and Price Filter Row */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6DFD5] pt-6 md:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Color</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {KORIA_COLORS.map((color) => {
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
                {KORIA_SIZES.map((size) => (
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
                <label htmlFor="koria-price" className="font-semibold text-[#1C1917]">
                  Max Price
                </label>
                <span className="tabular-nums font-medium text-[#6B625B]">Up to ${maxPrice}</span>
              </div>
              <input
                id="koria-price"
                type="range"
                min={190}
                max={350}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#9A7440]"
              />
              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#6B625B]">
                <span>$190</span>
                <span>$270</span>
                <span>$350</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="mt-8">
          <p className="mb-6 text-xs font-medium tabular-nums text-[#6B625B]">
            Showing {filteredAbayas.length} of {allKoriaAbayas.length} Koria Fabric Abaya designs
          </p>

          {filteredAbayas.length === 0 ? (
            <div className="border border-[#E6DFD5] bg-[#F2EDE7]/50 px-6 py-16 text-center">
              <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                No Koria abayas match those exact filters
              </h3>
              <p className="mt-2 text-sm text-[#6B625B]">
                Reset filters to view all black, brown, beige, maroon, and navy Koria fabric
                designs.
              </p>
              <button
                type="button"
                onClick={resetKoriaFilters}
                className="mt-5 bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
              >
                Show All Koria Abayas
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAbayas.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
