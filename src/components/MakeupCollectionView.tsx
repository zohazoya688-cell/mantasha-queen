import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, Search, X } from 'lucide-react';
import {
  IMG_BRUSHES_PRO_TOOLS,
  IMG_COMPACTS_BLUSH_HIGHLIGHT,
  IMG_FOUNDATIONS_CONCEALERS,
  IMG_LIPS_OILS_TINTS,
  IMG_MAKEUP_BANNER,
  MAKEUP_PRODUCT_TYPES,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl } from '../config/whatsapp';
import { initLuxuryScrollAnimations } from '../utils/gsapAnimations';
import { SortOption } from '../types/store';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

const MAKEUP_BRANDS = [
  'All Brands',
  'Flormar',
  'Aurora Beauty',
  'Lune Cosmetics',
  'Kohl & Silk',
  'Velvet Rose',
  'Manty Queen',
  'Naturesse',
];

const MAKEUP_SHADE_FAMILIES = [
  { label: 'All Shades', value: 'all', hex: null },
  { label: 'Nude / Ivory / Sand', value: 'sand|ivory|nude|beige|honey|caramel', hex: '#D8B596' },
  { label: 'Rose / Pink / Berry', value: 'rose|pink|berry|plum|mauve|petal', hex: '#C26C7D' },
  { label: 'Coral / Terracotta / Peach', value: 'coral|terracotta|peach|apricot', hex: '#CE735D' },
  { label: 'Champagne / Gold / Bronze', value: 'champagne|gold|bronze|diamond', hex: '#D7B987' },
  { label: 'Black / Espresso / Kohl', value: 'black|kohl|onyx|espresso|cocoa', hex: '#181716' },
  { label: 'Clear / Translucent', value: 'clear|translucent|mist|botanical', hex: '#F3EEE8' },
];

