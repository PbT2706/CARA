export const WHATSAPP_NUMBER = '919825202016';
export const OFFICE_PHONE_DISPLAY = '+91 98252 02016';
export const OFFICE_EMAIL = 'hello@caratours.in';
export const INSTAGRAM_HANDLE = 'Cara_Tours_and_Travels';
export const INSTAGRAM_URL = 'https://www.instagram.com/Cara_Tours_and_Travels/';
export const FACEBOOK_NAME = 'Cara Tours';
export const FACEBOOK_URL = 'https://www.facebook.com/search/top?q=Cara%20Tours';

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultGreeting =
    "Hello Cara Tours & Travels, I'd like to plan a customised trip. Could you please help me with itinerary ideas and pricing?";
  const message = customMessage?.trim() || defaultGreeting;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
