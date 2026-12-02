import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from './ProductImage';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
    discountAmount,
    freeShippingThreshold,
    shippingFee,
    total,
    navigate,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoStatus, setPromoStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    freeShippingThreshold - Math.max(0, subtotal - discountAmount)
  );
  const progressPercent = Math.min(
    100,
    Math.round(((subtotal - discountAmount) / freeShippingThreshold) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoStatus(res);
    if (res.ok) setPromoInput('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#33272B]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="absolute inset-0"
        onClick={() => setIsCartOpen(false)}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F0D5DF] px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#33272B]">
              Shopping Bag
            </h2>
            <p className="text-xs text-[#6D5B61] tabular-nums">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#6D5B61] transition-colors hover:bg-[#FDF0F4] hover:text-[#33272B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="border-b border-[#F0D5DF] bg-[#FDF6F9] px-6 py-3">
          <p className="text-xs text-[#33272B]">
            {remainingForFreeShipping === 0 && subtotal > 0 ? (
              <span>Complimentary insured shipping unlocked.</span>
            ) : (
              <span>
                Add <strong className="tabular-nums">${remainingForFreeShipping.toFixed(2)}</strong> more for complimentary insured shipping
              </span>
            )}
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F8DDE5]">
            <div
              className="h-full bg-gradient-to-r from-[#D98FA5] to-[#C4728C] transition-all duration-300"
              style={{ width: `${Math.max(0, progressPercent)}%` }}
            />
          </div>
        </div>

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FDF0F4] text-[#C4728C]">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="mt-4 font-display text-2xl font-medium text-[#33272B]">
                Your bag is empty
              </p>
              <p className="mt-1.5 max-w-[26ch] text-xs leading-relaxed text-[#6D5B61]">
                Explore our dresses, embroidered abayas, beauty rituals, and fine jewelry.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  navigate('catalog', { category: 'all' });
                }}
                className="mt-6 rounded-lg bg-[#C4728C] px-6 py-3 text-xs font-medium tracking-wide text-white transition-colors hover:bg-[#B05E77]"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#F0D5DF]">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <li key={item.id} className="flex gap-4 py-5">
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('product', { productId: product.id });
                      }}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#FDF0F4]"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        focusClass={product.imageFocus}
                        fallbackTitle={product.name}
                      />
                    </button>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => {
                              setIsCartOpen(false);
                              navigate('product', { productId: product.id });
                            }}
                            className="text-left text-sm font-semibold text-[#33272B] hover:text-[#C4728C]"
                          >
                            {product.name}
                          </button>
                          <p className="mt-1 text-xs text-[#6D5B61]">
                            {item.selectedColor.name} <span aria-hidden="true">·</span> Size{' '}
                            {item.selectedSize}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1 text-[#6D5B61] transition-colors hover:text-[#33272B]"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-md border border-[#F0D5DF] bg-[#FDF6F9]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#33272B] hover:bg-[#F8DDE5]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-medium tabular-nums text-[#33272B]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#33272B] hover:bg-[#F8DDE5]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold tabular-nums text-[#33272B]">
                          ${(product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Totals & Promo */}
        {cart.length > 0 && (
          <div className="border-t border-[#F0D5DF] bg-[#FDF6F9] px-6 py-5">
            {appliedPromo ? (
              <div className="mb-4 flex items-center justify-between rounded-lg border border-[#D98FA5]/50 bg-white px-3 py-2 text-xs">
                <span className="text-[#33272B]">
                  Offer <strong>{appliedPromo.code}</strong> ({appliedPromo.discountPercent}% off)
                </span>
                <button
                  type="button"
                  onClick={removePromoCode}
                  className="font-medium text-[#C4728C] underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (e.g. QUEEN15)"
                    className="h-10 flex-1 rounded-lg border border-[#F0D5DF] bg-white px-3 text-xs text-[#33272B] placeholder:text-[#6D5B61] focus:border-[#D98FA5] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-10 rounded-lg border border-[#D98FA5] bg-white px-4 text-xs font-medium text-[#33272B] transition-colors hover:bg-[#C4728C] hover:border-[#C4728C] hover:text-white"
                  >
                    Apply
                  </button>
                </div>
                {promoStatus && !promoStatus.ok && (
                  <p className="mt-1.5 text-[11px] text-[#8E3A3A]">{promoStatus.message}</p>
                )}
              </form>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#6D5B61]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#C4728C]">
                  <span>Discount</span>
                  <span className="tabular-nums">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6D5B61]">
                <span>Insured Shipping</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#F0D5DF] pt-2.5 text-base font-semibold text-[#33272B]">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                navigate('checkout');
              }}
              className="mt-5 w-full rounded-lg bg-[#C4728C] py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#B05E77]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
