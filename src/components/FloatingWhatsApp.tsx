import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppChatUrl, formatWhatsAppDisplay } from '../config/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const { whatsappNumber, setWhatsappNumber } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const [customMessage, setCustomMessage] = useState('');
  const [isEditingNumber, setIsEditingNumber] = useState(false);
  const [numberInput, setNumberInput] = useState(whatsappNumber);

  const quickTopics = [
    {
      label: 'Dresses & Abayas sizing inquiry',
      message: 'Hello Manty Queen! Could you advise me on sizing and fabrics for your Dresses and Abayas?',
    },
    {
      label: 'Flormar & skincare shade matching',
      message: 'Hello Manty Queen! I would love help choosing my Flormar makeup & skincare essentials.',
    },
    {
      label: 'Check delivery & custom order',
      message: 'Hello Manty Queen! I have a question about delivery and placing an order.',
    },
  ];

  const handleSaveNumber = (e: React.FormEvent) => {
    e.preventDefault();
    setWhatsappNumber(numberInput);
    setIsEditingNumber(false);
  };

  const activeChatHref = buildWhatsAppChatUrl(
    whatsappNumber,
    customMessage.trim() || 'Hello Manty Queen! I would like styling or order assistance.'
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Concierge"
          className="w-[calc(100vw-2.5rem)] max-w-sm overflow-hidden rounded-2xl border border-[#F0D5DF] bg-white shadow-2xl"
        >
          {/* Concierge Header */}
          <div className="flex items-center justify-between bg-[#33272B] px-5 py-4 text-white">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F8DDE5]">
                Direct Concierge
              </p>
              <h3 className="font-display text-xl font-medium">Manty Queen on WhatsApp</h3>
              <p className="mt-0.5 text-[11px] tabular-nums text-[#F8DDE5]/80">
                {formatWhatsAppDisplay(whatsappNumber)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp chat widget"
              className="flex h-8 w-8 items-center justify-center rounded-full text-white/75 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Quick Inquiry Topics */}
          <div className="space-y-2.5 bg-[#FDF6F9] p-5">
            <p className="text-xs text-[#6D5B61]">
              Chat directly with our boutique team for dress sizing, Flormar shade matching, or
              instant WhatsApp orders:
            </p>
            <div className="space-y-1.5">
              {quickTopics.map((topic) => (
                <a
                  key={topic.label}
                  href={buildWhatsAppChatUrl(whatsappNumber, topic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-lg border border-[#F0D5DF] bg-white px-3.5 py-2.5 text-xs font-medium text-[#33272B] transition-colors hover:border-[#D98FA5] hover:bg-[#FDF0F4]"
                >
                  {topic.label}
                </a>
              ))}
            </div>

            {/* Custom Message */}
            <div className="pt-2">
              <label htmlFor="wa-quick-msg" className="sr-only">
                Write a WhatsApp message
              </label>
              <div className="flex gap-2">
                <input
                  id="wa-quick-msg"
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Write your question..."
                  className="h-10 flex-1 rounded-lg border border-[#F0D5DF] bg-white px-3 text-xs text-[#33272B] placeholder:text-[#6D5B61] focus:border-[#D98FA5] focus:outline-none"
                />
                <a
                  href={activeChatHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F4C3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0B3A2C]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Chat</span>
                </a>
              </div>
            </div>

            {/* Store Owner WhatsApp Number Editor */}
            <div className="border-t border-[#F0D5DF] pt-3">
              {isEditingNumber ? (
                <form onSubmit={handleSaveNumber} className="space-y-2">
                  <label htmlFor="wa-owner-num" className="block text-[11px] font-medium text-[#33272B]">
                    Store Owner WhatsApp (with country code)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="wa-owner-num"
                      type="tel"
                      value={numberInput}
                      onChange={(e) => setNumberInput(e.target.value)}
                      placeholder="e.g. 971501234567"
                      className="h-9 flex-1 rounded-lg border border-[#F0D5DF] bg-white px-2.5 text-xs tabular-nums text-[#33272B] focus:border-[#D98FA5] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-9 rounded-lg bg-[#C4728C] px-3 text-[11px] font-medium text-white"
                    >
                      Save
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setNumberInput(whatsappNumber);
                    setIsEditingNumber(true);
                  }}
                  className="text-[11px] text-[#6D5B61] underline hover:text-[#33272B]"
                >
                  Update store WhatsApp number
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Chat with Manty Queen on WhatsApp"
        className="flex h-12 items-center gap-2.5 rounded-full bg-[#0F4C3A] px-5 text-xs font-semibold tracking-wide text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-[#0B3A2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C3A]"
      >
        <MessageCircle className="h-4 w-4 fill-white/15" />
        <span className="whitespace-nowrap">WhatsApp Us</span>
      </button>
    </div>
  );
};
