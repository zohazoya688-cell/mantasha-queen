import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Lock,
  MessageCircle,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl, formatWhatsAppDisplay } from '../config/whatsapp';
import { ProductImage } from './ProductImage';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    products,
    subtotal,
    discountAmount,
    appliedPromo,
    shippingFee,
    profile,
    placeOrder,
    latestOrder,
    navigate,
    whatsappNumber,
    showToast,
  } = useStore();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [street, setStreet] = useState(profile.address.street);
  const [apartment, setApartment] = useState(profile.address.apartment);
  const [city, setCity] = useState(profile.address.city);
  const [postalCode, setPostalCode] = useState(profile.address.postalCode);
  const [country, setCountry] = useState(profile.address.country);
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'whatsapp' | 'card' | 'cod'>('whatsapp');

  const [cardLast4, setCardLast4] = useState('4242');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Order Confirmation State (with Direct WhatsApp Launch & Receipt)
  if (latestOrder) {
    const whatsappHref = buildWhatsAppChatUrl(
      whatsappNumber,
      latestOrder.whatsappMessage ||
        `Hello Manty Queen! Confirming Order #${latestOrder.orderNumber} for ${latestOrder.customer.fullName} — Total $${latestOrder.total.toFixed(2)}.`
    );

    const handleCopyMessage = async () => {
      if (!latestOrder.whatsappMessage) return;
      try {
        await navigator.clipboard.writeText(latestOrder.whatsappMessage);
        setCopiedMessage(true);
        showToast('Order summary copied to clipboard.');
        window.setTimeout(() => setCopiedMessage(false), 2500);
      } catch {
        showToast('Select the message text above to copy.');
      }
    };

    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="border border-[#E6DFD5] bg-[#FAF8F5] p-8 sm:p-12">
          <div className="flex items-center gap-3 text-[#9A7440]">
            <CheckCircle2 className="h-6 w-6" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              {latestOrder.paymentMethod === 'whatsapp'
                ? 'WhatsApp Order Ready to Send'
                : 'Order Confirmed'}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-medium text-[#1C1917] sm:text-4xl">
            Thank you, {latestOrder.customer.fullName.split(' ')[0]}
          </h1>
          <p className="mt-2 text-sm text-[#6B625B]">
            Order <strong className="tabular-nums text-[#1C1917]">#{latestOrder.orderNumber}</strong>{' '}
            — {latestOrder.status}.
          </p>

          {/* Direct WhatsApp Send Panel */}
          <div className="mt-6 border border-[#128C7E]/35 bg-[#128C7E]/8 p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#075E54]">
                  Send Complete Order to Manty Queen WhatsApp
                </p>
                <p className="mt-1 text-xs text-[#6B625B]">
                  Recipient: <strong className="tabular-nums text-[#1C1917]">{formatWhatsAppDisplay(whatsappNumber)}</strong>
                </p>
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#128C7E] px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-[#075E54]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send on WhatsApp</span>
              </a>
            </div>

            {latestOrder.whatsappMessage && (
              <div className="mt-4">
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap border border-[#E6DFD5] bg-white p-4 font-sans text-xs leading-relaxed text-[#1C1917]">
                  {latestOrder.whatsappMessage}
                </pre>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#075E54] hover:underline"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied WhatsApp Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Formatted Order Message</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E6DFD5] py-6 text-xs sm:grid-cols-2">
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#6B625B]">
                Shipping Destination
              </p>
              <p className="mt-2 text-sm text-[#1C1917]">{latestOrder.customer.fullName}</p>
              <p className="text-[#6B625B]">{latestOrder.customer.phone}</p>
              <p className="text-[#6B625B]">
                {latestOrder.shippingAddress.street}
                {latestOrder.shippingAddress.apartment
                  ? `, ${latestOrder.shippingAddress.apartment}`
                  : ''}
              </p>
              <p className="text-[#6B625B]">
                {latestOrder.shippingAddress.city}, {latestOrder.shippingAddress.postalCode}
              </p>
              <p className="text-[#6B625B]">{latestOrder.shippingAddress.country}</p>
            </div>
            <div>
              <p className="font-semibold uppercase tracking-wider text-[#6B625B]">
                Delivery &amp; Payment
              </p>
              <p className="mt-2 text-sm text-[#1C1917]">
                {latestOrder.deliveryMethod === 'express'
                  ? 'Express Atelier Courier (1–2 Business Days)'
                  : 'Insured Standard Delivery (3–5 Business Days)'}
              </p>
              <p className="mt-1 text-[#6B625B]">
                {latestOrder.paymentMethod === 'whatsapp'
                  ? 'WhatsApp Direct Checkout'
                  : latestOrder.paymentMethod === 'cod'
                    ? 'Cash on Delivery (COD)'
                    : 'Card Payment Settled'}
              </p>
            </div>
          </div>

          <ul className="divide-y divide-[#E6DFD5]">
            {latestOrder.items.map((item, idx) => (
              <li
                key={`${item.productId}-${idx}`}
                className="flex items-center justify-between py-4 text-sm"
              >
                <div>
                  <p className="font-medium text-[#1C1917]">{item.name}</p>
                  <p className="text-xs text-[#6B625B]">
                    {item.brand} · {item.selectedColorName} · Size {item.selectedSize} · Qty{' '}
                    {item.quantity}
                  </p>
                </div>
                <span className="font-semibold tabular-nums text-[#1C1917]">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-2 border-t border-[#E6DFD5] pt-4 text-sm">
            <div className="flex justify-between text-[#6B625B]">
              <span>Subtotal</span>
              <span className="tabular-nums">${latestOrder.subtotal.toFixed(2)}</span>
            </div>
            {latestOrder.discountAmount > 0 && (
              <div className="flex justify-between text-[#9A7440]">
                <span>Promo ({latestOrder.promoCodeUsed})</span>
                <span className="tabular-nums">-${latestOrder.discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#6B625B]">
              <span>Shipping</span>
              <span className="tabular-nums">
                {latestOrder.shippingFee === 0
                  ? 'Complimentary'
                  : `$${latestOrder.shippingFee.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#E6DFD5] pt-3 text-base font-semibold text-[#1C1917]">
              <span>Total</span>
              <span className="tabular-nums">${latestOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => navigate('account')}
              className="bg-[#1C1917] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#9A7440]"
            >
              View in Order History
            </button>
            <button
              type="button"
              onClick={() => navigate('catalog', { category: 'all' })}
              className="border border-[#1C1917] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#FAF8F5]"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-medium text-[#1C1917]">
          Your Shopping Bag is Empty
        </h1>
        <p className="mt-2 text-sm text-[#6B625B]">
          Add items from our Iranian Abayas, Flormar cosmetics, or beauty collections before
          proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigate('catalog', { category: 'all' })}
          className="mt-6 bg-[#1C1917] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
        >
          Browse Collection
        </button>
      </div>
    );
  }

  const expressFee = deliveryMethod === 'express' ? 22 : 0;
  const finalShipping = shippingFee + expressFee;
  const finalTotal = Math.max(0, subtotal - discountAmount) + finalShipping;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !street.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setErrorMessage('Please complete all required customer and shipping address fields.');
      return;
    }
    setErrorMessage(null);
    placeOrder({
      customer: { fullName, email, phone },
      shippingAddress: { street, apartment, city, postalCode, country },
      deliveryMethod,
      paymentMethod,
    });
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <button
        type="button"
        onClick={() => navigate('catalog', { category: 'all' })}
        className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#6B625B] hover:text-[#1C1917]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Return to Shopping</span>
      </button>

      <h1 className="font-display text-4xl font-medium text-[#1C1917]">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          {errorMessage && (
            <div className="border border-[#8E3A3A]/40 bg-[#8E3A3A]/10 px-4 py-3 text-xs text-[#8E3A3A]">
              {errorMessage}
            </div>
          )}

          {/* Customer Information */}
          <section className="border border-[#E6DFD5] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#1C1917]">
              1. Customer Information
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="co-name" className="block text-xs font-medium text-[#1C1917]">
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-email" className="block text-xs font-medium text-[#1C1917]">
                  Email Address *
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-phone" className="block text-xs font-medium text-[#1C1917]">
                  WhatsApp / Phone Number *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Shipping Details */}
          <section className="border border-[#E6DFD5] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#1C1917]">
              2. Delivery Address
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="co-street" className="block text-xs font-medium text-[#1C1917]">
                  Street Address *
                </label>
                <input
                  id="co-street"
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-apt" className="block text-xs font-medium text-[#1C1917]">
                  Apartment / Suite
                </label>
                <input
                  id="co-apt"
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-city" className="block text-xs font-medium text-[#1C1917]">
                  City *
                </label>
                <input
                  id="co-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-postal" className="block text-xs font-medium text-[#1C1917]">
                  Postal Code *
                </label>
                <input
                  id="co-postal"
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="co-country" className="block text-xs font-medium text-[#1C1917]">
                  Country *
                </label>
                <input
                  id="co-country"
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#E6DFD5] pt-6">
              <p className="text-xs font-semibold text-[#1C1917]">Delivery Speed</p>
              <label className="flex cursor-pointer items-center justify-between border border-[#E6DFD5] p-4 has-[:checked]:border-[#1C1917] has-[:checked]:bg-[#F2EDE7]/50">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'standard'}
                    onChange={() => setDeliveryMethod('standard')}
                    className="accent-[#1C1917]"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#1C1917]">Insured Standard Shipping</p>
                    <p className="text-xs text-[#6B625B]">3–5 business days</p>
                  </div>
                </div>
                <span className="text-xs font-semibold tabular-nums text-[#1C1917]">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                </span>
              </label>

              <label className="flex cursor-pointer items-center justify-between border border-[#E6DFD5] p-4 has-[:checked]:border-[#1C1917] has-[:checked]:bg-[#F2EDE7]/50">
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="delivery"
                    checked={deliveryMethod === 'express'}
                    onChange={() => setDeliveryMethod('express')}
                    className="accent-[#1C1917]"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#1C1917]">Express Atelier Courier</p>
                    <p className="text-xs text-[#6B625B]">1–2 business days priority</p>
                  </div>
                </div>
                <span className="text-xs font-semibold tabular-nums text-[#1C1917]">
                  +${(22 + shippingFee).toFixed(2)}
                </span>
              </label>
            </div>
          </section>

          {/* Payment & WhatsApp Checkout Option */}
          <section className="border border-[#E6DFD5] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#1C1917]">
              3. Order &amp; Payment Method
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('whatsapp')}
                className={`flex items-center gap-2.5 border p-4 text-left text-xs transition-colors ${
                  paymentMethod === 'whatsapp'
                    ? 'border-[#128C7E] bg-[#128C7E]/10 font-semibold text-[#075E54]'
                    : 'border-[#E6DFD5] text-[#6B625B]'
                }`}
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#128C7E]" />
                <span>Send Order via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`flex items-center gap-2.5 border p-4 text-left text-xs transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-[#1C1917] bg-[#F2EDE7]/60 font-semibold text-[#1C1917]'
                    : 'border-[#E6DFD5] text-[#6B625B]'
                }`}
              >
                <CreditCard className="h-4 w-4 shrink-0 text-[#9A7440]" />
                <span>Credit / Debit Card</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`flex items-center gap-2.5 border p-4 text-left text-xs transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#1C1917] bg-[#F2EDE7]/60 font-semibold text-[#1C1917]'
                    : 'border-[#E6DFD5] text-[#6B625B]'
                }`}
              >
                <Truck className="h-4 w-4 shrink-0 text-[#9A7440]" />
                <span>Cash on Delivery</span>
              </button>
            </div>

            {paymentMethod === 'whatsapp' ? (
              <p className="mt-4 border border-[#128C7E]/30 bg-[#128C7E]/6 p-4 text-xs leading-relaxed text-[#1C1917]">
                Generates a complete itemized WhatsApp order message with your name, phone number,
                delivery address, product names, shades/sizes, quantities, and total price (
                <strong className="tabular-nums">${finalTotal.toFixed(2)}</strong>) to send
                directly to <strong>{formatWhatsAppDisplay(whatsappNumber)}</strong>.
              </p>
            ) : paymentMethod === 'card' ? (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="co-card" className="block text-xs font-medium text-[#1C1917]">
                    Card Number
                  </label>
                  <input
                    id="co-card"
                    type="text"
                    defaultValue={`•••• •••• •••• ${cardLast4}`}
                    onChange={(e) => setCardLast4(e.target.value.slice(-4) || '4242')}
                    className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm tabular-nums text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="co-exp" className="block text-xs font-medium text-[#1C1917]">
                    Expiration
                  </label>
                  <input
                    id="co-exp"
                    type="text"
                    defaultValue="09 / 29"
                    className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm tabular-nums text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="co-cvc" className="block text-xs font-medium text-[#1C1917]">
                    Security Code
                  </label>
                  <input
                    id="co-cvc"
                    type="text"
                    defaultValue="842"
                    className="mt-1.5 h-11 w-full border border-[#E6DFD5] px-3.5 text-sm tabular-nums text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
              </div>
            ) : (
              <p className="mt-4 border border-[#E6DFD5] bg-[#F2EDE7]/45 p-4 text-xs leading-relaxed text-[#6B625B]">
                Pay the courier in cash upon parcel inspection. Total payable on delivery:{' '}
                <strong className="tabular-nums text-[#1C1917]">${finalTotal.toFixed(2)}</strong>.
              </p>
            )}
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 border border-[#E6DFD5] bg-[#F2EDE7]/65 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#1C1917]">Order Summary</h2>

            <ul className="mt-5 divide-y divide-[#E6DFD5]">
              {cart.map((item) => {
                const product = products.find((p) => p.id === item.productId);
                if (!product) return null;
                return (
                  <li key={item.id} className="flex gap-4 py-4">
                    <div className="h-16 w-14 shrink-0 overflow-hidden bg-[#FAF8F5]">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        focusClass={product.imageFocus}
                        fallbackTitle={product.name}
                      />
                    </div>
                    <div className="flex-1 text-xs">
                      <p className="font-semibold text-[#1C1917]">{product.name}</p>
                      <p className="mt-0.5 text-[#6B625B]">
                        {product.brand} · {item.selectedColor.name} · {item.selectedSize} · Qty{' '}
                        {item.quantity}
                      </p>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[#1C1917]">
                      ${(product.price * item.quantity).toFixed(2)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 space-y-2 border-t border-[#E6DFD5] pt-4 text-sm">
              <div className="flex justify-between text-[#6B625B]">
                <span>Subtotal</span>
                <span className="tabular-nums">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && appliedPromo && (
                <div className="flex justify-between text-[#9A7440]">
                  <span>Promo ({appliedPromo.code})</span>
                  <span className="tabular-nums">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B625B]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {finalShipping === 0 ? 'Complimentary' : `$${finalShipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E6DFD5] pt-3 text-base font-semibold text-[#1C1917]">
                <span>Total</span>
                <span className="tabular-nums">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="submit"
              className={`mt-6 flex w-full items-center justify-center gap-2 py-4 text-xs font-semibold uppercase tracking-widest text-white transition-colors ${
                paymentMethod === 'whatsapp'
                  ? 'bg-[#128C7E] hover:bg-[#075E54]'
                  : 'bg-[#1C1917] hover:bg-[#9A7440]'
              }`}
            >
              {paymentMethod === 'whatsapp' ? (
                <>
                  <MessageCircle className="h-4 w-4" />
                  <span>Prepare WhatsApp Order — ${finalTotal.toFixed(2)}</span>
                </>
              ) : (
                <>
                  <Lock className="h-3.5 w-3.5" />
                  <span>Place Order — ${finalTotal.toFixed(2)}</span>
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[11px] text-[#6B625B]">
              Protected by Manty Queen 30-day atelier guarantee
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
};
