import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MessageCircle, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, buildWhatsAppChatUrl } from '../config/whatsapp';
import { Product } from '../types/store';
import { prefersReducedMotion } from '../utils/gsapAnimations';
import { ProductImage } from './ProductImage';

gsap.registerPlugin(ScrollTrigger);

interface DressShowcaseItem {
  id: string;
  categoryTitle: string;
  productId: string;
  tagline: string;
}

const DRESS_SHOWCASE_ITEMS: DressShowcaseItem[] = [
  {
    id: 'bridal',
    categoryTitle: 'Bridal Dresses',
    productId: 'mq-dr-03',
    tagline: 'Heirloom Silk Organza & Antique Zardozi',
  },
  {
    id: 'party',
    categoryTitle: 'Party Wear Dresses',
    productId: 'mq-dr-01',
    tagline: 'Sculpted Pleats & Italian Satin Drapes',
  },
  {
    id: 'formal',
    categoryTitle: 'Formal Dresses',
    productId: 'mq-dr-05',
    tagline: 'French Crepe & Hand-Beaded Pearl Cuffs',
  },
  {
    id: 'casual',
    categoryTitle: 'Casual Dresses',
    productId: 'mq-dr-07',
    tagline: 'Belgian Linen-Silk & Sunlit Embroidery',
  },
  {
    id: 'luxury',
    categoryTitle: 'Luxury Dresses',
    productId: 'mq-dr-11',
    tagline: 'Royal Pakistani Pishwas & Kamkhab Jamawar',
  },
];

