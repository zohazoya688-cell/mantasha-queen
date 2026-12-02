import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildProductWhatsAppMessage, buildWhatsAppChatUrl } from '../config/whatsapp';
import { ProductCard } from './ProductCard';
import { ProductImage } from './ProductImage';

export const ProductDetailView: React.FC = () => {
  const {
    activeProductId,
    products,
    navigate,
    addToCart,
    toggleWishlist,
    isWishlisted,
    getReviewsForProduct,
    addReview,
    profile,
    whatsappNumber,
  } = useStore();

  const product = products.find((p) => p.id === activeProductId) || products[0];

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'One Size');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const [reviewAuthor, setReviewAuthor] = useState(profile.fullName);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0] || 'One Size');
    setSelectedColor(product.colors[0]);
    setQuantity(1);
    setShowSizeGuide(false);
    setActiveImageIndex(0);
  }, [product.id]);

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.name, focusClass: product.imageFocus }];
  const currentGalleryImage = galleryImages[activeImageIndex] || galleryImages[0];

  const productReviews = getReviewsForProduct(product.id);
  const wishlisted = isWishlisted(product.id);

  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const complementary = products.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  const relatedProducts = [...sameCategory, ...complementary].slice(0, 3);

  const handleAddToBag = () => {
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  const whatsappOrderUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    buildProductWhatsAppMessage(product, selectedSize, selectedColor, quantity)
  );

  const whatsappConsultUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    `Hello Manty Queen! Could you share shade/sizing advice for the ${product.name} (${product.brand})?`
  );

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    addReview(product.id, reviewAuthor, reviewRating, reviewTitle, reviewComment);
    setReviewTitle('');
    setReviewComment('');
    setReviewRating(5);
  };

  const navigateToCategory = () => {
    if (product.category === 'dresses') {
      navigate('dresses');
    } else if (product.category === 'abayas') {
      navigate('abayas');
    } else if (product.category === 'koria-abayas') {
      navigate('koria-abayas');
    } else if (product.category === 'wedding') {
      navigate('wedding');
    } else if (product.category === 'makeup-cosmetics') {
      navigate('makeup');
    } else {
      navigate('catalog', { category: product.category });
    }
  };

  return (
    <div className="bg-[#FFFDF9]">
      <div className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#5E5256]">
          <button type="button" onClick={() => navigate('home')} className="hover:text-[#D15677]">
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={navigateToCategory}
            className="hover:text-[#D15677]"
          >
            {product.categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-[#1F1B1D]">{product.name}</span>
        </nav>

        {/* Contiguous Two-Column PDP Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left Sticky Studio Gallery */}
          <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#F8DDE5] bg-[#FDF0F4] shadow-[0_18px_46px_-22px_rgba(255,139,167,0.3)]">
              <ProductImage
                src={currentGalleryImage.src}
                alt={currentGalleryImage.alt}
                focusClass={currentGalleryImage.focusClass}
                fallbackTitle={product.name}
              />
            </div>

            {galleryImages.length > 1 && (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                {galleryImages.map((img, idx) => {
                  const active = idx === activeImageIndex;
                  return (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIndex(idx)}
                      aria-label={`View angle ${idx + 1}: ${img.alt}`}
                      className={`aspect-[4/3] overflow-hidden rounded-2xl border transition-all ${
                        active
                          ? 'border-[#D15677] ring-2 ring-[#FF8BA7]/60'
                          : 'border-[#F8DDE5] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <ProductImage
                        src={img.src}
                        alt={img.alt}
                        focusClass={img.focusClass}
                        fallbackTitle={product.name}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col justify-between rounded-2xl border border-[#F8DDE5] bg-[#FDF6F9] p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D15677]">
                  Selected Color / Finish
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span
                    className="h-8 w-8 rounded-full border border-[#1F1B1D]/20 shadow-2xs"
                    style={{ backgroundColor: selectedColor.hex }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1F1B1D]">{selectedColor.name}</p>
                    <p className="text-xs text-[#5E5256]">{product.brand}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[#F8DDE5] bg-[#FFFBE6]/70 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D15677]">
                  {product.category === 'jewelry'
                    ? 'Material & Metal Craft'
                    : product.fabric
                      ? 'Fabric & Material'
                      : 'Formulation & Craft'}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#1F1B1D]">
                  {product.fabric || product.craftDetails[0]}
                </p>
              </div>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="rounded-3xl border border-[#F8DDE5] bg-white p-6 shadow-[0_18px_50px_-24px_rgba(255,139,167,0.22)] sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D15677]">
                {product.brand} · {product.subCategory}
              </span>
              <button
                type="button"
                onClick={navigateToCategory}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#5E5256] hover:text-[#1F1B1D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
            </div>

            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#1F1B1D] sm:text-4xl">
              {product.name}
            </h1>

            {/* Rating & Availability */}
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
              <a
                href="#reviews-section"
                className="inline-flex items-center gap-1.5 font-medium text-[#1F1B1D] hover:text-[#D15677]"
              >
                <Star className="h-3.5 w-3.5 fill-[#FF8BA7] text-[#FF8BA7]" />
                <span className="tabular-nums">{product.rating.toFixed(1)}</span>
                <span className="tabular-nums text-[#5E5256]">({product.reviewCount} reviews)</span>
              </a>
              <span aria-hidden="true" className="text-[#F8DDE5]">|</span>
              <span className="font-medium text-[#1F1B1D]">
                {product.inStock ? 'In Stock · Ready to Ship' : 'Waitlist Only'}
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex items-baseline gap-3 border-y border-[#F8DDE5] py-4 tabular-nums">
              <span className="text-2xl font-bold text-[#1F1B1D]">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-[#5E5256] line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-xs font-semibold text-[#D15677]">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#5E5256]">{product.description}</p>

            {/* Shade / Color Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1F1B1D]">Color / Finish</span>
                <span className="text-[#5E5256]">{selectedColor.name}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.colors.map((color) => {
                  const active = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs transition-colors ${
                        active
                          ? 'border-[#D15677] bg-[#FDF0F4] font-semibold text-[#1F1B1D]'
                          : 'border-[#F8DDE5] bg-white text-[#5E5256] hover:border-[#FF8BA7]'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#1F1B1D]/20"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Option Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1F1B1D]">
                  {product.category === 'jewelry' ? 'Size / Length' : 'Size / Format'}
                </span>
                <button
                  type="button"
                  onClick={() => setShowSizeGuide((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-medium text-[#D15677] hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>
                    {showSizeGuide
                      ? 'Hide Guide'
                      : product.category === 'jewelry'
                        ? 'Chain & Ring Sizing'
                        : 'Sizing & Shade Advice'}
                  </span>
                </button>
              </div>

              <div className="mt-2.5 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] rounded-xl px-4 py-2.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#1F1B1D] text-[#FFFBE6]'
                          : 'border border-[#F8DDE5] bg-white text-[#1F1B1D] hover:border-[#FF8BA7]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {showSizeGuide && (
                <div className="mt-3 rounded-2xl border border-[#F8DDE5] bg-[#FDF6F9] p-4 text-xs text-[#5E5256]">
                  <p className="font-semibold text-[#1F1B1D]">Atelier Sizing &amp; Shade Guidance</p>
                  <p className="mt-1">
                    {product.category === 'jewelry'
                      ? 'Necklaces: 16" sits at the collarbone · 18" sits gracefully below · Rings US 6 (16.5mm), US 7 (17.3mm), US 8 (18.1mm). Need custom clasp or bridal matching? '
                      : 'XS (US 0–2) · S (US 4–6) · M (US 8–10) · L (US 12–14) · XL (US 16). Need custom Iranian abaya length or Flormar undertone matching? '}
                    <a
                      href={whatsappConsultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0F4C3A] underline"
                    >
                      Ask us on WhatsApp
                    </a>
                    .
                  </p>
                </div>
              )}
            </div>

            {/* Quantity & Cart / Wishlist Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="inline-flex h-12 items-center justify-between rounded-xl border border-[#F8DDE5] bg-white sm:w-32">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center rounded-l-xl text-[#1F1B1D] hover:bg-[#FDF0F4]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm font-semibold tabular-nums text-[#1F1B1D]">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center rounded-r-xl text-[#1F1B1D] hover:bg-[#FDF0F4]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToBag}
                className="flex h-12 flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#1F1B1D] px-6 text-xs font-semibold uppercase tracking-widest text-[#FFFBE6] transition-colors hover:bg-[#FF8BA7] hover:text-[#0B0B0B]"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
                <span>Add to Cart — ${(product.price * quantity).toFixed(2)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl border px-4 text-xs font-medium transition-colors sm:w-12 sm:px-0 ${
                  wishlisted
                    ? 'border-[#FF8BA7] bg-[#FDF0F4] text-[#D15677]'
                    : 'border-[#F8DDE5] bg-white text-[#1F1B1D] hover:border-[#FF8BA7]'
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#FF8BA7] text-[#FF8BA7]' : ''}`} />
                <span className="sm:hidden">{wishlisted ? 'Saved' : 'Save to Wishlist'}</span>
              </button>
            </div>

            {/* Order Directly on WhatsApp CTA */}
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-[#0F4C3A] px-6 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#0B3A2C]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp — ${(product.price * quantity).toFixed(2)}</span>
            </a>

            {/* Craftsmanship Details & Guarantees */}
            <div className="mt-8 space-y-4 border-t border-[#F8DDE5] pt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1F1B1D]">
                Material &amp; Product Details
              </h2>
              <ul className="space-y-2 text-xs text-[#5E5256]">
                {product.craftDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D15677]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 gap-3 border-t border-[#F8DDE5] pt-4 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 text-xs text-[#5E5256]">
                  <Truck className="h-4 w-4 shrink-0 text-[#D15677]" strokeWidth={1.6} />
                  <span>Free insured shipping over $150</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#5E5256]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#D15677]" strokeWidth={1.6} />
                  <span>100% authentic &amp; 30-day returns</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews & Ratings */}
        <section id="reviews-section" className="mt-20 border-t border-[#F8DDE5] pt-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D15677]">
                Client Impressions
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D]">
                Reviews &amp; Ratings
              </h2>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-5xl font-semibold tabular-nums text-[#1F1B1D]">
                  {product.rating.toFixed(1)}
                </span>
                <div className="text-xs text-[#5E5256]">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-3.5 w-3.5 ${
                          n <= Math.round(product.rating)
                            ? 'fill-[#FF8BA7] text-[#FF8BA7]'
                            : 'text-[#F8DDE5]'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 tabular-nums">Based on {product.reviewCount} client ratings</p>
                </div>
              </div>

              <form
                onSubmit={handleReviewSubmit}
                className="mt-8 space-y-4 rounded-2xl border border-[#F8DDE5] bg-[#FDF6F9] p-6"
              >
                <h3 className="font-display text-xl font-medium text-[#1F1B1D]">
                  Share Your Experience
                </h3>
                <div>
                  <label htmlFor="review-author" className="block text-xs font-medium text-[#1F1B1D]">
                    Your Name
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#F8DDE5] bg-white px-3 text-sm text-[#1F1B1D] focus:border-[#FF8BA7] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-medium text-[#1F1B1D]">Rating</span>
                  <div className="mt-1.5 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((starValue) => (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() => setReviewRating(starValue)}
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        className="p-1"
                      >
                        <Star
                          className={`h-5 w-5 ${
                            starValue <= reviewRating
                              ? 'fill-[#FF8BA7] text-[#FF8BA7]'
                              : 'text-[#E8CBD5]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="review-title" className="block text-xs font-medium text-[#1F1B1D]">
                    Headline
                  </label>
                  <input
                    id="review-title"
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Summarize your impression"
                    className="mt-1.5 h-10 w-full rounded-lg border border-[#F8DDE5] bg-white px-3 text-sm text-[#1F1B1D] placeholder:text-[#5E5256] focus:border-[#FF8BA7] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="review-comment" className="block text-xs font-medium text-[#1F1B1D]">
                    Review
                  </label>
                  <textarea
                    id="review-comment"
                    rows={3}
                    required
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="How does it fit, shine, or wear?"
                    className="mt-1.5 w-full rounded-lg border border-[#F8DDE5] bg-white p-3 text-sm text-[#1F1B1D] placeholder:text-[#5E5256] focus:border-[#FF8BA7] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#1F1B1D] py-3 text-xs font-semibold uppercase tracking-widest text-[#FFFBE6] transition-colors hover:bg-[#FF8BA7] hover:text-[#0B0B0B]"
                >
                  Publish Review
                </button>
              </form>
            </div>

            <div className="lg:col-span-7">
              {productReviews.length === 0 ? (
                <div className="rounded-2xl border border-[#F8DDE5] bg-[#FDF6F9] p-8 text-sm text-[#5E5256]">
                  Be the first client to share a written note on the {product.name}.
                </div>
              ) : (
                <div className="divide-y divide-[#F8DDE5] border-y border-[#F8DDE5]">
                  {productReviews.map((review) => (
                    <article key={review.id} className="py-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star
                                key={n}
                                className={`h-3.5 w-3.5 ${
                                  n <= review.rating
                                    ? 'fill-[#FF8BA7] text-[#FF8BA7]'
                                    : 'text-[#F8DDE5]'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-semibold text-[#1F1B1D]">
                            {review.author}
                          </span>
                          {review.verified && (
                            <span className="text-[11px] font-medium text-[#D15677]">
                              · Verified Client
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-[#5E5256]">{review.date}</span>
                      </div>
                      <h4 className="mt-2 text-sm font-semibold text-[#1F1B1D]">{review.title}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5E5256]">
                        {review.comment}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Product Recommendations */}
        <section className="mt-20 border-t border-[#F8DDE5] pt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D15677]">
                Complete the Look
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-medium text-[#1F1B1D]">
                You May Also Adore
              </h2>
            </div>
            <button
              type="button"
              onClick={navigateToCategory}
              className="text-xs font-semibold uppercase tracking-widest text-[#1F1B1D] hover:text-[#D15677]"
            >
              View All
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
