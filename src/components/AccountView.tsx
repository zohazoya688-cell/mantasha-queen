import React, { useState } from 'react';
import { MessageCircle, Package, UserCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatWhatsAppDisplay } from '../config/whatsapp';

export const AccountView: React.FC = () => {
  const { profile, updateProfile, orders, navigate, whatsappNumber, setWhatsappNumber } =
    useStore();

  const [formState, setFormState] = useState(profile);
  const [merchantPhone, setMerchantPhone] = useState(whatsappNumber);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formState);
  };

  const handleSaveWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setWhatsappNumber(merchantPhone);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
      <div className="border-b border-[#E6DFD5] pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9A7440]">
          Client Atelier
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-medium text-[#1C1917]">
          My Account &amp; Orders
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Customer Profile + Merchant WhatsApp Configuration */}
        <div className="space-y-8 lg:col-span-5">
          <section className="border border-[#E6DFD5] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <UserCheck className="h-4 w-4 text-[#9A7440]" />
              <h2 className="font-display text-2xl font-medium text-[#1C1917]">
                Profile &amp; Saved Address
              </h2>
            </div>

            <form onSubmit={handleSave} className="mt-6 space-y-4">
              <div>
                <label htmlFor="acc-name" className="block text-xs font-medium text-[#1C1917]">
                  Full Name
                </label>
                <input
                  id="acc-name"
                  type="text"
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  className="mt-1.5 h-10 w-full border border-[#E6DFD5] px-3 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="acc-email" className="block text-xs font-medium text-[#1C1917]">
                    Email
                  </label>
                  <input
                    id="acc-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="mt-1.5 h-10 w-full border border-[#E6DFD5] px-3 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="acc-phone" className="block text-xs font-medium text-[#1C1917]">
                    Phone
                  </label>
                  <input
                    id="acc-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="mt-1.5 h-10 w-full border border-[#E6DFD5] px-3 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="acc-street" className="block text-xs font-medium text-[#1C1917]">
                  Street Address
                </label>
                <input
                  id="acc-street"
                  type="text"
                  value={formState.address.street}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      address: { ...formState.address, street: e.target.value },
                    })
                  }
                  className="mt-1.5 h-10 w-full border border-[#E6DFD5] px-3 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="acc-city" className="block text-xs font-medium text-[#1C1917]">
                    City
                  </label>
                  <input
                    id="acc-city"
                    type="text"
                    value={formState.address.city}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        address: { ...formState.address, city: e.target.value },
                      })
                    }
                    className="mt-1.5 h-10 w-full border border-[#E6DFD5] px-3 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="acc-postal" className="block text-xs font-medium text-[#1C1917]">
                    Postal Code
                  </label>
                  <input
                    id="acc-postal"
                    type="text"
                    value={formState.address.postalCode}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        address: { ...formState.address, postalCode: e.target.value },
                      })
                    }
                    className="mt-1.5 h-10 w-full border border-[#E6DFD5] px-3 text-sm text-[#1C1917] focus:border-[#9A7440] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 w-full bg-[#1C1917] py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5] transition-colors hover:bg-[#9A7440]"
              >
                Save Profile Details
              </button>
            </form>
          </section>

          {/* Store Owner WhatsApp Integration Setting */}
          <section className="border border-[#128C7E]/30 bg-[#F2EDE7]/65 p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <MessageCircle className="h-4 w-4 text-[#128C7E]" />
              <h2 className="font-display text-2xl font-medium text-[#1C1917]">
                Store WhatsApp Number
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#6B625B]">
              All &ldquo;Order on WhatsApp&rdquo; buttons, the floating chat button, and WhatsApp
              checkouts route directly to{' '}
              <strong className="tabular-nums text-[#1C1917]">
                {formatWhatsAppDisplay(whatsappNumber)}
              </strong>
              . Update your personal WhatsApp number below (include country code).
            </p>
            <form onSubmit={handleSaveWhatsApp} className="mt-4 flex gap-2">
              <label htmlFor="acc-wa-num" className="sr-only">
                Merchant WhatsApp Number
              </label>
              <input
                id="acc-wa-num"
                type="tel"
                value={merchantPhone}
                onChange={(e) => setMerchantPhone(e.target.value)}
                placeholder="e.g. 971501234567"
                className="h-10 flex-1 border border-[#E6DFD5] bg-white px-3 text-sm tabular-nums text-[#1C1917] focus:border-[#128C7E] focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 bg-[#128C7E] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#075E54]"
              >
                Update
              </button>
            </form>
          </section>
        </div>

        {/* Order History */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E6DFD5] pb-4">
            <div className="flex items-center gap-2.5">
              <Package className="h-4 w-4 text-[#9A7440]" />
              <h2 className="font-display text-2xl font-medium text-[#1C1917]">Order History</h2>
            </div>
            <span className="text-xs tabular-nums text-[#6B625B]">{orders.length} orders</span>
          </div>

          {orders.length === 0 ? (
            <div className="mt-6 border border-[#E6DFD5] bg-[#F2EDE7]/45 p-10 text-center">
              <p className="font-display text-2xl text-[#1C1917]">No orders placed yet</p>
              <p className="mt-1.5 text-sm text-[#6B625B]">
                Once you complete a purchase or WhatsApp order, your receipts will appear here.
              </p>
              <button
                type="button"
                onClick={() => navigate('catalog', { category: 'all' })}
                className="mt-5 bg-[#1C1917] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#FAF8F5]"
              >
                Explore Manty Queen
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              {orders.map((order) => (
                <article key={order.orderNumber} className="border border-[#E6DFD5] bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6DFD5] pb-4 text-xs">
                    <div>
                      <span className="font-semibold tabular-nums text-[#1C1917]">
                        Order #{order.orderNumber}
                      </span>
                      <span className="ml-2 text-[#6B625B]">· {order.createdAt}</span>
                    </div>
                    <span className="font-medium text-[#9A7440]">{order.status}</span>
                  </div>

                  <ul className="divide-y divide-[#E6DFD5]">
                    {order.items.map((item, idx) => (
                      <li
                        key={`${order.orderNumber}-${idx}`}
                        className="flex items-center justify-between py-3 text-sm"
                      >
                        <div>
                          <p className="font-medium text-[#1C1917]">{item.name}</p>
                          <p className="text-xs text-[#6B625B]">
                            {item.brand} · {item.selectedColorName} · Size {item.selectedSize} ·
                            Qty {item.quantity}
                          </p>
                        </div>
                        <span className="font-medium tabular-nums text-[#1C1917]">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between border-t border-[#E6DFD5] pt-3 text-sm font-semibold text-[#1C1917]">
                    <span>Total</span>
                    <span className="tabular-nums">${order.total.toFixed(2)}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
