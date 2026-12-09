import { business } from '../content';

/** Opens WhatsApp with a message already typed for the customer. */
export const wa = (message = '', number = business.whatsapp) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

export const tel = (number = business.whatsapp) => `tel:+${number}`;
