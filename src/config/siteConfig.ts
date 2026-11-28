/**
 * Central configuration for Zeenat Car Detailing.
 * Update these placeholder values with verified studio details before going live.
 */
export const SITE_CONFIG = {
  brandName: 'ZEENAT CAR DETAILING',
  tagline: 'PRECISION. PASSION. PERFECTION.',
  city: 'Lahore, Pakistan',
  // Configurable placeholder WhatsApp number (international format without '+' or spaces)
  whatsappNumber: '923000000000',
  displayPhone: '+92 300 000 0000 (Placeholder)',
  email: 'concierge@zeenatdetailing.example',
  addressLine1: 'Studio Address Placeholder — Gulberg III / DHA Phase 6',
  addressLine2: 'Lahore, Punjab, Pakistan',
  hours: 'Mon – Sat · 10:00 AM – 8:00 PM (Configurable)',
  instagramHandle: '@zeenatcardetailing.demo',
  instagramUrl: 'https://instagram.com/',
  mapsEmbedConfigured: false,
  googleMapsUrl: 'https://maps.google.com/?q=Lahore+Pakistan',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getDefaultWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brandName}, I would like to inquire about booking a luxury detailing appointment in Lahore.`
  );
}
