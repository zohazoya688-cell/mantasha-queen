import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, buildWhatsAppChatUrl } from '../config/whatsapp';
import { Product, ProductColor } from '../types/store';
import { prefersReducedMotion } from '../utils/gsapAnimations';
import { ProductImage } from './ProductImage';

gsap.registerPlugin(ScrollTrigger);

interface ShowcaseEntry {
  productId: string;
  groupId: string;
  groupLabel: string;
}

const SHOWCASE_SEQUENCE: ShowcaseEntry[] = [
  {
    productId: 'mq-ir-01',
    groupId: 'iranian-abayas',
    groupLabel: 'Iranian Abayas',
  },
  {
    productId: 'mq-ir-09',
    groupId: 'butterfly-abayas',
    groupLabel: 'Butterfly Abayas',
  },
  {
    productId: 'mq-ir-11',
    groupId: 'butterfly-abayas',
    groupLabel: 'Butterfly Abayas',
  },
  {
    productId: 'mq-kr-01',
    groupId: 'koria-abayas',
    groupLabel: 'Koria Embroidered',
  },
  {
    productId: 'mq-kr-02',
    groupId: 'koria-abayas',
    groupLabel: 'Koria Embroidered',
  },
  {
    productId: 'mq-wd-01',
    groupId: 'wedding-gowns',
    groupLabel: 'Wedding & Gowns',
  },
  {
    productId: 'mq-gn-01',
    groupId: 'wedding-gowns',
    groupLabel: 'Wedding & Gowns',
  },
  {
    productId: 'mq-fl-01',
    groupId: 'makeup',
    groupLabel: 'Makeup & Cosmetics',
  },
  {
    productId: 'mq-mk-01',
    groupId: 'makeup',
    groupLabel: 'Makeup & Cosmetics',
  },
  {
    productId: 'mq-sk-01',
    groupId: 'skincare',
    groupLabel: 'Skincare',
  },
  {
    productId: 'mq-jw-02',
    groupId: 'jewelry-accessories',
    groupLabel: 'Jewelry & Accessories',
  },
  {
    productId: 'mq-sc-01',
    groupId: 'jewelry-accessories',
    groupLabel: 'Jewelry & Accessories',
  },
];

const SHOWCASE_GROUPS = [
  { id: 'iranian-abayas', label: 'Iranian Abayas' },
  { id: 'butterfly-abayas', label: 'Butterfly Abayas' },
  { id: 'koria-abayas', label: 'Koria Embroidered' },
  { id: 'wedding-gowns', label: 'Wedding & Gowns' },
  { id: 'makeup', label: 'Makeup & Cosmetics' },
  { id: 'skincare', label: 'Skincare' },
  { id: 'jewelry-accessories', label: 'Jewelry & Accessories' },
];

interface ShowcaseCardProps {
  product: Product;
  index: number;
  groupLabel: string;
  isActive: boolean;
}