export const MakeupCollectionView: React.FC = () => {
  const { products, filters, setSelectedSubCategory, whatsappNumber } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('All Brands');
  const [selectedShade, setSelectedShade] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(140);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const selectedProductType = filters.selectedSubCategory;

  const allMakeup = useMemo(
    () => products.filter((p) => p.category === 'flormar' || p.category === 'makeup-cosmetics'),
    [products]
  );

  const typeCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const type of MAKEUP_PRODUCT_TYPES) {
      map[type] = allMakeup.filter((p) => p.subCategory === type).length;
    }
    return map;
  }, [allMakeup]);

  const filteredMakeup = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const list = allMakeup.filter((item) => {
      if (selectedProductType !== 'all' && item.subCategory !== selectedProductType) {
        return false;
      }
      if (selectedBrand !== 'All Brands' && item.brand !== selectedBrand) {
        return false;
      }
      if (item.price > maxPrice) {
        return false;
      }
      if (selectedShade !== 'all') {
        const tokens = selectedShade.split('|');
        const hasShade = item.colors.some((c) =>
          tokens.some((tok) => c.name.toLowerCase().includes(tok))
        );
        if (!hasShade) return false;
      }
      if (query) {
        const haystack =
          `${item.name} ${item.brand} ${item.subCategory} ${item.styleTags?.join(' ') || ''} ${item.colors.map((c) => c.name).join(' ')} ${item.description}`.toLowerCase();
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
  }, [allMakeup, selectedProductType, selectedBrand, selectedShade, maxPrice, searchTerm, sortBy]);

  useEffect(() => {
    return initLuxuryScrollAnimations(containerRef.current);
  }, []);

  const hasFilters =
    selectedProductType !== 'all' ||
    selectedBrand !== 'All Brands' ||
    selectedShade !== 'all' ||
    searchTerm.trim() !== '' ||
    maxPrice < 140;

  const resetMakeupFilters = () => {
    setSelectedSubCategory('all');
    setSelectedBrand('All Brands');
    setSelectedShade('all');
    setSearchTerm('');
    setMaxPrice(140);
    setSortBy('featured');
  };

  return (
    <div ref={containerRef} className="bg-[#FAF8F5]">
      {/* Dedicated Makeup Editorial Hero */}
      <section className="border-b border-[#E6DFD5] bg-[#1C1917] text-[#FAF8F5]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-20">
            <p
              data-gsap="hero-stagger"
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A472]"
            >
              Beauty Atelier · {allMakeup.length} Luxury Essentials
            </p>
            <h1
              data-gsap="hero-stagger"
              className="mt-3 font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              Makeup, Flormar &amp; Artisanal Beauty
            </h1>
            <p
              data-gsap="hero-stagger"
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#FAF8F5]/80 sm:text-base"
            >
              Explore 18 complete makeup categories—foundations, matte &amp; glossy lipsticks,
              lip oils, lip tints, compact powders, concealers, kajal, false lashes, blushes,
              highlighters, setting sprays, removers, and professional brush sets.
            </p>
            <div data-gsap="hero-stagger" className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedBrand('Flormar')}
                className="bg-[#FAF8F5] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1C1917] transition-colors hover:bg-[#C5A472]"
              >
                Shop Flormar Edit
              </button>
              <button
                type="button"
                onClick={resetMakeupFilters}
                className="border border-[#FAF8F5]/50 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#FAF8F5]/10"
              >
                All 18 Categories
              </button>
              <a
                href={buildWhatsAppChatUrl(
                  whatsappNumber,
                  'Hello Manty Queen! Could you help match my foundation or lipstick shade on WhatsApp?'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#128C7E] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#075E54]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Shade Match on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Editorial Collage */}
          <div className="grid grid-cols-2 gap-1 bg-[#141210] lg:col-span-6">
            <div className="col-span-2 aspect-[16/9] overflow-hidden">
              <ProductImage
                src={IMG_MAKEUP_BANNER}
                alt="Manty Queen Makeup Collection luxury beauty counter"
                focusClass="object-center"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <ProductImage
                src={IMG_FOUNDATIONS_CONCEALERS}
                alt="Liquid foundations and concealers across inclusive shades"
                focusClass="object-center"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden">
              <ProductImage
                src={IMG_LIPS_OILS_TINTS}
                alt="Lipsticks, lip oils, lip tints, and clear lip glosses"
                focusClass="object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10">
        <div data-gsap="reveal" className="border-b border-[#E6DFD5] pb-8">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7440]">
                18 Makeup Product Categories
              </p>
              <h2 className="mt-1 font-display text-2xl font-medium text-[#1C1917] sm:text-3xl">
                {selectedProductType === 'all'
                  ? 'All Beauty & Makeup Categories'
                  : selectedProductType}
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B625B]" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search lip oils, kajal, matte..."
                  aria-label="Search makeup collection"
                  className="h-11 w-full border border-[#E6DFD5] bg-white pl-10 pr-4 text-sm text-[#1C1917] placeholder:text-[#6B625B] focus:border-[#9A7440] focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort makeup products"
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
                  onClick={resetMakeupFilters}
                  className="inline-flex h-11 items-center gap-1.5 border border-[#E6DFD5] bg-white px-4 text-xs font-semibold text-[#9A7440] hover:border-[#9A7440]"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* All 18 Product Type Buttons */}
          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSubCategory('all')}
              className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedProductType === 'all'
                  ? 'bg-[#1C1917] text-[#FAF8F5]'
                  : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917] hover:text-[#1C1917]'
              }`}
            >
              All Types ({allMakeup.length})
            </button>
            {MAKEUP_PRODUCT_TYPES.map((type) => {
              const active = selectedProductType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedSubCategory(type)}
                  className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#1C1917] text-[#FAF8F5]'
                      : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917] hover:text-[#1C1917]'
                  }`}
                >
                  {type} <span className="opacity-70 tabular-nums">({typeCounts[type] || 0})</span>
                </button>
              );
            })}
          </div>

          {/* Secondary Filter Bar: Brand, Shade Family, Price */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6DFD5] pt-6 lg:grid-cols-3">
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Brand</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {MAKEUP_BRANDS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => setSelectedBrand(brand)}
                    className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      selectedBrand === brand
                        ? 'bg-[#1C1917] text-[#FAF8F5]'
                        : 'border border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917]'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[#1C1917]">Shade / Tone Family</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {MAKEUP_SHADE_FAMILIES.map((shade) => {
                  const active = selectedShade === shade.value;
                  return (
                    <button
                      key={shade.value}
                      type="button"
                      onClick={() => setSelectedShade(shade.value)}
                      className={`inline-flex items-center gap-2 border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#1C1917] bg-[#F2EDE7] font-semibold text-[#1C1917]'
                          : 'border-[#E6DFD5] bg-white text-[#6B625B] hover:border-[#1C1917]'
                      }`}
                    >
                      {shade.hex && (
                        <span
                          className="h-3 w-3 rounded-full border border-[#1C1917]/20"
                          style={{ backgroundColor: shade.hex }}
                        />
                      )}
                      <span>{shade.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="makeup-price" className="font-semibold text-[#1C1917]">
                  Max Price
                </label>
                <span className="tabular-nums font-medium text-[#6B625B]">Up to ${maxPrice}</span>
              </div>
              <input
                id="makeup-price"
                type="range"
                min={15}
                max={140}
                step={5}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#9A7440]"
              />
              <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#6B625B]">
                <span>$15</span>
                <span>$75</span>
                <span>$140</span>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Visual Strip (Quick Category Highlights) */}
        {selectedProductType === 'all' && !searchTerm && selectedBrand === 'All Brands' && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'Complexion & Compacts',
                sub: 'Foundations · Concealers · Powders · Face Compacts',
                img: IMG_COMPACTS_BLUSH_HIGHLIGHT,
                type: 'Compact Powders',
              },
              {
                title: 'Lip Vault',
                sub: 'Lipsticks · Glosses · Lip Oils · Lip Tints',
                img: IMG_LIPS_OILS_TINTS,
                type: 'Lip Oils',
              },
              {
                title: 'Artisan Brushes & Tools',
                sub: 'Individual Brushes · 6-Pc & 14-Pc Pro Rolls',
                img: IMG_BRUSHES_PRO_TOOLS,
                type: 'Makeup Brushes',
              },
              {
                title: 'Prep, Set & Cleanse',
                sub: 'Setting Sprays · Rosewater Mist · Removers',
                img: IMG_FOUNDATIONS_CONCEALERS,
                type: 'Foundations',
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => setSelectedSubCategory(card.type)}
                className="group flex items-center gap-3.5 border border-[#E6DFD5] bg-white p-3 text-left transition-colors hover:border-[#9A7440]"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden bg-[#F2EDE7]">
                  <ProductImage src={card.img} alt={card.title} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#1C1917] group-hover:text-[#9A7440]">
                    {card.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] text-[#6B625B]">{card.sub}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Product Grid */}
        <div className="mt-8">
          <p className="mb-6 text-xs font-medium tabular-nums text-[#6B625B]">
            Showing {filteredMakeup.length} of {allMakeup.length} beauty products
          </p>

          {filteredMakeup.length === 0 ? (
            <div className="border border-[#E6DFD5] bg-[#F2EDE7]/50 px-6 py-16 text-center">
              <h3 className="font-display text-2xl font-medium text-[#1C1917]">
                No makeup products match those filters
              </h3>
              <p className="mt-2 text-sm text-[#6B625B]">
                Reset filters to browse all 18 makeup categories, Flormar essentials, and brush sets.
              </p>
              <button
                type="button"
                onClick={resetMakeupFilters}
                className="mt-5 bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
              >
                Show All Makeup Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMakeup.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
