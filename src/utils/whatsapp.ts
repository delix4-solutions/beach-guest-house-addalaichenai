import { business } from '@/data/business';

/**
 * Build a wa.me link with a pre-filled, URL-encoded message.
 * All booking enquiries go through WhatsApp – nothing is confirmed automatically.
 */
export function whatsappUrl(message: string, number: string = business.whatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Shared attributes for every outbound WhatsApp / Maps link. */
export const externalLinkProps = {
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;
