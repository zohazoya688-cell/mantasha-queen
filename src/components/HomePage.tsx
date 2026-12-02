import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Gem, Gift, Heart, MessageCircle, Sparkles } from 'lucide-react';
import {
  IMG_DRESS_BRIDAL,
  IMG_DRESS_PAKISTANI,
  IMG_DRESS_PARTY,
  IMG_GIFT_BOXES_LUXURY,
  IMG_HERO_DRESSES_ATELIER,
  IMG_JEW_BRIDAL_SUITE,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl, formatWhatsAppDisplay } from '../config/whatsapp';
import { initLuxuryScrollAnimations, prefersReducedMotion, refreshScrollTriggers } from '../utils/gsapAnimations';
import { InteractiveCollectionShowcase } from './InteractiveCollectionShowcase';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const { products, navigate, applyPromoCode, showToast, whatsappNumber, isPromoBannerVisible } =
    useStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [jewelleryTab, setJewelleryTab] = useState<
    'all' | 'necklaces' | 'earrings' | 'rings-bracelets' | 'rosegold-sets' | 'under-50'
  >('all');

  useEffect(() => {
    const cleanupBase = initLuxuryScrollAnimations(containerRef.current);

    const hero = heroSectionRef.current;
    if (!hero || prefersReducedMotion()) {
      return cleanupBase;
    }

    const ctx = gsap.context(() => {
      // Hero floating ambient loops
      gsap.to('[data-hero-float="slow"]', {
        y: -14,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('[data-hero-float="offset"]', {
        y: 12,
        duration: 4.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-driven image motion & scale on hero dress photography
      gsap.to('[data-hero-scroll="primary"]', {
        yPercent: -8,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-hero-scroll="secondary"]', {
        yPercent: 10,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('[data-hero-wave]', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, hero);

    return () => {
      ctx.revert();
      cleanupBase();
    };
  }, []);

  useEffect(() => {
    refreshScrollTriggers();
  }, [isPromoBannerVisible]);

  const pickByIds = (ids: string[]) =>
    ids
      .map((id) => products.find((p) => p.id === id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const newArrivals = pickByIds([
    'mq-ac-02',
    'mq-dr-01',
    'mq-ir-09',
    'mq-sk-07',
    'mq-cb-02',
    'mq-ac-04',
  ]);

  const bestSellers = pickByIds([
    'mq-dr-11',
    'mq-kr-01',
    'mq-sk-06',
    'mq-fl-01',
    'mq-cb-05',
    'mq-ac-03',
  ]);

  const cuteProducts = pickByIds([
    'mq-ac-01',
    'mq-ac-05',
    'mq-cb-04',
    'mq-cb-07',
    'mq-ac-06',
    'mq-gf-01',
  ]);

  const weddingCollection = products
    .filter((p) => p.category === 'wedding' || p.id === 'mq-dr-03' || p.id === 'mq-dr-04')
    .slice(0, 6);

  const makeupAndSkincare = pickByIds([
    'mq-cb-01',
    'mq-cb-03',
    'mq-sk-04',
    'mq-sk-09',
    'mq-sk-05',
    'mq-cb-06',
  ]);

  const newJewelleryArrivals = pickByIds([
    'mq-jw-05',
    'mq-jw-06',
    'mq-jw-08',
    'mq-jw-11',
    'mq-jw-13',
    'mq-jw-14',
  ]);

  const pearlCollection = pickByIds([
    'mq-jw-02',
    'mq-jw-06',
    'mq-jw-10',
    'mq-jw-16',
    'mq-jw-19',
    'mq-ac-03',
  ]);

  const everydayGoldEssentials = pickByIds([
    'mq-jw-05',
    'mq-jw-07',
    'mq-jw-09',
    'mq-jw-11',
    'mq-jw-18',
    'mq-jw-03',
  ]);

  const jewelleryUnder50 = products
    .filter((p) => p.category === 'jewelry' && p.price <= 50)
    .slice(0, 6);

  const bridalJewellery = pickByIds([
    'mq-jw-16',
    'mq-jw-19',
    'mq-jw-20',
    'mq-jw-15',
    'mq-jw-17',
    'mq-jw-02',
  ]);

  const bestSellingAccessories = pickByIds([
    'mq-jw-06',
    'mq-jw-07',
    'mq-jw-10',
    'mq-jw-15',
    'mq-ac-01',
    'mq-ac-05',
  ]);

  const allJewelleryProducts = products.filter((p) => p.category === 'jewelry');
  const jewelleryWeLoveList = (() => {
    switch (jewelleryTab) {
      case 'necklaces':
        return allJewelleryProducts.filter((p) =>
          ['Necklaces', 'Layered Necklaces', 'Pendants'].includes(p.subCategory)
        );
      case 'earrings':
        return allJewelleryProducts.filter((p) =>
          ['Earrings', 'Pearl Earrings', 'Hoop Earrings'].includes(p.subCategory)
        );
      case 'rings-bracelets':
        return allJewelleryProducts.filter((p) =>
          ['Rings', 'Bracelets & Bangles'].includes(p.subCategory)
        );
      case 'rosegold-sets':
        return allJewelleryProducts.filter((p) =>
          ['Rose-Gold Jewellery', 'Floral Sets', 'Matching Sets', 'Bridal & Statement'].includes(
            p.subCategory
          )
        );
      case 'under-50':
        return allJewelleryProducts.filter((p) => p.price <= 50);
      case 'all':
      default:
        return allJewelleryProducts.slice(0, 9);
    }
  })();

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    showToast('Welcome to the Manty Queen Private List. Enjoy code WELCOME10.');
  };

  const heroWhatsAppUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    'Hello Manty Queen! I would like styling or order assistance.'
  );

  return (
    <div ref={containerRef} className="bg-[#FFFDF9] text-[#1F1B1D]">
      {/* 1. Deep Black Animated Hero Section with Pink Waves & Floating Dress Photography */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden bg-[#0B0B0B] text-[#FFFBE6]"
      >
        {/* Animated Pink Wave SVG Background */}
        <div
          data-hero-wave
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] overflow-hidden opacity-90"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="none"
            className="animate-wave-slow absolute -bottom-8 left-0 h-full w-[108%] max-w-none"
          >
            <defs>
              <linearGradient id="mqWavePinkPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF8BA7" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#F8DDE5" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#FF8BA7" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <path
              fill="url(#mqWavePinkPrimary)"
              d="M0,224L60,213.3C120,203,240,181,360,192C480,203,600,245,720,256C840,267,960,245,1080,208C1200,171,1320,117,1380,90.7L1440,64L1440,520L1380,520C1320,520,1200,520,1080,520C960,520,840,520,720,520C600,520,480,520,360,520C240,520,120,520,60,520L0,520Z"
            />
          </svg>

          <svg
            viewBox="0 0 1440 420"
            preserveAspectRatio="none"
            className="animate-wave-reverse absolute -bottom-10 left-0 h-[82%] w-[108%] max-w-none"
          >
            <path
              fill="#F8DDE5"
              fillOpacity="0.16"
              d="M0,192L80,208C160,224,320,256,480,240C640,224,800,160,960,149.3C1120,139,1280,181,1360,202.7L1440,224L1440,420L1360,420C1280,420,1120,420,960,420C800,420,640,420,480,420C320,420,160,420,80,420L0,420Z"
            />
          </svg>
        </div>

        {/* Floating Subtle Pink Radial Highlights */}
        <div
          data-hero-float="offset"
          className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[#FF8BA7]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] max-w-[1360px] flex-col justify-between px-4 pb-12 pt-10 sm:px-6 lg:min-h-[800px] lg:px-10 lg:pb-14 lg:pt-14">
          {/* Top Creative Editorial Typography */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <p
                data-gsap="hero-stagger"
                className="text-xs font-semibold uppercase tracking-[0.28em] text-[#FF8BA7]"
              >
                Luxury Fashion &amp; Beauty Atelier <span aria-hidden="true">·</span> 2026 Edit
              </p>

              <h1
                data-gsap="hero-stagger"
                className="mt-4 font-display text-5xl font-semibold leading-[0.96] tracking-tight text-[#FFFBE6] sm:text-7xl lg:text-[5.5rem]"
              >
                MANTY
                <span className="block italic font-normal text-[#F8DDE5]">QUEEN</span>
              </h1>

              <p
                data-gsap="hero-stagger"
                className="mt-6 max-w-md text-[15px] leading-[1.7] text-[#F8DDE5]/85 sm:text-base"
              >
                Where bold editorial drama meets pastel couture—discover handcrafted dresses,
                flowing Iranian &amp; Koria abayas, bridal silhouettes, rose skincare, and pink
                beauty treasures.
              </p>

              {/* Floating Editorial Accent Row */}
              <div
                data-gsap="hero-stagger"
                className="mt-7 flex flex-wrap items-center gap-5 text-xs tracking-wider text-[#FFFBE6]/75"
              >
                <span>Couture Dresses</span>
                <span aria-hidden="true" className="text-[#FF8BA7]">·</span>
                <span>Embroidered Abayas</span>
                <span aria-hidden="true" className="text-[#FF8BA7]">·</span>
                <span>Pastel Accessories</span>
                <span aria-hidden="true" className="text-[#FF8BA7]">·</span>
                <span>Beauty &amp; Gifts</span>
              </div>
            </div>

            {/* Right: Layered Floating & Scroll-Parallax Luxury Dress Photography */}
            <div className="relative grid grid-cols-12 items-center gap-4 lg:col-span-6">
              {/* Primary Large Couture Dress Frame */}
              <div
                data-hero-scroll="primary"
                className="col-span-7 overflow-hidden rounded-3xl border border-[#F8DDE5]/30 bg-[#181415] shadow-[0_30px_70px_-20px_rgba(255,139,167,0.32)]"
              >
                <div className="aspect-[3/4] w-full overflow-hidden">
                  <ProductImage
                    src={IMG_DRESS_PARTY}
                    alt="Luxury satin couture dress from Manty Queen"
                    focusClass="object-[50%_18%]"
                    fallbackTitle="Manty Queen Couture"
                    className="transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Secondary Offset Floating Dress Stack */}
              <div className="col-span-5 flex flex-col gap-4">
                <div
                  data-hero-float="slow"
                  data-hero-scroll="secondary"
                  className="overflow-hidden rounded-2xl border border-[#FF8BA7]/40 bg-[#181415] shadow-[0_24px_50px_-18px_rgba(255,139,167,0.28)]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <ProductImage
                      src={IMG_HERO_DRESSES_ATELIER}
                      alt="Sunlit luxury dresses atelier showcase"
                      focusClass="object-[42%_24%]"
                      fallbackTitle="Dresses Atelier"
                    />
                  </div>
                </div>

                <div
                  data-hero-float="offset"
                  className="overflow-hidden rounded-2xl border border-[#FFFBE6]/25 bg-[#181415] shadow-xl"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ProductImage
                      src={IMG_DRESS_PAKISTANI}
                      alt="Embroidered Pakistani luxury dress"
                      focusClass="object-[50%_18%]"
                      fallbackTitle="Embroidered Couture"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hero Action Bar with "Discover Your Style" */}
          <div
            data-gsap="hero-stagger"
            className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center"
          >
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="#interactive-collections"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FF8BA7] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0B] whitespace-nowrap shadow-[0_12px_30px_-8px_rgba(255,139,167,0.65)] transition-all duration-200 hover:bg-[#FFFBE6]"
              >
                <span>Discover Your Style</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'all' })}
                className="inline-flex min-h-[48px] items-center rounded-full border border-[#F8DDE5]/40 bg-[#0B0B0B]/60 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFBE6] whitespace-nowrap transition-colors hover:border-[#FF8BA7] hover:text-[#FF8BA7]"
              >
                Browse Full Boutique
              </button>
            </div>

            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#F8DDE5] transition-colors hover:text-[#FF8BA7]"
            >
              <MessageCircle className="h-4 w-4 text-[#FF8BA7]" />
              <span>Personal Styling on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Interactive Horizontal Fashion Collection (Dresses, Abayas, Wedding, Makeup, Skincare) */}
      <InteractiveCollectionShowcase />

      {/* 3. Pink & White Boutique Sections */}
      {/* 3A. New Arrivals */}
      <section data-gsap="reveal" className="bg-[#FFFBE6]/45 py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F8DDE5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                Fresh Season Releases
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                New Arrivals
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'all' })}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677] sm:self-auto"
            >
              <span>Shop All New Arrivals</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {newArrivals.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3B. Best Sellers */}
      <section data-gsap="reveal" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F8DDE5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                Most Coveted Pieces
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Best Sellers
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'all' })}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677] sm:self-auto"
            >
              <span>Explore Best Sellers</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {bestSellers.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3C. Cute Products (Handbags, Bows, Pearls, Mini Perfumes, Pouches & Gift Boxes) */}
      <section
        data-gsap="reveal"
        className="border-y border-[#F8DDE5] bg-gradient-to-b from-[#FDF0F4] via-[#F8DDE5]/45 to-[#FDF0F4] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F2CEDB] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                <Heart className="h-3.5 w-3.5 fill-[#FF8BA7] text-[#FF8BA7]" />
                <span>Pastel Bags, Hair Bows, Pearls &amp; Ribbon Gifts</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Cute Products
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'accessories' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677]"
              >
                <span>All Accessories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'gift-collections' })}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF8BA7] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0B] transition-colors hover:bg-[#1F1B1D] hover:text-[#FFFBE6]"
              >
                <Gift className="h-3.5 w-3.5" />
                <span>Gift Collections</span>
              </button>
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {cuteProducts.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3D. Wedding Collection */}
      <section data-gsap="reveal" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#F8DDE5] bg-[#FFFBE6]/55 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:pr-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                Bridal &amp; Ceremonial Couture
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Wedding Collection
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5256]">
                Botanical-embroidered ivory bridal gowns, pearl engagement silhouettes, ceremonial
                nikah abayas, and formal reception couture crafted for unforgettable milestones.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('wedding')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F1B1D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFBE6] transition-colors hover:bg-[#FF8BA7] hover:text-[#0B0B0B]"
                >
                  <span>Open Wedding Salon</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-[#F8DDE5] bg-[#FDF0F4] lg:col-span-5">
              <ProductImage
                src={IMG_DRESS_BRIDAL}
                alt="Manty Queen ivory bridal wedding gown"
                focusClass="object-[48%_20%]"
                fallbackTitle="Wedding Collection"
              />
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {weddingCollection.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3E. Makeup and Skincare */}
      <section
        data-gsap="reveal"
        className="border-t border-[#F8DDE5] bg-gradient-to-b from-[#FDF6F9] via-[#FDF0F4] to-[#F8DDE5]/55 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F2CEDB] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF8BA7]" />
                <span>Lip Oils, Cream Blushes, Rose Serums &amp; SPF 50</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Makeup and Skincare
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('makeup')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677]"
              >
                <span>Makeup Boutique</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'beauty-skincare' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D15677] transition-colors hover:text-[#1F1B1D]"
              >
                <span>Skincare Collection</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {makeupAndSkincare.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F. Fine Jewellery Boutique Sections */}
      {/* 3F-1. New Jewellery Arrivals */}
      <section data-gsap="reveal" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F8DDE5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                <Gem className="h-3.5 w-3.5 text-[#FF8BA7]" />
                <span>Delicate Necklaces, Heart Pendants &amp; Coquette Bows</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                New Jewellery Arrivals
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'jewelry' })}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677] sm:self-auto"
            >
              <span>Shop All Jewellery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {newJewelleryArrivals.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F-2. The Pearl Collection */}
      <section
        data-gsap="reveal"
        className="border-y border-[#F8DDE5] bg-gradient-to-b from-[#FFFBE6]/70 via-[#FDF6F9] to-white py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F8DDE5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                AAA Freshwater Cultured Pearls
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                The Pearl Collection
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'jewelry', subCategory: 'Pearl Earrings' })}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677] sm:self-auto"
            >
              <span>Explore Pearl Pieces</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {pearlCollection.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F-3. Everyday Gold Essentials */}
      <section data-gsap="reveal" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F8DDE5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                18k Gold Vermeil · Tarnish-Resistant
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Everyday Gold Essentials
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'jewelry', subCategory: 'Necklaces' })}
              className="inline-flex items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677] sm:self-auto"
            >
              <span>Shop Everyday Gold</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {everydayGoldEssentials.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F-4. Cute Jewellery Under $50 */}
      <section
        data-gsap="reveal"
        className="border-y border-[#F8DDE5] bg-gradient-to-b from-[#FDF0F4] via-[#F8DDE5]/45 to-[#FDF6F9] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F2CEDB] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                <Heart className="h-3.5 w-3.5 fill-[#FF8BA7] text-[#FF8BA7]" />
                <span>Sweetheart Pendants, Bow Studs, Hoops &amp; Stacking Rings</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Cute Jewellery Under $50
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                navigate('catalog', { category: 'jewelry' });
              }}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#FF8BA7] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0B0B0B] transition-colors hover:bg-[#1F1B1D] hover:text-[#FFFBE6] sm:self-auto"
            >
              <span>Browse Under $50</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {jewelleryUnder50.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F-5. Bridal Jewellery & Rose-Gold Suites */}
      <section data-gsap="reveal" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#F8DDE5] bg-[#FFFBE6]/65 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7 lg:pr-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                Heirloom Statement &amp; Rose-Gold Sets
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Bridal Jewellery
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5256]">
                Opulent multi-row freshwater pearl chokers, crystal chandelier drop earrings,
                sculptural bridal cuffs, and matching rose-gold butterfly sets crafted for weddings,
                nikah ceremonies, and unforgettable evenings.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'jewelry', subCategory: 'Bridal & Statement' })}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1F1B1D] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFBE6] transition-colors hover:bg-[#FF8BA7] hover:text-[#0B0B0B]"
                >
                  <span>Explore Bridal Jewellery</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#F8DDE5] bg-[#FDF0F4] lg:col-span-5">
              <ProductImage
                src={IMG_JEW_BRIDAL_SUITE}
                alt="Manty Queen Bridal Pearl and Crystal Jewellery Suite"
                focusClass="object-center"
                fallbackTitle="Bridal Jewellery"
              />
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {bridalJewellery.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F-6. Best-Selling Accessories */}
      <section
        data-gsap="reveal"
        className="border-t border-[#F8DDE5] bg-[#FDF6F9] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-[#F8DDE5] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                Client Favorites · Pearls, Hoops, Bags &amp; Bows
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Best-Selling Accessories
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'jewelry' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:text-[#D15677]"
              >
                <span>Fine Jewellery</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'accessories' })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#D15677] transition-colors hover:text-[#1F1B1D]"
              >
                <span>Handbags &amp; Hair</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div
            data-gsap="stagger-grid"
            className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
          >
            {bestSellingAccessories.map((product) => (
              <div key={product.id} data-gsap-card>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3F-7. Jewellery We Love (Curated Interactive Grid) */}
      <section
        data-gsap="reveal"
        className="border-y border-[#F8DDE5] bg-gradient-to-b from-white via-[#FFFBE6]/45 to-[#FDF0F4]/60 py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F8DDE5] pb-6 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF8BA7]" />
                <span>Curated Jewellery Boutique Edit</span>
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Jewellery We Love
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: 'All Highlights' },
                  { id: 'necklaces', label: 'Necklaces & Pendants' },
                  { id: 'earrings', label: 'Earrings & Hoops' },
                  { id: 'rings-bracelets', label: 'Rings & Bracelets' },
                  { id: 'rosegold-sets', label: 'Rose-Gold & Sets' },
                  { id: 'under-50', label: 'Under $50' },
                ] as const
              ).map((tab) => {
                const active = jewelleryTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setJewelleryTab(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#1F1B1D] text-[#FFFBE6]'
                        : 'border border-[#F8DDE5] bg-white text-[#5E5256] hover:border-[#FF8BA7] hover:text-[#1F1B1D]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {jewelleryWeLoveList.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'jewelry' })}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#FF8BA7] px-8 py-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#1F1B1D] hover:text-[#FFFBE6]"
            >
              <span>View Complete Jewellery Collection ({allJewelleryProducts.length} Pieces)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Gift Wrap Invitation, WhatsApp Concierge & Private Dispatch */}
      <section data-gsap="reveal" className="bg-[#FFFDF9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 rounded-3xl border border-[#F8DDE5] bg-white p-8 shadow-[0_18px_50px_-24px_rgba(255,139,167,0.28)] lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                Boutique Concierge &amp; Ribbon Gifts
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#1F1B1D] sm:text-4xl">
                Personal Styling &amp; Custom Orders
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5E5256]">
                Message our stylists directly at{' '}
                <span className="font-semibold tabular-nums text-[#1F1B1D]">
                  {formatWhatsAppDisplay(whatsappNumber)}
                </span>{' '}
                for custom dress tailoring, Koria abaya sizing, Flormar shade matching, or
                ribbon-wrapped pink gift boxes.
              </p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#0B3A2C]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    applyPromoCode('QUEEN15');
                    navigate('catalog', { category: 'all' });
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F8DDE5] bg-[#FDF6F9] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1B1D] transition-colors hover:bg-[#FF8BA7] hover:text-[#0B0B0B]"
                >
                  <span>Apply 15% Offer (QUEEN15)</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center border-t border-[#F8DDE5] pt-8 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#F8DDE5] bg-[#FDF0F4]">
                  <ProductImage
                    src={IMG_GIFT_BOXES_LUXURY}
                    alt="Pink ribbon gift box"
                    fallbackTitle="Gift"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D15677]">
                    Private Invitation
                  </p>
                  <h3 className="mt-0.5 font-display text-2xl font-medium text-[#1F1B1D]">
                    Join the Atelier Dispatch
                  </h3>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5E5256]">
                Receive early access to new couture capsules and 10% off your first order (
                <span className="font-semibold text-[#1F1B1D]">WELCOME10</span>).
              </p>

              {newsletterSubscribed ? (
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#FF8BA7]/50 bg-[#FDF6F9] px-5 py-4 text-sm text-[#1F1B1D]">
                  <Check className="h-4 w-4 shrink-0 text-[#D15677]" />
                  <span>
                    You are subscribed. Apply code <strong>WELCOME10</strong> in your shopping bag.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="h-12 flex-1 rounded-full border border-[#F2CEDB] bg-[#FDF6F9] px-5 text-sm text-[#1F1B1D] placeholder:text-[#5E5256] focus:border-[#FF8BA7] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-12 rounded-full bg-[#FF8BA7] px-7 text-xs font-bold uppercase tracking-[0.16em] text-[#0B0B0B] whitespace-nowrap transition-colors hover:bg-[#1F1B1D] hover:text-[#FFFBE6]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
