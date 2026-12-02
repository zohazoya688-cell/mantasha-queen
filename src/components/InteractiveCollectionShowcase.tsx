import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  IMG_BRIDAL_GOWN,
  IMG_BUTTERFLY_ABAYA,
  IMG_DRESS_PARTY,
  IMG_JEW_GOLD_NECKLACES,
  IMG_MAKEUP_BANNER,
  IMG_SKINCARE_EDITORIAL,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { prefersReducedMotion } from '../utils/gsapAnimations';
import { ProductImage } from './ProductImage';

gsap.registerPlugin(ScrollTrigger);

interface CollectionSlide {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  focusClass: string;
  ctaLabel: string;
  onShop: () => void;
}

export const InteractiveCollectionShowcase: React.FC = () => {
  const { navigate, isPromoBannerVisible } = useStore();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const collections: CollectionSlide[] = [
    {
      id: 'dresses',
      index: '01',
      kicker: 'Signature Womenswear',
      title: 'Dresses',
      description:
        'Sculpted Italian satin party dresses, tailored silk formals, embroidered silhouettes, and royal Pakistani couture.',
      image: IMG_DRESS_PARTY,
      focusClass: 'object-[50%_18%]',
      ctaLabel: 'Shop Now',
      onShop: () => navigate('dresses'),
    },
    {
      id: 'abayas',
      index: '02',
      kicker: 'Modest Luxury',
      title: 'Abayas',
      description:
        'Fluid Iranian black silk abayas, billowing butterfly silhouettes, and Korean Nida Koria designs with matching hijabs.',
      image: IMG_BUTTERFLY_ABAYA,
      focusClass: 'object-[50%_18%]',
      ctaLabel: 'Shop Now',
      onShop: () => navigate('abayas'),
    },
    {
      id: 'wedding',
      index: '03',
      kicker: 'Bridal & Ceremonial',
      title: 'Wedding',
      description:
        'Botanical ivory bridal gowns, hand-beaded pearl engagement dresses, nikah couture, and formal reception looks.',
      image: IMG_BRIDAL_GOWN,
      focusClass: 'object-[42%_18%]',
      ctaLabel: 'Shop Now',
      onShop: () => navigate('wedding'),
    },
    {
      id: 'jewelry',
      index: '04',
      kicker: 'Pearls & 18k Gold',
      title: 'Jewellery',
      description:
        'Delicate gold necklaces, freshwater pearl drops, heart & butterfly pendants, rose-gold suites, and bridal heirlooms.',
      image: IMG_JEW_GOLD_NECKLACES,
      focusClass: 'object-center',
      ctaLabel: 'Shop Now',
      onShop: () => navigate('catalog', { category: 'jewelry' }),
    },
    {
      id: 'makeup',
      index: '05',
      kicker: 'Beauty Atelier',
      title: 'Makeup',
      description:
        'Glossy pink lip oils, velvet rose lip balms, dewy cream blushes, cute mini perfumes, and Flormar complexion icons.',
      image: IMG_MAKEUP_BANNER,
      focusClass: 'object-center',
      ctaLabel: 'Shop Now',
      onShop: () => navigate('makeup'),
    },
    {
      id: 'skincare',
      index: '06',
      kicker: 'Botanical Glow',
      title: 'Skincare',
      description:
        'Rosewater hydrating face serums, gentle cloud cleansers, whipped pearl night creams, SPF 50, and pink travel kits.',
      image: IMG_SKINCARE_EDITORIAL,
      focusClass: 'object-center',
      ctaLabel: 'Shop Now',
      onShop: () => navigate('catalog', { category: 'beauty-skincare' }),
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track || prefersReducedMotion()) {
      scrollTriggerRef.current = null;
      return;
    }

    const getStickyOffset = () => {
      const navWrapper = document.querySelector('header')?.parentElement;
      return navWrapper ? Math.round(navWrapper.getBoundingClientRect().height) : 64;
    };

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const getScrollDistance = () => {
        const overflow = track.scrollWidth - viewport.clientWidth;
        return Math.max(overflow, 360);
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
          invalidateOnRefresh: true,
          start: () => `top ${getStickyOffset()}px`,
          end: () => `+=${getScrollDistance()}`,
          onUpdate: (self) => {
            const total = collections.length - 1;
            const nextIdx = Math.min(total, Math.max(0, Math.round(self.progress * total)));
            setActiveIndex((prev) => (prev === nextIdx ? prev : nextIdx));
          },
        },
      });

      scrollTriggerRef.current = horizontalTween.scrollTrigger || null;

      // Smooth per-card image scale/parallax transition as each collection glides in
      const cardImgs = track.querySelectorAll<HTMLElement>('[data-collection-img]');
      cardImgs.forEach((imgEl) => {
        gsap.fromTo(
          imgEl,
          { scale: 1.09 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: imgEl,
              containerAnimation: horizontalTween,
              start: 'left 92%',
              end: 'center 52%',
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
  }, [collections.length, isPromoBannerVisible]);

  const handleMobileScroll = () => {
    if (scrollTriggerRef.current) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    if (maxScroll <= 0) return;
    const progress = viewport.scrollLeft / maxScroll;
    const idx = Math.min(
      collections.length - 1,
      Math.max(0, Math.round(progress * (collections.length - 1)))
    );
    setActiveIndex(idx);
  };

  const scrollToCollection = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(collections.length - 1, targetIdx));
    const st = scrollTriggerRef.current;

    if (st) {
      const ratio = collections.length > 1 ? clamped / (collections.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * ratio;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const cards = track.querySelectorAll<HTMLElement>('[data-collection-card]');
    const card = cards[clamped];
    if (card) {
      viewport.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' });
      setActiveIndex(clamped);
    }
  };

  return (
    <section
      id="interactive-collections"
      ref={sectionRef}
      aria-label="Interactive Manty Queen Fashion Collections"
      className="relative overflow-hidden border-t border-[#F8DDE5]/15 bg-[#0B0B0B] py-12 text-[#FFFBE6] lg:py-14"
    >
      {/* Subtle Ambient Pink Glow */}
      <div
        className="pointer-events-none absolute -right-28 top-10 h-80 w-80 rounded-full bg-[#FF8BA7]/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Section Header + Circular Arrow Navigation */}
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#FF8BA7]">
              Interactive Runway <span aria-hidden="true">·</span> Scroll or Glide
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#FFFBE6] sm:text-4xl lg:text-5xl">
              The Couture{' '}
              <span className="italic font-normal text-[#F8DDE5]">Collections</span>
            </h2>
          </div>

          <div className="flex items-center justify-between gap-6 sm:justify-end">
            {/* Quick Collection Tabs */}
            <div className="hidden items-center gap-2 xl:flex">
              {collections.map((col, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => scrollToCollection(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#FF8BA7] text-[#0B0B0B] font-semibold'
                        : 'border border-[#F8DDE5]/20 text-[#F8DDE5]/75 hover:border-[#FF8BA7] hover:text-[#FFFBE6]'
                    }`}
                  >
                    {col.index} · {col.title}
                  </button>
                );
              })}
            </div>

            {/* Circular Arrow Buttons */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold tabular-nums tracking-widest text-[#F8DDE5]/80">
                {String(activeIndex + 1).padStart(2, '0')} / {String(collections.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => scrollToCollection(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous collection"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F8DDE5]/35 bg-[#151213] text-[#FFFBE6] transition-all duration-200 hover:border-[#FF8BA7] hover:bg-[#FF8BA7] hover:text-[#0B0B0B] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCollection(activeIndex + 1)}
                disabled={activeIndex === collections.length - 1}
                aria-label="Next collection"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F8DDE5]/35 bg-[#151213] text-[#FFFBE6] transition-all duration-200 hover:border-[#FF8BA7] hover:bg-[#FF8BA7] hover:text-[#0B0B0B] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Collection Track */}
      <div
        ref={viewportRef}
        onScroll={handleMobileScroll}
        className="mt-8 overflow-x-auto scroll-smooth snap-x snap-mandatory md:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 px-4 sm:gap-8 sm:px-6 lg:gap-9 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))] lg:pr-[max(2.5rem,calc((100vw-1360px)/2+2.5rem))]"
        >
          {collections.map((col, idx) => {
            const isActive = activeIndex === idx;
            return (
              <article
                key={col.id}
                data-collection-card
                className={`group flex w-[85vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border transition-all duration-300 sm:w-[460px] lg:w-[540px] ${
                  isActive
                    ? 'border-[#FF8BA7]/70 bg-[#151213] shadow-[0_24px_60px_-24px_rgba(255,139,167,0.35)]'
                    : 'border-[#F8DDE5]/20 bg-[#121011] hover:border-[#FF8BA7]/60'
                }`}
              >
                {/* Large Fashion Photography */}
                <div
                  onClick={col.onShop}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      col.onShop();
                    }
                  }}
                  aria-label={`Open ${col.title} collection`}
                  className="relative aspect-[16/11] w-full cursor-pointer overflow-hidden bg-[#1D181A]"
                >
                  <div data-collection-img className="h-full w-full">
                    <ProductImage
                      src={col.image}
                      alt={`${col.title} collection photography`}
                      focusClass={col.focusClass}
                      fallbackTitle={col.title}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/75 via-[#0B0B0B]/15 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-5 top-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFFBE6]/90">
                    {col.index} <span aria-hidden="true" className="text-[#FF8BA7]">·</span> {col.kicker}
                  </span>
                </div>

                {/* Editorial Details + Shop Now Button */}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-3xl font-medium text-[#FFFBE6] transition-colors group-hover:text-[#FF8BA7] sm:text-4xl">
                      {col.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#F8DDE5]/80">
                      {col.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <button
                      type="button"
                      onClick={col.onShop}
                      className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#FF8BA7] px-7 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0B] whitespace-nowrap transition-colors duration-200 hover:bg-[#FFFBE6]"
                    >
                      <span>{col.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <span className="text-xs font-medium tracking-wider text-[#F8DDE5]/65">
                      Explore Collection
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