const ShowcaseCard: React.FC<ShowcaseCardProps> = ({
  product,
  index,
  groupLabel,
  isActive,
}) => {
  const { navigate, addToCart, whatsappNumber } = useStore();

  const defaultSize = product.sizes.includes('M')
    ? 'M'
    : product.sizes[0] || 'One Size';

  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const whatsappUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    buildProductWhatsAppMessage(product, selectedSize, selectedColor, 1)
  );

  const indexLabel = String(index + 1).padStart(2, '0');

  return (
    <article
      data-showcase-card
      className={`group flex w-[82vw] shrink-0 snap-start flex-col border transition-colors duration-300 sm:w-[360px] lg:w-[385px] ${
        isActive
          ? 'border-[#C5A472] bg-[#FAF8F5]'
          : 'border-[#E6DFD5]/75 bg-[#FAF8F5]/95 hover:border-[#C5A472]'
      }`}
    >
      {/* Large Editorial Visual */}
      <div
        onClick={() => navigate('product', { productId: product.id })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            navigate('product', { productId: product.id });
          }
        }}
        aria-label={`Inspect ${product.name}`}
        className="relative h-[205px] w-full cursor-pointer overflow-hidden bg-[#F2EDE7] sm:h-[215px] lg:h-[225px]"
      >
        <div data-showcase-img className="h-full w-full">
          <ProductImage
            src={product.image}
            alt={product.name}
            focusClass={product.imageFocus}
            fallbackTitle={product.name}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          {/* Clean Unboxed Metadata */}
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B625B]">
            <span className="truncate font-medium tracking-wide text-[#9A7440]">
              {indexLabel} <span aria-hidden="true">·</span> {groupLabel}
            </span>
            <span className="shrink-0 truncate">
              {product.brand} <span aria-hidden="true">·</span> {product.subCategory}
            </span>
          </div>

          {/* Product Name & Price */}
          <div className="mt-1.5 flex items-start justify-between gap-3">
            <h3 className="line-clamp-1 font-display text-xl font-medium leading-tight text-[#1C1917] sm:text-2xl">
              <button
                type="button"
                onClick={() => navigate('product', { productId: product.id })}
                className="text-left transition-colors hover:text-[#9A7440] focus-visible:outline-2 focus-visible:outline-[#9A7440]"
              >
                {product.name}
              </button>
            </h3>
            <div className="shrink-0 text-right tabular-nums">
              <p className="text-sm font-semibold text-[#1C1917] sm:text-base">
                ${product.price.toFixed(2)}
              </p>
              {product.originalPrice && (
                <p className="text-[11px] text-[#6B625B] line-through">
                  ${product.originalPrice.toFixed(2)}
                </p>
              )}
            </div>
          </div>

          {/* Interactive Colors & Sizes Selectors */}
          <div className="mt-3 space-y-2 border-t border-[#E6DFD5] pt-2.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-medium text-[#6B625B]">
                Color: <span className="text-[#1C1917]">{selectedColor.name}</span>
              </span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Select color">
                {product.colors.map((color) => {
                  const activeColor = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      title={color.name}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={activeColor}
                      className={`h-5 w-5 rounded-full border transition-transform ${
                        activeColor
                          ? 'scale-110 border-[#1C1917] ring-2 ring-[#9A7440] ring-offset-1'
                          : 'border-[#1C1917]/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-[#6B625B]">Sizes:</span>
              <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Select size">
                {product.sizes.slice(0, 5).map((size) => {
                  const activeSize = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={activeSize}
                      className={`min-w-[30px] border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                        activeSize
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#FAF8F5]'
                          : 'border-[#E6DFD5] bg-white text-[#1C1917] hover:border-[#9A7440]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="mt-5 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            className="flex min-h-[40px] items-center justify-center gap-1.5 border border-[#1C1917] bg-white px-2.5 py-2 text-[11px] font-semibold text-[#1C1917] whitespace-nowrap transition-colors hover:bg-[#1C1917] hover:text-[#FAF8F5]"
          >
            <Eye className="h-3.5 w-3.5 shrink-0" />
            <span>View</span>
          </button>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex min-h-[40px] items-center justify-center gap-1.5 bg-[#1C1917] px-2.5 py-2 text-[11px] font-semibold text-[#FAF8F5] whitespace-nowrap transition-colors hover:bg-[#9A7440]"
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] items-center justify-center gap-1.5 bg-[#0F4C3A] px-2.5 py-2 text-[11px] font-semibold text-[#FAF6EE] whitespace-nowrap transition-colors hover:bg-[#0B3A2C]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
};

export const HorizontalPinShowcase: React.FC = () => {
  const { products, navigate, isPromoBannerVisible } = useStore();

  const pinSectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressRailRef = useRef<HTMLDivElement>(null);
  const progressNeedleRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  const showcaseItems = useMemo(() => {
    return SHOWCASE_SEQUENCE.map((entry) => {
      const product = products.find((p) => p.id === entry.productId);
      if (!product) return null;
      return { ...entry, product };
    }).filter((item): item is ShowcaseEntry & { product: Product } => Boolean(item));
  }, [products]);

  const activeItem = showcaseItems[activeIndex] || showcaseItems[0];

  const syncProgressUI = (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));

    if (progressBarRef.current) {
      gsap.set(progressBarRef.current, { scaleX: clamped });
    }

    if (progressNeedleRef.current && progressRailRef.current) {
      const travelWidth = Math.max(progressRailRef.current.clientWidth - 10, 0);
      gsap.set(progressNeedleRef.current, { x: clamped * travelWidth });
    }

    const total = Math.max(showcaseItems.length - 1, 1);
    const nextIdx = Math.min(showcaseItems.length - 1, Math.max(0, Math.round(clamped * total)));
    const nextPct = Math.round(clamped * 100);

    setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    setProgressPercent((prev) => (prev === nextPct ? prev : nextPct));
  };

  useEffect(() => {
    const section = pinSectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track || showcaseItems.length === 0) {
      return;
    }

    if (prefersReducedMotion()) {
      scrollTriggerRef.current = null;
      return;
    }

    const getStickyHeaderOffset = () => {
      const navWrapper = document.querySelector('header')?.parentElement;
      return navWrapper ? Math.round(navWrapper.getBoundingClientRect().height) : 64;
    };

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollDistance = () => {
        const overflow = track.scrollWidth - viewport.clientWidth;
        return Math.max(overflow, 320);
      };

      const horizontalTween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          scrub: 0.75,
          refreshPriority: 1,
          invalidateOnRefresh: true,
          start: () => `top ${getStickyHeaderOffset()}px`,
          end: () => `+=${getScrollDistance()}`,
          onUpdate: (self) => {
            syncProgressUI(self.progress);
          },
        },
      });

      scrollTriggerRef.current = horizontalTween.scrollTrigger || null;

      // Subtle card image depth reveal as each card enters the horizontal viewport
      const cardImages = track.querySelectorAll<HTMLElement>('[data-showcase-img]');
      cardImages.forEach((imgEl) => {
        gsap.fromTo(
          imgEl,
          { scale: 1.07 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: imgEl,
              containerAnimation: horizontalTween,
              start: 'left 92%',
              end: 'center 55%',
              scrub: true,
            },
          }
        );
      });

      return () => {
        scrollTriggerRef.current = null;
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => {
      scrollTriggerRef.current = null;
      mm.revert();
    };
  }, [showcaseItems.length, isPromoBannerVisible]);

  // Keep mobile / reduced-motion horizontal scroll synced with the lateral pin indicator
  const handleMobileScroll = () => {
    if (scrollTriggerRef.current) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;
    syncProgressUI(viewport.scrollLeft / maxScroll);
  };

  const scrollToIndex = (targetIndex: number) => {
    const clampedIndex = Math.max(0, Math.min(showcaseItems.length - 1, targetIndex));
    const st = scrollTriggerRef.current;

    if (st) {
      const ratio = showcaseItems.length > 1 ? clampedIndex / (showcaseItems.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * ratio;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const cards = track.querySelectorAll<HTMLElement>('[data-showcase-card]');
    const targetCard = cards[clampedIndex];
    if (targetCard) {
      viewport.scrollTo({
        left: targetCard.offsetLeft - 16,
        behavior: 'smooth',
      });
    }
  };

  const jumpToGroup = (groupId: string) => {
    const targetIdx = showcaseItems.findIndex((item) => item.groupId === groupId);
    if (targetIdx !== -1) {
      scrollToIndex(targetIdx);
    }
  };

  return (
    <section
      ref={pinSectionRef}
      aria-label="Manty Queen animated horizontal product showcase"
      className="relative overflow-hidden border-y border-[#2D2824] bg-[#171412] py-5 text-[#FAF8F5] lg:py-6"
    >
      {/* Top Header & Category Quick-Jump Controls */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D8B57C]">
              Lateral Pin Runway <span aria-hidden="true">·</span> Scroll to Glide
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium leading-tight text-[#FAF6EE] sm:text-3xl lg:text-4xl">
              The Manty Queen{' '}
              <span className="italic font-normal text-[#D8B57C]">Signature Showcase</span>
            </h2>
          </div>

          {/* Active Station Readout & Prev/Next Stepper */}
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <div className="text-left sm:text-right">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#C5A472]">
                {activeItem?.groupLabel}
              </p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#FAF8F5]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(showcaseItems.length).padStart(2, '0')}
                <span className="ml-2 text-xs font-normal text-[#FAF8F5]/65">
                  ({progressPercent}%)
                </span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous showcase item"
                className="flex h-10 w-10 items-center justify-center border border-[#FAF8F5]/25 text-[#FAF8F5] transition-colors hover:border-[#C5A472] hover:text-[#C5A472] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={activeIndex === showcaseItems.length - 1}
                aria-label="Next showcase item"
                className="flex h-10 w-10 items-center justify-center border border-[#FAF8F5]/25 text-[#FAF8F5] transition-colors hover:border-[#C5A472] hover:text-[#C5A472] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Jump Tabs */}
        <div
          role="tablist"
          aria-label="Jump to showcase collection"
          className="mt-3.5 flex items-center gap-2 overflow-x-auto pb-1"
        >
          {SHOWCASE_GROUPS.map((group) => {
            const isCurrentGroup = activeItem?.groupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isCurrentGroup}
                onClick={() => jumpToGroup(group.id)}
                className={`border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isCurrentGroup
                    ? 'border-[#C5A472] bg-[#C5A472] text-[#171412]'
                    : 'border-[#FAF8F5]/20 bg-[#FAF8F5]/5 text-[#FAF8F5]/85 hover:border-[#C5A472]/70 hover:text-[#FAF8F5]'
                }`}
              >
                {group.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => navigate('catalog', { category: 'all' })}
            className="ml-auto inline-flex items-center gap-1.5 border border-transparent px-3 py-1.5 text-xs font-semibold text-[#C5A472] whitespace-nowrap shrink-0 transition-colors hover:text-[#FAF8F5]"
          >
            <span>Shop Full Catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Horizontal Track Viewport */}
      <div
        ref={viewportRef}
        onScroll={handleMobileScroll}
        className="mt-4 overflow-x-auto scroll-smooth snap-x snap-mandatory md:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-5 px-4 sm:gap-6 sm:px-6 lg:gap-7 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pr-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]"
        >
          {showcaseItems.map((item, idx) => (
            <ShowcaseCard
              key={item.product.id}
              product={item.product}
              index={idx}
              groupLabel={item.groupLabel}
              isActive={activeIndex === idx}
            />
          ))}
        </div>
      </div>

      {/* Lateral Pin Indicator Rail */}
      <div className="mx-auto mt-5 max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-3">
          {/* Numbered Lateral Station Markers */}
          <div className="flex items-center justify-between gap-1">
            {showcaseItems.map((item, idx) => {
              const isCurrent = activeIndex === idx;
              const isPassed = idx <= activeIndex;
              return (
                <button
                  key={item.product.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Jump to slide ${idx + 1}: ${item.product.name}`}
                  className="group flex flex-1 flex-col items-center gap-1.5 py-1 focus-visible:outline-2 focus-visible:outline-[#C5A472]"
                >
                  <span
                    className={`text-[11px] font-medium tabular-nums transition-colors ${
                      isCurrent
                        ? 'font-semibold text-[#C5A472]'
                        : isPassed
                          ? 'text-[#FAF8F5]/75'
                          : 'text-[#FAF8F5]/35 group-hover:text-[#FAF8F5]/70'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`h-2 w-[1px] transition-all ${
                      isCurrent
                        ? 'h-3 bg-[#C5A472]'
                        : isPassed
                          ? 'bg-[#C5A472]/55'
                          : 'bg-[#FAF8F5]/20 group-hover:bg-[#FAF8F5]/50'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Continuous Lateral Progress Track + Sliding Pin Needle */}
          <div
            ref={progressRailRef}
            className="relative h-1 w-full bg-[#FAF8F5]/15"
            role="progressbar"
            aria-label="Horizontal gallery scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPercent}
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left scale-x-0 bg-[#C5A472]"
            />
            <div
              ref={progressNeedleRef}
              aria-hidden="true"
              className="absolute -top-1 left-0 h-3 w-2.5 bg-[#FAF8F5] shadow-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
