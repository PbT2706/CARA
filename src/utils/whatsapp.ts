// Enquiry numbers. The first one receives every WhatsApp button on the site.
export const WHATSAPP_NUMBERS = [
  '+91 98799 12540',
  '+91 90996 18520',
  '+91 84018 79496',
  '+91 78747 74825',
] as const;
// Phone and hours are also written out in index.html (structured data for Google).
export const OFFICE_PHONE_CONTACT = 'Nirav Sachde (Director)';
export const OFFICE_PHONE_DISPLAY = '+91 94094 74825';
export const OFFICE_HOURS = 'Mon – Sat: 10:00 AM – 6:00 PM IST';
export const OFFICE_HOURS_CLOSED = 'Closed on Sundays and public holidays';
export const OFFICE_EMAIL = 'hello@caratours.in';
// Also written out in index.html (structured data for Google); keep the two in step.
export const OFFICE_ADDRESS =
  'Office No. A-36, Ground Floor, Pantheon Commercial Complex, Front of Prince Residency, Mirzapar Highway, Bhuj - Kutch, Gujarat 370001, India';
export const OFFICE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Cara Tours and Travels, Pantheon Commercial Complex, Mirzapar Highway, Bhuj, Gujarat 370001'
)}`;
export const INSTAGRAM_HANDLE = 'Cara_Tours_and_Travels';
export const INSTAGRAM_URL = 'https://www.instagram.com/Cara_Tours_and_Travels/';
export const FACEBOOK_NAME = 'Cara Tours';
export const FACEBOOK_URL = 'https://www.facebook.com/search/top?q=Cara%20Tours';

export function buildWhatsAppUrl(
  customMessage?: string,
  number: string = WHATSAPP_NUMBERS[0]
): string {
  const defaultGreeting =
    "Hello Cara Tours & Travels, I'd like to plan a customised trip. Could you please help me with itinerary ideas and pricing?";
  const message = customMessage?.trim() || defaultGreeting;
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
}
