import { OrderItemSummary, Product, ProductColor, ShippingAddress } from '../types/store';

// Replace with your personal WhatsApp number in international format without '+' or spaces (e.g., '971501234567' or '12125550192')
export const DEFAULT_WHATSAPP_NUMBER = '12125550192';

export function sanitizeWhatsAppDigits(input: string): string {
  const digits = input.replace(/[^\d]/g, '');
  return digits || DEFAULT_WHATSAPP_NUMBER;
}

export function formatWhatsAppDisplay(input: string): string {
  const digits = sanitizeWhatsAppDigits(input);
  return `+${digits}`;
}

export function buildWhatsAppChatUrl(phoneNumber: string, message: string): string {
  const digits = sanitizeWhatsAppDigits(phoneNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppMessage(
  product: Product,
  selectedSize: string,
  selectedColor: ProductColor,
  quantity = 1
): string {
  const lineTotal = (product.price * quantity).toFixed(2);
  return [
    `Hello Manty Queen! I would like to order:`,
    ``,
    `• Product: ${product.name}`,
    `• Brand: ${product.brand}`,
    `• Shade / Color: ${selectedColor.name}`,
    `• Size / Option: ${selectedSize}`,
    `• Quantity: ${quantity}`,
    `• Total Price: $${lineTotal}`,
    ``,
    `Please let me know availability and delivery steps.`,
  ].join('\n');
}

export function buildCheckoutWhatsAppMessage(params: {
  orderNumber?: string;
  customer: { fullName: string; email: string; phone: string };
  shippingAddress: ShippingAddress;
  deliveryMethod: 'standard' | 'express';
  items: OrderItemSummary[];
  subtotal: number;
  discountAmount: number;
  promoCodeUsed?: string;
  shippingFee: number;
  total: number;
}): string {
  const addressLines = [
    params.shippingAddress.street,
    params.shippingAddress.apartment,
    `${params.shippingAddress.city}, ${params.shippingAddress.postalCode}`,
    params.shippingAddress.country,
  ]
    .filter(Boolean)
    .join(', ');

  const itemLines = params.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.brand}) — ${item.selectedColorName}, Size ${item.selectedSize} × ${item.quantity} = $${(
        item.price * item.quantity
      ).toFixed(2)}`
  );

  const lines = [
    `*NEW MANTY QUEEN ORDER${params.orderNumber ? ` #${params.orderNumber}` : ''}*`,
    ``,
    `*Customer Details:*`,
    `• Name: ${params.customer.fullName}`,
    `• Phone: ${params.customer.phone}`,
    `• Email: ${params.customer.email}`,
    `• Delivery Address: ${addressLines}`,
    `• Delivery Speed: ${
      params.deliveryMethod === 'express' ? 'Express Courier (1–2 Days)' : 'Standard Insured (3–5 Days)'
    }`,
    ``,
    `*Ordered Items:*`,
    ...itemLines,
    ``,
    `*Order Summary:*`,
    `• Subtotal: $${params.subtotal.toFixed(2)}`,
    ...(params.discountAmount > 0
      ? [
          `• Discount${params.promoCodeUsed ? ` (${params.promoCodeUsed})` : ''}: -$${params.discountAmount.toFixed(2)}`,
        ]
      : []),
    `• Shipping: ${params.shippingFee === 0 ? 'Complimentary' : `$${params.shippingFee.toFixed(2)}`}`,
    `• *Total Price: $${params.total.toFixed(2)}*`,
  ];

  return lines.join('\n');
}
