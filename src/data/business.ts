/**
 * Verified business facts – the single source of truth.
 *
 * DATA RULE: only information confirmed in the project brief lives here.
 * Do not add addresses, coordinates, e-mails, opening hours, reviews,
 * room sizes, bed types or amenities that the owner has not confirmed.
 */
/** The owner's real WhatsApp number (+94 77 230 9128). */
const OWNER_WHATSAPP_NUMBER = '94772309128';

/**
 * Demo-period WhatsApp number (070 404 2422). While set, all WhatsApp buttons
 * open this number instead of the owner's. Set to null before going live.
 */
const DEMO_WHATSAPP_NUMBER: string | null = '94704042422';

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
  /**
   * Number every WhatsApp button opens (international format, digits only).
   * DEMO: points at Delix4's demo number so test enquiries don't reach the owner.
   * Going live: set DEMO_WHATSAPP_NUMBER (below) to null → owner's number is used.
   */
  whatsappNumber: DEMO_WHATSAPP_NUMBER ?? OWNER_WHATSAPP_NUMBER,
  ownerWhatsappNumber: OWNER_WHATSAPP_NUMBER,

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
    url: 'https://delix4.com',
  },
} as const;

export type RoomId = 'ac' | 'nonac';

export interface Room {
  id: RoomId;
  /** Price per night in Sri Lankan Rupees. */
  pricePerNight: number;
  available: number;
  /**
   * Maximum guests per room. Leave undefined until the owner confirms it –
   * the room card only shows the line when a value is set.
   */
  maxGuests?: number;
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
