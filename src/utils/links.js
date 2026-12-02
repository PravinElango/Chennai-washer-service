import { business } from '../config/business.js';

export function buildWhatsAppLink(message) {
  return `${business.whatsappBase}?text=${encodeURIComponent(message)}`;
}
