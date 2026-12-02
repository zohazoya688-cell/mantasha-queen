import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CategoryId, RouteView } from '../types/store';

export const Navbar: React.FC = () => {
  const {
    activeView,
    filters,
    navigate,
    setSearchQuery,
    cartCount,
    setIsCartOpen,
    wishlistIds,
    isPromoBannerVisible,
    dismissPromoBanner,
  } = useStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(filters.searchQuery);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    navigate('catalog');
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (view: RouteView, category?: CategoryId | 'all') => {
    setSearchQuery('');
    setLocalSearch('');
    navigate(view, category ? { category, brand: 'all' } : undefined);
    setIsMobileMenuOpen(false);
  };

  const navItems: {
    label: string;
    view: RouteView;
    category?: CategoryId | 'all';
    isActive: boolean;
  }[] = [
    {
      label: 'Dresses',
      view: 'dresses',
      isActive: activeView === 'dresses',
    },
    {
      label: 'Abayas',
      view: 'abayas',
      isActive: activeView === 'abayas' || activeView === 'koria-abayas',
    },
    {
      label: 'Wedding',
      view: 'wedding',
      isActive: activeView === 'wedding',
    },
    {
      label: 'Jewellery',
      view: 'catalog',
      category: 'jewelry',
      isActive: activeView === 'catalog' && filters.selectedCategory === 'jewelry',
    },
    {
      label: 'Beauty',
      view: 'makeup',
      isActive:
        activeView === 'makeup' ||
        (activeView === 'catalog' && filters.selectedCategory === 'beauty-skincare'),
    },
    {
      label: 'Accessories',
      view: 'catalog',
      category: 'accessories',
      isActive: activeView === 'catalog' && filters.selectedCategory === 'accessories',
    },
    {
      label: 'Gifts',
      view: 'catalog',
      category: 'gift-collections',
      isActive: activeView === 'catalog' && filters.selectedCategory === 'gift-collections',
    },
  ];

  return (
    <div className="sticky top-0 z-40 w-full bg-[#0B0B0B]/95 backdrop-blur-md">
      {/* Slim Dismissible Promo Bar */}
      {isPromoBannerVisible && (
        <div className="flex h-9 items-center justify-between border-b border-white/10 bg-[#141112] px-4 text-xs text-[#FFFBE6] sm:px-6 lg:px-10">
          <span className="hidden sm:inline" />
          <p className="truncate text-center tracking-wide">
            Complimentary shipping over $150 <span aria-hidden="true">·</span> Seasonal offer{' '}
            <span className="font-semibold text-[#FF8BA7]">QUEEN15</span>{' '}
            <span aria-hidden="true">·</span> Direct WhatsApp concierge available
          </p>
          <button
            type="button"
            onClick={dismissPromoBanner}
            aria-label="Dismiss promotional announcement"
            className="ml-3 flex h-7 w-7 shrink-0 items-center justify-center text-[#FFFBE6]/70 transition-colors hover:text-[#FF8BA7]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Clean 3-Zone Header */}
      <header className="border-b border-[#F8DDE5]/15 bg-[#0B0B0B]/95">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6 lg:px-10">
          {/* Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[#FFFBE6] lg:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-2xl font-semibold tracking-wider text-[#FFFBE6] whitespace-nowrap shrink-0 transition-colors hover:text-[#FF8BA7] focus-visible:outline-2 focus-visible:outline-[#FF8BA7]"
            >
              MANTY QUEEN
            </button>
          </div>

          {/* Zone 2: Concise Single-Line Category Links */}
          <nav
            aria-label="Primary collections"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium text-[#F8DDE5]/80"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view, item.category)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#FF8BA7] ${
                  item.isActive ? 'font-semibold text-[#FFFBE6]' : ''
                }`}
              >
                {item.label}
                {item.isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#FF8BA7]" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search, Wishlist, Account & Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center">
                <input
                  type="search"
                  value={localSearch}
                  onChange={(e) => {
                    setLocalSearch(e.target.value);
                    setSearchQuery(e.target.value);
                  }}
                  placeholder="Search dresses, bags, gifts..."
                  autoFocus
                  className="h-9 w-52 rounded-l-lg border border-[#F8DDE5]/30 bg-[#181415] px-3 text-xs text-[#FFFBE6] placeholder:text-[#F8DDE5]/55 focus:border-[#FF8BA7] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-9 w-9 items-center justify-center rounded-r-lg border border-l-0 border-[#F8DDE5]/30 bg-[#181415] text-[#F8DDE5]/70 hover:text-[#FFFBE6]"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Open product search"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#FFFBE6] transition-colors hover:bg-white/10 hover:text-[#FF8BA7]"
              >
                <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </button>
            )}

            <button
              type="button"
              onClick={() => navigate('wishlist')}
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#FFFBE6] transition-colors hover:bg-white/10 hover:text-[#FF8BA7]"
            >
              <Heart
                className={`h-[18px] w-[18px] ${
                  activeView === 'wishlist' ? 'fill-[#FF8BA7] text-[#FF8BA7]' : ''
                }`}
                strokeWidth={1.6}
              />
              {wishlistIds.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#FF8BA7] px-1 text-[10px] font-bold tabular-nums text-[#0B0B0B]">
                  {wishlistIds.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => navigate('account')}
              aria-label="Customer account and orders"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/10 hover:text-[#FF8BA7] ${
                activeView === 'account' ? 'text-[#FF8BA7]' : 'text-[#FFFBE6]'
              }`}
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="ml-1 flex h-10 items-center gap-2 rounded-full bg-[#FF8BA7] px-4 text-xs font-semibold tracking-wide text-[#0B0B0B] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F8DDE5]"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="border-t border-[#F8DDE5]/15 bg-[#121011] px-4 py-5 lg:hidden">
            <form onSubmit={handleSearchSubmit} className="mb-4 flex gap-2">
              <input
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search Manty Queen..."
                className="h-11 flex-1 rounded-lg border border-[#F8DDE5]/25 bg-[#1C1819] px-3.5 text-sm text-[#FFFBE6] placeholder:text-[#F8DDE5]/55 focus:border-[#FF8BA7] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 rounded-lg bg-[#FF8BA7] px-5 text-xs font-semibold text-[#0B0B0B]"
              >
                Search
              </button>
            </form>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <button
                type="button"
                onClick={() => handleNavClick('dresses')}
                className="flex min-h-[44px] items-center rounded-lg border border-[#F8DDE5]/20 bg-[#1B1718] px-3 text-left text-xs font-semibold text-[#FFFBE6]"
              >
                Dresses Collection
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('abayas')}
                className="flex min-h-[44px] items-center rounded-lg border border-[#F8DDE5]/20 bg-[#1B1718] px-3 text-left text-xs font-semibold text-[#FFFBE6]"
              >
                Abaya Collection
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('koria-abayas')}
                className="flex min-h-[44px] items-center rounded-lg border border-[#F8DDE5]/20 bg-[#1B1718] px-3 text-left text-xs font-semibold text-[#FFFBE6]"
              >
                Koria Abayas
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('wedding')}
                className="flex min-h-[44px] items-center rounded-lg border border-[#F8DDE5]/20 bg-[#1B1718] px-3 text-left text-xs font-semibold text-[#FFFBE6]"
              >
                Wedding Collection
              </button>
              <button
                type="button"
                onClick={() => handleNavClick('makeup')}
                className="flex min-h-[44px] items-center rounded-lg border border-[#F8DDE5]/20 bg-[#1B1718] px-3 text-left text-xs font-semibold text-[#FFFBE6]"
              >
                Makeup Collection
              </button>
              {(
                [
                  { label: 'Fine Jewellery', id: 'jewelry' as const },
                  { label: 'Cute Accessories', id: 'accessories' as const },
                  { label: 'Gift Collections', id: 'gift-collections' as const },
                  { label: 'Beauty & Skincare', id: 'beauty-skincare' as const },
                  { label: 'Shop All Catalog', id: 'all' as const },
                ]
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleNavClick('catalog', cat.id)}
                  className="flex min-h-[44px] items-center rounded-lg border border-[#F8DDE5]/20 bg-[#1B1718] px-3 text-left text-xs font-medium text-[#F8DDE5]"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
