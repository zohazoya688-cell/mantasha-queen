import React, { useEffect, useRef, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANDS, CATEGORIES, JEWELRY_SUBCATEGORIES, MAKEUP_PRODUCT_TYPES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { initLuxuryScrollAnimations } from '../utils/gsapAnimations';
import { CategoryId, SortOption } from '../types/store';
import { ProductCard } from './ProductCard';

const SIZE_OPTIONS = [
  'all',
  'XS',
  'S',
  'M',
  'L',
  'XL',
  'One Size',
  'Adjustable',
  '16"',
  '18"',
  '6',
  '7',
  '8',
  '30ml',
  '50ml',
];

const COLOR_OPTIONS = [
  { label: 'All Shades & Colors', value: 'all', hex: null },
  { label: 'Pastel Pink / Blush / Rose', value: 'pink', hex: '#F3B8C8' },
  { label: 'Rose Gold', value: 'rose gold', hex: '#E19E95' },
  { label: 'Cream / Ivory / Pearl', value: 'pearl', hex: '#F5ECE0' },
  { label: 'Lavender / Lilac', value: 'lavender', hex: '#C5B0D6' },
  { label: 'Champagne / Gold', value: 'gold', hex: '#D4AF63' },
  { label: 'Black / Jet / Onyx', value: 'black', hex: '#141414' },
  { label: 'Brown / Chocolate', value: 'brown', hex: '#4B2E22' },
  { label: 'Beige / Sand / Taupe', value: 'beige', hex: '#D4BC9C' },
  { label: 'Maroon / Burgundy', value: 'maroon', hex: '#5D1E28' },
  { label: 'Navy Blue', value: 'navy', hex: '#1B2840' },
  { label: 'Emerald / Sage', value: 'emerald', hex: '#637A6B' },
];

export const CatalogView: React.FC = () => {
  const {
    filteredProducts,
    filters,
    setSearchQuery,
    setSelectedCategory,
    setSelectedSubCategory,
    setSelectedBrand,
    setMaxPrice,
    setSelectedSize,
    setSelectedColor,
    setSortBy,
    resetFilters,
    navigate,
  } = useStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    return initLuxuryScrollAnimations(containerRef.current);
  }, []);

  const activeCategoryObj = CATEGORIES.find((c) => c.id === filters.selectedCategory);
  const hasActiveFilters =
    filters.searchQuery.trim() !== '' ||
    filters.selectedCategory !== 'all' ||
    filters.selectedSubCategory !== 'all' ||
    filters.selectedBrand !== 'all' ||
    filters.maxPrice < 1500 ||
    filters.selectedSize !== 'all' ||
    filters.selectedColor !== 'all';

  return (
    <div
      ref={containerRef}
      className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14"
    >
      {/* Page Title & Search Bar */}
      <div className="border-b border-[#F0D5DF] pb-8">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C5A059]">
          Manty Queen Boutique Catalog
        </p>
        <div className="mt-2 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-4xl font-medium text-[#33272B] sm:text-5xl">
              {filters.selectedBrand !== 'all'
                ? `${filters.selectedBrand} Collection`
                : activeCategoryObj
                  ? activeCategoryObj.name
                  : 'All Collections'}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#6D5B61]">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Explore luxury dresses, embroidered abayas, bridal couture, pastel handbags, hair bows, skincare rituals, makeup favorites, and ribbon-wrapped gift collections.'}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D5B61]" />
              <input
                type="search"
                value={filters.searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search bags, lip oil, gifts, abayas..."
                aria-label="Filter products by keyword"
                className="h-11 w-full rounded-lg border border-[#F0D5DF] bg-white pl-10 pr-4 text-sm text-[#33272B] placeholder:text-[#6D5B61] focus:border-[#D98FA5] focus:outline-none"
              />
            </div>

            <select
              value={filters.sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-11 rounded-lg border border-[#F0D5DF] bg-white px-4 text-xs font-medium text-[#33272B] focus:border-[#D98FA5] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="top-rated">Sort: Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Strip + Dedicated Page Shortcuts */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              filters.selectedCategory === 'all'
                ? 'bg-[#C4728C] text-white'
                : 'border border-[#F0D5DF] bg-white text-[#6D5B61] hover:border-[#D98FA5] hover:text-[#33272B]'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id as CategoryId)}
              className={`rounded-lg px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                filters.selectedCategory === cat.id
                  ? 'bg-[#C4728C] text-white'
                  : 'border border-[#F0D5DF] bg-white text-[#6D5B61] hover:border-[#D98FA5] hover:text-[#33272B]'
              }`}
            >
              {cat.name}
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigate('dresses')}
            className="rounded-lg border border-[#D98FA5]/60 bg-[#FDF0F4] px-4 py-2 text-xs font-semibold text-[#33272B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C4728C] hover:text-white"
          >
            Dresses Salon
          </button>
          <button
            type="button"
            onClick={() => navigate('koria-abayas')}
            className="rounded-lg border border-[#D98FA5]/60 bg-[#FDF0F4] px-4 py-2 text-xs font-semibold text-[#33272B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C4728C] hover:text-white"
          >
            Koria Abayas
          </button>
          <button
            type="button"
            onClick={() => navigate('wedding')}
            className="rounded-lg border border-[#D98FA5]/60 bg-[#FDF0F4] px-4 py-2 text-xs font-semibold text-[#33272B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C4728C] hover:text-white"
          >
            Wedding Salon
          </button>
          <button
            type="button"
            onClick={() => navigate('makeup')}
            className="rounded-lg border border-[#D98FA5]/60 bg-[#FDF0F4] px-4 py-2 text-xs font-semibold text-[#33272B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#C4728C] hover:text-white"
          >
            Makeup Boutique
          </button>
        </div>
      </div>

      {/* Main Content: Filter Sidebar + Grid */}
      <div className="mt-8 flex flex-col gap-10 lg:flex-row">
        <div className="flex items-center justify-between lg:hidden">
          <span className="text-xs font-medium tabular-nums text-[#6D5B61]">
            Showing {filteredProducts.length} pieces
          </span>
          <button
            type="button"
            onClick={() => setShowMobileFilters((p) => !p)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#F0D5DF] bg-white px-4 py-2 text-xs font-medium text-[#33272B]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{showMobileFilters ? 'Hide Filters' : 'Filters'}</span>
          </button>
        </div>

        {/* Filter Sidebar */}
        <aside
          className={`w-full shrink-0 space-y-8 rounded-2xl border border-[#F0D5DF] bg-white p-6 shadow-[0_10px_28px_-18px_rgba(196,114,140,0.2)] lg:block lg:h-fit lg:w-64 ${
            showMobileFilters ? 'block' : 'hidden'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#F0D5DF] pb-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#33272B]">
              Refine By
            </h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#C4728C] hover:underline"
              >
                <X className="h-3 w-3" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {/* Jewellery Type Filter */}
          {(filters.selectedCategory === 'all' || filters.selectedCategory === 'jewelry') && (
            <div>
              <p className="text-xs font-semibold text-[#33272B]">Jewellery Style</p>
              <div className="mt-3 max-h-56 space-y-1 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => setSelectedSubCategory('all')}
                  className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                    filters.selectedSubCategory === 'all'
                      ? 'bg-[#FDF0F4] font-semibold text-[#D15677]'
                      : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                  }`}
                >
                  All Jewellery
                </button>
                {JEWELRY_SUBCATEGORIES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setSelectedCategory('jewelry');
                      setSelectedSubCategory(type);
                    }}
                    className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                      filters.selectedSubCategory === type
                        ? 'bg-[#FDF0F4] font-semibold text-[#D15677]'
                        : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Makeup Product Type Filter */}
          {(filters.selectedCategory === 'all' ||
            filters.selectedCategory === 'flormar' ||
            filters.selectedCategory === 'makeup-cosmetics') && (
            <div>
              <p className="text-xs font-semibold text-[#33272B]">Beauty Product Type</p>
              <div className="mt-3 max-h-56 space-y-1 overflow-y-auto pr-1">
                <button
                  type="button"
                  onClick={() => setSelectedSubCategory('all')}
                  className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                    filters.selectedSubCategory === 'all'
                      ? 'bg-[#FDF0F4] font-semibold text-[#D15677]'
                      : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                  }`}
                >
                  All Product Types
                </button>
                {MAKEUP_PRODUCT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSelectedSubCategory(type)}
                    className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                      filters.selectedSubCategory === type
                        ? 'bg-[#FDF0F4] font-semibold text-[#D15677]'
                        : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Brand Filter */}
          <div>
            <p className="text-xs font-semibold text-[#33272B]">Brand</p>
            <div className="mt-3 space-y-1.5">
              <button
                type="button"
                onClick={() => setSelectedBrand('all')}
                className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                  filters.selectedBrand === 'all'
                    ? 'bg-[#FDF0F4] font-semibold text-[#C4728C]'
                    : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                }`}
              >
                All Brands
              </button>
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(brand)}
                  className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                    filters.selectedBrand === brand
                      ? 'bg-[#FDF0F4] font-semibold text-[#C4728C]'
                      : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Price Filter */}
          <div>
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="price-range" className="font-semibold text-[#33272B]">
                Max Price
              </label>
              <span className="tabular-nums font-medium text-[#6D5B61]">
                Up to ${filters.maxPrice}
              </span>
            </div>
            <input
              id="price-range"
              type="range"
              min={20}
              max={1500}
              step={20}
              value={filters.maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="mt-3 w-full accent-[#C4728C]"
            />
            <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[#6D5B61]">
              <span>$20</span>
              <span>$750</span>
              <span>$1,500</span>
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <p className="text-xs font-semibold text-[#33272B]">Size / Format</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {SIZE_OPTIONS.map((size) => {
                const active = filters.selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[40px] rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#C4728C] text-white'
                        : 'border border-[#F0D5DF] bg-[#FDF6F9] text-[#6D5B61] hover:border-[#D98FA5] hover:text-[#33272B]'
                    }`}
                  >
                    {size === 'all' ? 'All' : size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color Filter */}
          <div>
            <p className="text-xs font-semibold text-[#33272B]">Shade / Color Family</p>
            <div className="mt-3 space-y-1.5">
              {COLOR_OPTIONS.map((color) => {
                const active = filters.selectedColor === color.value;
                return (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left text-xs transition-colors ${
                      active
                        ? 'bg-[#FDF0F4] font-semibold text-[#C4728C]'
                        : 'text-[#6D5B61] hover:bg-[#FDF6F9] hover:text-[#33272B]'
                    }`}
                  >
                    {color.hex ? (
                      <span
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-[#33272B]/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    ) : (
                      <span className="h-3.5 w-3.5 shrink-0 rounded-full border border-dashed border-[#6D5B61]" />
                    )}
                    <span>{color.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <div className="mb-6 hidden items-center justify-between lg:flex">
            <span className="text-xs font-medium tabular-nums text-[#6D5B61]">
              Showing {filteredProducts.length} curated pieces
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#F0D5DF] bg-white px-6 py-20 text-center">
              <h2 className="font-display text-3xl font-medium text-[#33272B]">
                No pieces match your current filters
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#6D5B61]">
                Try expanding your price ceiling, switching brand or shade filters, or clearing
                the search keyword.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-lg bg-[#C4728C] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#B05E77]"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
