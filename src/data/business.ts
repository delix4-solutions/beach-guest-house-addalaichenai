/**
 * Verified business facts – the single source of truth.
 *
 * DATA RULE: only information confirmed in the project brief lives here.
 * Do not add addresses, coordinates, e-mails, opening hours, reviews,
 * room sizes, bed types or amenities that the owner has not confirmed.
 */
export const business = {
  name: 'Beach Guest House',
  type: 'Beachfront Guest House',

  locality: 'Addalaichenai',
  district: 'Ampara District',
  province: 'Eastern Province',
  country: 'Sri Lanka',
  countryCode: 'LK',

  phoneDisplay: '+94 77 230 9128',
  phoneHref: 'tel:+94772309128',
  /** International format, digits only – used by wa.me links. */
  whatsappNumber: '94772309128',

  mapsUrl: 'https://maps.app.goo.gl/S1YLirGRxwKfBYXJ8',
  /** Search query for the map embed – no invented coordinates. */
  mapsQuery: 'Beach Guest House Addalaichenai',

  google: {
    rating: 4.2,
    reviewCount: 89,
  },

  checkIn: { from: '14:00', to: '00:00' },
  checkOut: { from: '10:00', to: '11:00' },

  credit: {
    name: 'Delix4 Software Solutions',
  },
} as const;

export type RoomId = 'ac' | 'nonac';

export interface Room {
  id: RoomId;
  /** Price per night in Sri Lankan Rupees. */
  pricePerNight: number;
  available: number;
}

export const rooms: readonly Room[] = [
  { id: 'ac', pricePerNight: 6000, available: 5 },
  { id: 'nonac', pricePerNight: 4000, available: 2 },
] as const;

/** Section anchors – shared by navigation, footer and CTAs. */
export const sectionIds = {
  home: 'home',
  rooms: 'rooms',
  facilities: 'facilities',
  gallery: 'gallery',
  location: 'location',
  book: 'book',
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

/** Search-based Google Maps embed, labelled in the visitor's language. */
export function mapsEmbedUrl(lang: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&hl=${lang}&output=embed`;
}
