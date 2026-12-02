import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { INITIAL_REVIEWS, PRODUCTS, PROMO_CODES } from '../data/catalog';
import {
  buildCheckoutWhatsAppMessage,
  DEFAULT_WHATSAPP_NUMBER,
  sanitizeWhatsAppDigits,
} from '../config/whatsapp';
import {
  CartItem,
  CategoryId,
  CustomerProfile,
  Order,
  Product,
  ProductColor,
  PromoCode,
  Review,
  RouteView,
  SortOption,
} from '../types/store';

interface CatalogFilters {
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  selectedSubCategory: string | 'all';
  selectedBrand: string | 'all';
  maxPrice: number;
  selectedSize: string | 'all';
  selectedColor: string | 'all';
  sortBy: SortOption;
}

interface StoreContextValue {
  activeView: RouteView;
  activeProductId: string | null;
  navigate: (
    view: RouteView,
    options?: {
      productId?: string;
      category?: CategoryId | 'all';
      subCategory?: string | 'all';
      brand?: string | 'all';
    }
  ) => void;

  products: Product[];
  filteredProducts: Product[];
  filters: CatalogFilters;
  setSearchQuery: (q: string) => void;
  setSelectedCategory: (cat: CategoryId | 'all') => void;
  setSelectedSubCategory: (sub: string | 'all') => void;
  setSelectedBrand: (brand: string | 'all') => void;
  setMaxPrice: (price: number) => void;
  setSelectedSize: (size: string | 'all') => void;
  setSelectedColor: (colorName: string | 'all') => void;
  setSortBy: (sort: SortOption) => void;
  resetFilters: () => void;

