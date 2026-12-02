import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import {
  DRESS_SUBCATEGORIES,
  IMG_DRESS_EMBROIDERED,
  IMG_DRESS_PAKISTANI,
  IMG_DRESS_PARTY,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl } from '../config/whatsapp';
import { initLuxuryScrollAnimations } from '../utils/gsapAnimations';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

const DRESS_COLORS = [
  { label: 'All Colors', value: 'all', hex: null },
  { label: 'Emerald & Sage', value: 'emerald', hex: '#0F4C3A' },
  { label: 'Ivory & Cream', value: 'ivory', hex: '#F3ECE0' },
  { label: 'Champagne & Gold', value: 'champagne', hex: '#D8B57C' },
  { label: 'Blush & Rose', value: 'rose', hex: '#D6B7B2' },
  { label: 'Maroon & Crimson', value: 'maroon', hex: '#631D27' },
  { label: 'Obsidian & Noir', value: 'obsidian', hex: '#1B1918' },
];

const DRESS_SIZES = ['all', 'XS', 'S', 'M', 'L', 'XL'];

export const DressesCollectionView: React.FC = () => {
  const { products, filters, whatsappNumber } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const [selectedSubCat, setSelectedSubCat] = useState<string>(
    filters.selectedSubCategory !== 'all' ? filters.selectedSubCategory : 'All Dresses'
  );
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(900);

  useEffect(() => {
    if (
      filters.selectedSubCategory !== 'all' &&
      DRESS_SUBCATEGORIES.includes(filters.selectedSubCategory)
    ) {
      setSelectedSubCat(filters.selectedSubCategory);
    }
  }, [filters.selectedSubCategory]);

  const allDresses = useMemo(
    () => products.filter((p) => p.category === 'dresses'),
    [products]
  );

  const filteredDresses = useMemo(() => {
    return allDresses.filter((dress) => {
      if (selectedSubCat !== 'All Dresses' && dress.subCategory !== selectedSubCat) {
        return false;
      }
      if (selectedSize !== 'all' && !dress.sizes.includes(selectedSize)) {
        return false;
      }
      if (selectedColor !== 'all') {
        const matchesColor = dress.colors.some((c) =>
          c.name.toLowerCase().includes(selectedColor.toLowerCase())
        );
        if (!matchesColor) return false;
      }
      if (dress.price > maxPrice) {
        return false;
      }
      return true;
    });
  }, [allDresses, selectedSubCat, selectedSize, selectedColor, maxPrice]);

  useEffect(() => {
    return initLuxuryScrollAnimations(containerRef.current);
  }, []);

  const hasFilters =
    selectedSubCat !== 'All Dresses' ||
    selectedColor !== 'all' ||
    selectedSize !== 'all' ||
    maxPrice < 900;

  const resetDressFilters = () => {
    setSelectedSubCat('All Dresses');
    setSelectedColor('all');
    setSelectedSize('all');
    setMaxPrice(900);
  };

  return (
    <div ref={containerRef} className="bg-[#FAF8F5]">
      {/* Dedicated Luxury Dresses Editorial Hero */}
      <section className="border-b border-[#E6DFD5] bg-[#1A1512] text-[#FAF6EE]">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:col-span-6 lg:py-20">
            <p
              data-gsap="hero-stagger"
              className="text-xs font-medium uppercase tracking-[0.22em] text-[#D8B57C]"
            >
              Couture Dress Atelier <span aria-hidden="true">·</span> {allDresses.length} Exclusive Designs
            </p>
            <h1
              data-gsap="hero-stagger"
              className="mt-3 font-display text-4xl font-medium leading-[1.08] sm:text-5xl lg:text-6xl"
            >
              The Manty Queen{' '}
              <span className="italic font-normal text-[#D8B57C]">Dresses Collection</span>
            </h1>
            <p
              data-gsap="hero-stagger"
              className="mt-4 max-w-xl text-sm leading-relaxed text-[#EAE0CE] sm:text-base"
            >
              Explore Party Wear, Wedding &amp; Bridal gowns, tailored Formal silhouettes,
              breathable Casual daywear, intricate Embroidered editions, and Luxury Pakistani couture.
            </p>
            <div data-gsap="hero-stagger" className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedSubCat('Luxury Pakistani Dresses')}
                className="bg-[#FAF6EE] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#1A1512] transition-colors hover:bg-[#D8B57C]"
              >
                Luxury Pakistani
              </button>
              <button
                type="button"
                onClick={() => setSelectedSubCat('Party Wear Dresses')}
                className="border border-[#D8B57C]/70 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF6EE] transition-colors hover:bg-[#D8B57C] hover:text-[#1A1512]"
              >
                Party Wear
              </button>
              <a
                href={buildWhatsAppChatUrl(
                  whatsappNumber,
                  'Hello Manty Queen! I would like sizing guidance or custom dress tailoring from your Dresses Collection.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0F4C3A] px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF6EE] transition-colors hover:bg-[#0B3A2C]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Custom Dress Inquiry</span>
              </a>
            </div>
          </div>

          {/* 3-Frame Couture Dress Triptych */}
          <div className="grid grid-cols-3 gap-1 bg-[#14110E] lg:col-span-6">
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_DRESS_PARTY}
                alt="Emerald and champagne satin party dress"
                focusClass="object-[50%_18%]"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_DRESS_PAKISTANI}
                alt="Luxury Pakistani embroidered ivory and maroon pishwas"
                focusClass="object-[50%_18%]"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden lg:aspect-auto lg:h-full">
              <ProductImage
                src={IMG_DRESS_EMBROIDERED}
                alt="Artisan blush and gold embroidered chiffon dress"
                focusClass="object-[50%_18%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Product Grid */}
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        <div className="border border-[#E6DFD5] bg-[#F2EDE7]/55 p-6">
          {/* 6 Dress Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {DRESS_SUBCATEGORIES.map((subCat) => {
              const active = selectedSubCat === subCat;
              return (
                <button
                  key={subCat}
                  type="button"
                  onClick={() => setSelectedSubCat(subCat)}
                  className={`border px-4 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                      : 'border-[#E6DFD5] bg-white text-[#1C1917] hover:border-[#9A7440]'
                  }`}
                >
                  {subCat}
                </button>
              );
            })}
          </div>

          {/* Color, Size & Price Filters */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6DFD5] pt-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]">
                Color Palette
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {DRESS_COLORS.map((color) => {
                  const active = selectedColor === color.value;
                  return (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setSelectedColor(color.value)}
                      className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs whitespace-nowrap transition-colors ${
                        active
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                          : 'border-[#E6DFD5] bg-white text-[#1C1917] hover:border-[#9A7440]'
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

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]">
                Size
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {DRESS_SIZES.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-[40px] border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                          : 'border-[#E6DFD5] bg-white text-[#1C1917] hover:border-[#9A7440]'
                      }`}
                    >
                      {sz === 'all' ? 'All' : sz}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="dress-price-range"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-[#1C1917]"
                >
                  Max Price
                </label>
                <span className="text-xs font-semibold tabular-nums text-[#9A7440]">
                  Up to ${maxPrice}
                </span>
              </div>
              <input
                id="dress-price-range"
                type="range"
                min={150}
                max={900}
                step={25}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-[#9A7440]"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6DFD5] pt-4 text-xs text-[#6B625B]">
            <span className="tabular-nums">
              Showing <strong className="text-[#1C1917]">{filteredDresses.length}</strong> of{' '}
              {allDresses.length} couture dresses
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetDressFilters}
                className="inline-flex items-center gap-1 font-medium text-[#1C1917] hover:text-[#9A7440]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset Dress Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Dresses Grid */}
        {filteredDresses.length === 0 ? (
          <div className="mt-10 border border-[#E6DFD5] bg-[#F2EDE7]/45 px-6 py-16 text-center">
            <h2 className="font-display text-2xl font-medium text-[#1C1917]">
              No dresses match those exact filters
            </h2>
            <p className="mt-2 text-sm text-[#6B625B]">
              Reset your size, color, or price filter to browse all 12 Manty Queen dresses.
            </p>
            <button
              type="button"
              onClick={resetDressFilters}
              className="mt-6 bg-[#1C1917] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] hover:bg-[#9A7440]"
            >
              Show All Dresses
            </button>
          </div>
        ) : (
          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredDresses.map((dress) => (
              <div key={dress.id} data-gsap-card>
                <ProductCard product={dress} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
