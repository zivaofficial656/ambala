import { siteConfig } from '../config/siteConfig';

export interface BookingDetails {
  name?: string;
  phone?: string;
  service?: string;
  date?: string;
  time?: string;
  guests?: string;
  notes?: string;
}

export function buildWhatsAppMessage(details: BookingDetails = {}): string {
  const lines: string[] = [
    `Hello ${siteConfig.brandName}, I would like to enquire about booking a spa appointment in ${siteConfig.city}.`,
  ];

  if (details.service) lines.push(`Service: ${details.service}`);
  if (details.guests) lines.push(`Guests: ${details.guests}`);
  if (details.date) lines.push(`Preferred Date: ${details.date}`);
  if (details.time) lines.push(`Preferred Time: ${details.time}`);
  if (details.name) lines.push(`Name: ${details.name}`);
  if (details.phone) lines.push(`Phone: ${details.phone}`);
  if (details.notes?.trim()) lines.push(`Notes: ${details.notes.trim()}`);

  lines.push('Please share availability and session details. Thank you.');
  return lines.join('\n');
}

export function getWhatsAppUrl(details: BookingDetails = {}): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, '');
  const encodedText = encodeURIComponent(buildWhatsAppMessage(details));

  // When a real business WhatsApp number is configured, open direct chat.
  // When still using placeholder configuration, wa.me/?text=... lets visitors
  // preview the exact pre-filled message without messaging a stranger's number.
  if (cleanNumber) {
    return `https://wa.me/${cleanNumber}?text=${encodedText}`;
  }
  return `https://wa.me/?text=${encodedText}`;
}

export function getTelHref(): string | null {
  const cleaned = siteConfig.phoneDial.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}