  cart: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (product: Product, size: string, color: ProductColor, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  discountAmount: number;
  freeShippingThreshold: number;
  shippingFee: number;
  total: number;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;

  getReviewsForProduct: (productId: string) => Review[];
  addReview: (productId: string, author: string, rating: number, title: string, comment: string) => void;

  profile: CustomerProfile;
  updateProfile: (profile: CustomerProfile) => void;
  orders: Order[];
  latestOrder: Order | null;
  placeOrder: (payload: {
    customer: { fullName: string; email: string; phone: string };
    shippingAddress: CustomerProfile['address'];
    deliveryMethod: 'standard' | 'express';
    paymentMethod: 'card' | 'cod' | 'whatsapp';
  }) => Order;
  whatsappNumber: string;
  setWhatsappNumber: (raw: string) => void;

  isPromoBannerVisible: boolean;
  dismissPromoBanner: () => void;
  toastMessage: string | null;
  showToast: (message: string) => void;
  quickViewProductId: string | null;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
}

const DEFAULT_FILTERS: CatalogFilters = {
  searchQuery: '',
  selectedCategory: 'all',
  selectedSubCategory: 'all',
  selectedBrand: 'all',
  maxPrice: 1500,
  selectedSize: 'all',
  selectedColor: 'all',
  sortBy: 'featured',
};

const DEFAULT_PROFILE: CustomerProfile = {
  fullName: 'Zoya Khan',
  email: 'zoya.atelier@mantyqueen.com',
  phone: '+1 (212) 555-0184',
  address: {
    street: '418 Mercer Street',
    apartment: 'Suite 4B',
    city: 'New York',
    postalCode: '10013',
    country: 'United States',
  },
};

const FREE_SHIPPING_THRESHOLD = 150;

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<RouteView>('home');
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [filters, setFilters] = useState<CatalogFilters>(DEFAULT_FILTERS);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage('mq_cart_v1', []));
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(() =>
    readStorage('mq_promo_v1', null)
  );

  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage('mq_wishlist_v1', ['mq-ir-09', 'mq-wd-01', 'mq-fl-01'])
  );

  const [reviews, setReviews] = useState<Review[]>(() =>
    readStorage('mq_reviews_v3', INITIAL_REVIEWS)
  );

  const [profile, setProfile] = useState<CustomerProfile>(() =>
    readStorage('mq_profile_v1', DEFAULT_PROFILE)
  );

  const [orders, setOrders] = useState<Order[]>(() => readStorage('mq_orders_v1', []));
  const [latestOrder, setLatestOrder] = useState<Order | null>(null);

  const [whatsappNumber, setWhatsappNumberState] = useState<string>(() =>
    readStorage('mq_whatsapp_v1', DEFAULT_WHATSAPP_NUMBER)
  );

  const [isPromoBannerVisible, setIsPromoBannerVisible] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_promo_v1', JSON.stringify(appliedPromo));
    } catch {
      // ignore
    }
  }, [appliedPromo]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_wishlist_v1', JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_reviews_v3', JSON.stringify(reviews));
    } catch {
      // ignore
    }
  }, [reviews]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_profile_v1', JSON.stringify(profile));
    } catch {
      // ignore
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_orders_v1', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem('mq_whatsapp_v1', JSON.stringify(whatsappNumber));
    } catch {
      // ignore
    }
  }, [whatsappNumber]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (message: string) => {
    setToastMessage(message);
  };

  const setWhatsappNumber = (raw: string) => {
    const clean = sanitizeWhatsAppDigits(raw);
    setWhatsappNumberState(clean);
    showToast(`Store WhatsApp updated to +${clean}`);
  };

  const navigate = (
    view: RouteView,
    options?: {
      productId?: string;
      category?: CategoryId | 'all';
      subCategory?: string | 'all';
      brand?: string | 'all';
    }
  ) => {
    if (
      options?.category !== undefined ||
      options?.subCategory !== undefined ||
      options?.brand !== undefined
    ) {
      setFilters((prev) => ({
        ...prev,
        selectedCategory: options?.category !== undefined ? options.category : prev.selectedCategory,
        selectedSubCategory:
          options?.subCategory !== undefined ? options.subCategory : 'all',
        selectedBrand: options?.brand !== undefined ? options.brand : 'all',
      }));
    } else if (view === 'makeup' || view === 'dresses') {
      setFilters((prev) => ({
        ...prev,
        selectedSubCategory: 'all',
        selectedBrand: 'all',
      }));
    }
    if (options?.productId) {
      setActiveProductId(options.productId);
    }
    if (view !== 'checkout') {
      setLatestOrder(null);
    }
    setQuickViewProductId(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuickView = (productId: string) => setQuickViewProductId(productId);
  const closeQuickView = () => setQuickViewProductId(null);

  const setSearchQuery = (searchQuery: string) =>
    setFilters((prev) => ({ ...prev, searchQuery }));
  const setSelectedCategory = (selectedCategory: CategoryId | 'all') =>
    setFilters((prev) => ({ ...prev, selectedCategory, selectedSubCategory: 'all' }));
  const setSelectedSubCategory = (selectedSubCategory: string | 'all') =>
    setFilters((prev) => ({ ...prev, selectedSubCategory }));
  const setSelectedBrand = (selectedBrand: string | 'all') =>
    setFilters((prev) => ({ ...prev, selectedBrand }));
  const setMaxPrice = (maxPrice: number) =>
    setFilters((prev) => ({ ...prev, maxPrice }));
  const setSelectedSize = (selectedSize: string | 'all') =>
    setFilters((prev) => ({ ...prev, selectedSize }));
  const setSelectedColor = (selectedColor: string | 'all') =>
    setFilters((prev) => ({ ...prev, selectedColor }));
  const setSortBy = (sortBy: SortOption) =>
    setFilters((prev) => ({ ...prev, sortBy }));
  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const productsWithDynamicRatings = useMemo(() => {
    return PRODUCTS.map((product) => {
      const productReviews = reviews.filter((r) => r.productId === product.id);
      if (productReviews.length === 0) return product;
      const initialCount = INITIAL_REVIEWS.filter((r) => r.productId === product.id).length;
      const addedReviews = productReviews.slice(initialCount);
      if (addedReviews.length === 0) return product;
      const totalScore =
        product.rating * product.reviewCount +
        addedReviews.reduce((acc, r) => acc + r.rating, 0);
      const totalCount = product.reviewCount + addedReviews.length;
      return {
        ...product,
        rating: Number((totalScore / totalCount).toFixed(1)),
        reviewCount: totalCount,
      };
    });
  }, [reviews]);

  const filteredProducts = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();
    const list = productsWithDynamicRatings.filter((p) => {
      if (filters.selectedCategory !== 'all' && p.category !== filters.selectedCategory) {
        return false;
      }
      if (
        filters.selectedSubCategory !== 'all' &&
        p.subCategory.toLowerCase() !== filters.selectedSubCategory.toLowerCase()
      ) {
        return false;
      }
      if (filters.selectedBrand !== 'all' && p.brand !== filters.selectedBrand) {
        return false;
      }
      if (p.price > filters.maxPrice) {
        return false;
      }
      if (filters.selectedSize !== 'all' && !p.sizes.includes(filters.selectedSize)) {
        return false;
      }
      if (
        filters.selectedColor !== 'all' &&
        !p.colors.some((c) => c.name.toLowerCase().includes(filters.selectedColor.toLowerCase()))
      ) {
        return false;
      }
      if (query) {
        const haystack =
          `${p.name} ${p.brand} ${p.categoryLabel} ${p.subCategory} ${p.fabric || ''} ${p.styleTags?.join(' ') || ''} ${p.colors.map((c) => c.name).join(' ')} ${p.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (filters.sortBy) {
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
  }, [productsWithDynamicRatings, filters]);

  const addToCart = (
    product: Product,
    size: string,
    color: ProductColor,
    quantity = 1
  ) => {
    const compositeId = `${product.id}__${size}__${color.name}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === compositeId);
      if (existing) {
        return prev.map((item) =>
          item.id === compositeId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id: compositeId,
          productId: product.id,
          selectedSize: size,
          selectedColor: color,
          quantity,
        },
      ];
    });
    showToast(`Added ${product.name} to your bag`);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const applyPromoCode = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    const found = PROMO_CODES.find((p) => p.code === normalized);
    if (!found) {
      return { ok: false, message: 'Code not recognized. Try QUEEN15 or WELCOME10.' };
    }
    setAppliedPromo(found);
    showToast(`${found.code} applied (${found.discountPercent}% off)`);
    return { ok: true, message: `${found.code} applied — ${found.discountPercent}% off` };
  };

  const removePromoCode = () => setAppliedPromo(null);

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    return Math.round(subtotal * (appliedPromo.discountPercent / 100));
  }, [subtotal, appliedPromo]);

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee =
    discountedSubtotal === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 15;
  const total = discountedSubtotal + shippingFee;

  const toggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.name} to wishlist`);
      return [productId, ...prev];
    });
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const getReviewsForProduct = (productId: string) =>
    reviews.filter((r) => r.productId === productId);

  const addReview = (
    productId: string,
    author: string,
    rating: number,
    title: string,
    comment: string
  ) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      productId,
      author: author.trim() || 'Verified Guest',
      rating,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
      title: title.trim(),
      comment: comment.trim(),
      verified: true,
    };
    setReviews((prev) => [newReview, ...prev]);
    showToast('Thank you — your review has been published.');
  };

  const updateProfile = (nextProfile: CustomerProfile) => {
    setProfile(nextProfile);
    showToast('Account details saved.');
  };

  const placeOrder: StoreContextValue['placeOrder'] = ({
    customer,
    shippingAddress,
    deliveryMethod,
    paymentMethod,
  }) => {
    const orderItems = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          image: product.image,
          selectedSize: item.selectedSize,
          selectedColorName: item.selectedColor.name,
          price: product.price,
          quantity: item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const expressSurcharge = deliveryMethod === 'express' ? 22 : 0;
    const finalShipping = shippingFee + expressSurcharge;
    const finalTotal = Math.max(0, subtotal - discountAmount) + finalShipping;
    const orderNumber = `MQ-${Math.floor(1000 + Math.random() * 9000)}`;

    const whatsappMessage = buildCheckoutWhatsAppMessage({
      orderNumber,
      customer,
      shippingAddress,
      deliveryMethod,
      items: orderItems,
      subtotal,
      discountAmount,
      promoCodeUsed: appliedPromo?.code,
      shippingFee: finalShipping,
      total: finalTotal,
    });

    const order: Order = {
      orderNumber,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customer,
      shippingAddress,
      deliveryMethod,
      paymentMethod,
      items: orderItems,
      subtotal,
      discountAmount,
      promoCodeUsed: appliedPromo?.code,
      shippingFee: finalShipping,
      total: finalTotal,
      status: paymentMethod === 'whatsapp' ? 'Sent via WhatsApp' : 'Confirmed — Preparing Shipment',
      whatsappMessage,
    };

    setOrders((prev) => [order, ...prev]);
    setLatestOrder(order);
    setProfile({
      fullName: customer.fullName,
      email: customer.email,
      phone: customer.phone,
      address: shippingAddress,
    });
    clearCart();
    return order;
  };

  const dismissPromoBanner = () => setIsPromoBannerVisible(false);

  return (
    <StoreContext.Provider
      value={{
        activeView,
        activeProductId,
        navigate,
        products: productsWithDynamicRatings,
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
        cart,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        subtotal,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        discountAmount,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        shippingFee,
        total,
        wishlistIds,
        toggleWishlist,
        isWishlisted,
        getReviewsForProduct,
        addReview,
        profile,
        updateProfile,
        orders,
        latestOrder,
        placeOrder,
        whatsappNumber,
        setWhatsappNumber,
        isPromoBannerVisible,
        dismissPromoBanner,
        toastMessage,
        showToast,
        quickViewProductId,
        openQuickView,
        closeQuickView,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