export const GsapDressPinShowcase: React.FC = () => {
  const { products, navigate, addToCart, whatsappNumber } = useStore();

  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const resolvedDresses = useMemo(() => {
    return DRESS_SHOWCASE_ITEMS.map((item) => {
      const product = products.find((p: Product) => p.id === item.productId) || products[0];
      return { ...item, product };
    });
  }, [products]);

  const activeItem = resolvedDresses[activeIndex] || resolvedDresses[0];
  const activeProduct = activeItem.product;

  const defaultSize = activeProduct.sizes.includes('M')
    ? 'M'
    : activeProduct.sizes[0] || 'One Size';
  const defaultColor = activeProduct.colors[0];

  const whatsappUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    buildProductWhatsAppMessage(activeProduct, defaultSize, defaultColor, 1)
  );

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const imagesWrap = imagesRef.current;

    if (!section || !container || !imagesWrap || prefersReducedMotion()) {
      return;
    }

    const imageElements = imagesWrap.querySelectorAll<HTMLElement>('[data-dress-img]');
    if (imageElements.length === 0) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const totalPanels = DRESS_SHOWCASE_ITEMS.length;
      const scrollDist = window.innerHeight * (totalPanels - 0.8);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
          start: 'top top',
          end: `+=${scrollDist}`,
          onUpdate: (self: ScrollTrigger) => {
            const progress = self.progress;
            const idx = Math.min(
              totalPanels - 1,
              Math.floor(progress * totalPanels + 0.05)
            );
            setActiveIndex((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      imageElements.forEach((imgEl, idx) => {
        if (idx === 0) {
          gsap.set(imgEl, { opacity: 1, scale: 1, zIndex: 10 });
          return;
        }

        const startTime = idx / totalPanels;
        tl.fromTo(
          imgEl,
          { opacity: 0, scale: 1.06, zIndex: 5 },
          { opacity: 1, scale: 1, zIndex: 20, duration: 0.25, ease: 'power2.out' },
          startTime - 0.05
        );

        const prevImg = imageElements[idx - 1];
        if (prevImg) {
          tl.to(
            prevImg,
            { opacity: 0, scale: 0.98, zIndex: 2 },
            startTime - 0.05
          );
        }
      });

      return () => {
        tl.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, [resolvedDresses.length]);

  return (
    <section
      ref={sectionRef}
      aria-label="Manty Queen Atelier Runway Dress Showcase"
      className="relative overflow-hidden border-y border-[#F0D5DF] bg-gradient-to-b from-[#FDF0F4] via-white to-[#FDF6F9] py-14 lg:py-20"
    >
      <div ref={containerRef} className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#F0D5DF] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#C5A059]">
              Atelier Runway Edit <span aria-hidden="true">·</span> Five Couture Silhouettes
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#33272B] sm:text-4xl lg:text-5xl">
              The Luxury{' '}
              <span className="italic font-normal text-[#C4728C]">Dresses Salon</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('dresses')}
            className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.18em] text-[#33272B] transition-colors hover:text-[#C4728C] lg:self-auto"
          >
            <span>Explore All Dresses</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Pinned 2-Column Split Stage */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Animated Category Navigation & Active Product Details */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="space-y-2.5">
              {resolvedDresses.map((item: DressShowcaseItem & { product: Product }, idx: number) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      const st = ScrollTrigger.getAll().find((t: ScrollTrigger) => t.trigger === sectionRef.current);
                      if (st) {
                        const targetY = st.start + (st.end - st.start) * (idx / resolvedDresses.length);
                        window.scrollTo({ top: targetY, behavior: 'smooth' });
                      }
                    }}
                    className={`group flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? 'border-[#D98FA5] bg-white shadow-[0_8px_24px_-14px_rgba(196,114,140,0.3)]'
                        : 'border-transparent bg-transparent text-[#6D5B61] hover:border-[#F0D5DF] hover:bg-white/70 hover:text-[#33272B]'
                    }`}
                  >
                    <div>
                      <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C5A059]">
                        {String(idx + 1).padStart(2, '0')} <span aria-hidden="true">·</span> {item.tagline}
                      </span>
                      <h3
                        className={`mt-0.5 font-display text-2xl font-medium transition-colors sm:text-[1.7rem] ${
                          isActive ? 'text-[#C4728C]' : 'text-[#33272B]'
                        }`}
                      >
                        {item.categoryTitle}
                      </h3>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 transition-transform ${
                        isActive ? 'translate-x-1 text-[#C4728C]' : 'opacity-30 group-hover:opacity-100'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Active Dress Quick Summary Card */}
            <div className="mt-6 rounded-xl border border-[#F0D5DF] bg-white p-6 shadow-[0_12px_32px_-18px_rgba(196,114,140,0.24)]">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#C5A059]">
                  {activeProduct.subCategory}
                </span>
                <span className="flex items-center gap-1 text-xs tabular-nums text-[#33272B]">
                  <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                  <span>{activeProduct.rating.toFixed(1)}</span>
                </span>
              </div>

              <h4 className="mt-1.5 font-display text-2xl font-medium text-[#33272B]">
                {activeProduct.name}
              </h4>

              <div className="mt-2 flex items-baseline gap-3 tabular-nums">
                <span className="text-xl font-semibold text-[#33272B]">
                  ${activeProduct.price.toFixed(2)}
                </span>
                {activeProduct.originalPrice && (
                  <span className="text-sm text-[#6D5B61] line-through">
                    ${activeProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#6D5B61]">
                {activeProduct.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: activeProduct.id })}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#33272B] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#C4728C]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Shop Look</span>
                </button>

                <button
                  type="button"
                  onClick={() => addToCart(activeProduct, defaultSize, defaultColor, 1)}
                  className="inline-flex min-h-[42px] items-center rounded-lg border border-[#D98FA5] bg-[#FDF6F9] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#33272B] transition-colors hover:bg-[#F8DDE5]"
                >
                  Add to Cart
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#0F4C3A]/35 px-4 py-2.5 text-xs font-medium text-[#0F4C3A] transition-colors hover:bg-[#0F4C3A] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Stacked / Crossfading Editorial Image Stage */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#F0D5DF] bg-[#FDF0F4] shadow-[0_20px_50px_-20px_rgba(51,39,43,0.22)] lg:col-span-6">
            <div ref={imagesRef} className="absolute inset-0 h-full w-full">
              {resolvedDresses.map((item: DressShowcaseItem & { product: Product }, idx: number) => (
                <div
                  key={item.id}
                  data-dress-img
                  className={`absolute inset-0 h-full w-full transition-opacity duration-300 ${
                    activeIndex === idx ? 'opacity-100 z-20' : 'opacity-0 z-10'
                  }`}
                >
                  <ProductImage
                    src={item.product.image}
                    alt={item.product.name}
                    focusClass={item.product.imageFocus}
                    fallbackTitle={item.categoryTitle}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#33272B]/80 via-[#33272B]/25 to-transparent p-6 text-white"
                    aria-hidden="true"
                  >
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#F8DDE5]">
                      {item.categoryTitle}
                    </span>
                    <p className="mt-0.5 font-display text-xl font-medium sm:text-2xl">
                      {item.product.name}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
