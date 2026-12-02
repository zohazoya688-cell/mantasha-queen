import React from 'react';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl, formatWhatsAppDisplay } from '../config/whatsapp';

export const Footer: React.FC = () => {
  const { navigate, whatsappNumber } = useStore();

  const whatsappContactUrl = buildWhatsAppChatUrl(
    whatsappNumber,
    'Hello Manty Queen! I am visiting your online boutique and would like assistance.'
  );

  return (
    <footer className="border-t border-[#F8DDE5]/20 bg-[#0B0B0B] text-[#FFFBE6]">
      <div className="mx-auto max-w-[1360px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Bio */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="font-display text-3xl font-semibold tracking-wider text-[#FFFBE6] transition-colors hover:text-[#FF8BA7]"
            >
              MANTY QUEEN
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8DDE5]/75">
              A luxury fashion and beauty house for couture dresses, Iranian &amp; butterfly
              abayas, bridal ensembles, pastel accessories, clean skincare, and gift keepsakes.
            </p>
            <div className="mt-6 flex items-center gap-5 text-xs uppercase tracking-widest text-[#FF8BA7]">
              <a
                href={whatsappContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFFBE6]"
              >
                WhatsApp
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="transition-colors hover:text-[#FFFBE6]"
              >
                Instagram
              </a>
              <a
                href="#pinterest"
                onClick={(e) => e.preventDefault()}
                className="transition-colors hover:text-[#FFFBE6]"
              >
                Pinterest
              </a>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8BA7]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8DDE5]/80">
              {CATEGORIES.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => {
                      if (cat.id === 'dresses') navigate('dresses');
                      else if (cat.id === 'abayas') navigate('abayas');
                      else if (cat.id === 'koria-abayas') navigate('koria-abayas');
                      else if (cat.id === 'wedding') navigate('wedding');
                      else if (cat.id === 'makeup-cosmetics') navigate('makeup');
                      else navigate('catalog', { category: cat.id });
                    }}
                    className="transition-colors hover:text-[#FFFBE6]"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Services */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8BA7]">
              Boutique
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8DDE5]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'jewelry' })}
                  className="hover:text-[#FFFBE6]"
                >
                  Fine Jewellery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'accessories' })}
                  className="hover:text-[#FFFBE6]"
                >
                  Cute Accessories
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'gift-collections' })}
                  className="hover:text-[#FFFBE6]"
                >
                  Gift Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { category: 'beauty-skincare' })}
                  className="hover:text-[#FFFBE6]"
                >
                  Skincare Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('account')}
                  className="hover:text-[#FFFBE6]"
                >
                  My Account &amp; Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('wishlist')}
                  className="hover:text-[#FFFBE6]"
                >
                  Saved Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('checkout')}
                  className="hover:text-[#FFFBE6]"
                >
                  Checkout &amp; WhatsApp Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Direct WhatsApp */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8BA7]">
              Contact &amp; Concierge
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F8DDE5]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF8BA7]" />
                <span>418 Mercer Street, SoHo, New York, NY 10013</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF8BA7]" />
                <span className="tabular-nums">{formatWhatsAppDisplay(whatsappNumber)}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FF8BA7]" />
                <span>concierge@mantyqueen.com</span>
              </li>
              <li>
                <a
                  href={whatsappContactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-[#FF8BA7] px-5 py-2.5 text-xs font-bold text-[#0B0B0B] transition-colors hover:bg-[#FFFBE6]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Message on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F8DDE5]/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Manty Queen Atelier. All rights reserved.</p>
          <p>Insured Worldwide Shipping · Direct WhatsApp Concierge</p>
        </div>
      </div>
    </footer>
  );
};
