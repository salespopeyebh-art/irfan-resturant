import { Language, SITE_DATA } from '../data/site';
import { MenuItem } from '../data/menu';

export function formatPrice(price: number | null, lang: Language): string {
  if (price === null) {
    return lang === 'ar' ? 'اسألنا' : 'Ask us';
  }
  const formatted = price.toFixed(3);
  return lang === 'ar' ? `${formatted} د.ب` : `BHD ${formatted}`;
}

export function buildOrderWhatsAppUrl(params: {
  orderId: string;
  orderType: 'Dine-in' | 'Takeaway' | 'Delivery';
  tableNumber?: number | null;
  guests: number;
  customerName: string;
  customerPhone: string;
  items: { item: MenuItem; qty: number }[];
  total: number;
  hasAskUsItems: boolean;
}): string {
  const lines = params.items.map(({ item, qty }) => {
    if (item.price === null) {
      return `• ${qty} × ${item.nameEn} – Ask price`;
    }
    return `• ${qty} × ${item.nameEn} – BHD ${(item.price * qty).toFixed(3)}`;
  });

  const orderHeaderLine =
    params.orderType === 'Dine-in' && params.tableNumber
      ? `New order (${params.orderId}) – Dine-in · Table ${params.tableNumber}`
      : `New order (${params.orderId}) – ${params.orderType} (${params.guests} guests)`;

  const message = [
    `Hello Irfan Pakistani Restaurant 👋`,
    orderHeaderLine,
    ...(params.orderType === 'Dine-in' && params.tableNumber
      ? [`Guests: ${params.guests}`]
      : []),
    ...lines,
    `Total: BHD ${params.total.toFixed(3)}${params.hasAskUsItems ? ' (+ market-price items)' : ''}`,
    `Name: ${params.customerName || '___'}  Phone: ${params.customerPhone || '___'}`,
  ].join('\n');

  return `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildBookingWhatsAppUrl(params: {
  dateLabel: string;
  time: string;
  guests: number;
  seating: string;
  name: string;
  phone: string;
  preOrderItems: { item: MenuItem; qty: number }[];
}): string {
  const preOrderText =
    params.preOrderItems.length > 0
      ? params.preOrderItems
          .map(({ item, qty }) => `${qty}× ${item.nameEn}`)
          .join(', ')
      : 'None';

  const message = [
    `Hello, I'd like to book a table 🍽️`,
    `Date: ${params.dateLabel} · Time: ${params.time}`,
    `Guests: ${params.guests} · Seating: ${params.seating}`,
    `Name: ${params.name || '___'} · Phone: ${params.phone || '___'}`,
    `Pre-order: ${preOrderText}`,
  ].join('\n');

  return `https://wa.me/${SITE_DATA.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
