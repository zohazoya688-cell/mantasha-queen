export type CategoryId =
  | 'dresses'
  | 'abayas'
  | 'koria-abayas'
  | 'wedding'
  | 'flormar'
  | 'makeup-cosmetics'
  | 'womens-clothing'
  | 'gowns'
  | 'beauty-skincare'
  | 'jewelry'
  | 'stoles-scarves'
  | 'accessories'
  | 'gift-collections';

export type CollectionTag = 'featured' | 'new-arrival' | 'best-seller';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'top-rated';

export type RouteView =
  | 'home'
  | 'dresses'
  | 'abayas'
  | 'koria-abayas'
  | 'wedding'
  | 'makeup'
  | 'catalog'
  | 'product'
  | 'wishlist'
  | 'checkout'
  | 'account';

export interface ProductColor {
  name: string;
  hex: string;
  imageTint?: string;
}

export interface ProductGalleryImage {
  src: string;
  alt: string;
  focusClass?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  categoryLabel: string;
  subCategory: string;
  embroideryStyle?: string;
  fabric?: string;
  styleTags?: string[];
  collectionTags: CollectionTag[];
  price: number;
  originalPrice?: number;
  shortTag?: string;
  description: string;
  craftDetails: string[];
  image: string;
  imageFocus?: string;
  gallery?: ProductGalleryImage[];
  sizes: string[];
  colors: ProductColor[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  image: string;
  imageFocus?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  selectedSize: string;
  selectedColor: ProductColor;
  quantity: number;
}

export interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface PromoCode {
  code: string;
  discountPercent: number;
  description: string;
}

export interface ShippingAddress {
  street: string;
  apartment: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface CustomerProfile {
  fullName: string;
  email: string;
  phone: string;
  address: ShippingAddress;
}

export interface OrderItemSummary {
  productId: string;
  name: string;
  brand: string;
  image: string;
  selectedSize: string;
  selectedColorName: string;
  price: number;
  quantity: number;
}

export interface Order {
  orderNumber: string;
  createdAt: string;
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  shippingAddress: ShippingAddress;
  deliveryMethod: 'standard' | 'express';
  paymentMethod: 'card' | 'cod' | 'whatsapp';
  items: OrderItemSummary[];
  subtotal: number;
  discountAmount: number;
  promoCodeUsed?: string;
  shippingFee: number;
  total: number;
  status: 'Confirmed — Preparing Shipment' | 'Sent via WhatsApp' | 'Shipped' | 'Delivered';
  whatsappMessage?: string;
}
