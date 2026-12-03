/**
 * Central English / Tamil dictionary.
 *
 * `en` defines the shape; `ta` is typed against it, so TypeScript fails the
 * build if a Tamil string is missing. Business name, phone number, URLs and
 * brand names (WhatsApp, Google, Delix4) are intentionally NOT translated.
 *
 * Sections are added slice by slice; Slice 08 completes and reviews Tamil.
 */

const en = {
  meta: {
    title: 'Beach Guest House Addalaichenai | Beachfront Stay in Sri Lanka',
  },

  nav: {
    home: 'Home',
    rooms: 'Rooms',
    facilities: 'Facilities',
    gallery: 'Gallery',
    location: 'Location',
    bookNow: 'Book on WhatsApp',
    bookShort: 'Book Now',
    contact: 'Contact',
  },

  common: {
    perNight: 'per night',
    opensInNewTab: 'opens in a new tab',
    skipToContent: 'Skip to main content',
    locationShort: 'Addalaichenai, Sri Lanka',
    brandTagline: 'Addalaichenai · Sri Lanka',
  },

  /** Screen-reader-only labels. */
  a11y: {
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    language: 'Choose language',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    menu: 'Menu',
    callUs: 'Call us',
  },

  hero: {
    eyebrow: 'Beachfront guest house · Addalaichenai',
    titleBefore: 'Your peaceful ',
    titleEm: 'beachfront stay',
    titleAfter: ' in Addalaichenai',
    subtitle: 'Sea-view rooms, a clean sandy beach and space for family and friends.',
    viewRooms: 'View Rooms',
    priceFrom: 'Rooms from {price} per night',
    ratingOnGoogle: 'on Google',
    reviews: '{count} reviews',
    outOf5: ' out of 5',
  },

  highlights: {
    title: 'Highlights',
    seaView: 'Sea view from every room',
    balcony: 'Private balcony',
    bathroom: 'Attached bathroom',
    beach: 'Beach directly in front',
    parking: 'Parking for 6+ vehicles',
    bbq: 'BBQ facilities',
  },

  rooms: {
    eyebrow: 'Rooms & rates',
    title: 'Find Your Perfect Room',
    description: 'Enjoy a comfortable stay with beautiful sea views and your own private balcony.',
    ac: 'AC Room',
    nonac: 'Non-AC Room',
    available: '{count} rooms available',
    maxGuests: 'Up to {count} guests per room',
    included: 'Included',
    seaView: 'Sea view',
    balcony: 'Private balcony',
    bathroom: 'Attached bathroom',
    bookRoom: 'Book this room on WhatsApp',
    note: 'Send us your dates on WhatsApp and we will confirm availability before you book.',
  },

  facilities: {
    eyebrow: 'Facilities',
    title: 'Everything You Need for a Relaxing Stay',
    kitchen: {
      title: 'Kitchen',
      items: ['Fully equipped kitchen', 'Refrigerator and essentials', 'Gas available at an extra charge'],
    },
    parking: {
      title: 'Parking',
      items: ['Spacious private parking', 'Capacity for more than 6 vehicles'],
    },
    outdoor: {
      title: 'Outdoor',
      items: ['Clean sandy beach directly in front', "Kids' sandy play area", 'Barbecue facilities'],
    },
    functions: {
      title: 'Functions & Events',
      items: [
        'Separate areas for small functions and gatherings',
        'Stage for small events',
        'Dedicated cooking area for large groups',
      ],
      cta: 'Enquire on WhatsApp',
    },
  },

  perfectFor: {
    eyebrow: 'Made for sharing',
    title: 'Perfect for Every Occasion',
    family: { title: 'Family Holidays', text: 'Sea-view rooms and a sandy play area for the kids.' },
    friends: { title: "Friends' Trips", text: 'Barbecue evenings and parking for more than 6 vehicles.' },
    functions: { title: 'Small Functions', text: 'Separate areas, a stage and a cooking area for groups.' },
    beach: { title: 'Relaxing Beach Breaks', text: 'A clean sandy beach directly in front of the guest house.' },
  },

  checkInOut: {
    eyebrow: 'Plan your stay',
    title: 'Check-in & Check-out',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    checkInFrom: '2:00 PM',
    checkInTo: '12:00 midnight',
    checkOutFrom: '10:00 AM',
    checkOutTo: '11:00 AM',
    to: 'to',
  },

  gallery: {
    eyebrow: 'Gallery',
    title: 'A Glimpse of Your Beachside Stay',
    description: 'A look around the guest house, the rooms and the beachside garden.',
    open: 'Open photo',
    viewer: 'Photo viewer',
    previous: 'Previous photo',
    next: 'Next photo',
    close: 'Close photo viewer',
    counter: '{current} of {total}',
  },

  location: {
    eyebrow: 'Location',
    title: 'Find Your Beachfront Escape',
    name: 'Beach Guest House, Addalaichenai',
    address: 'Addalaichenai, Ampara District, Eastern Province, Sri Lanka',
    addressLabel: 'Address',
    phoneLabel: 'Phone',
    openMaps: 'Open in Google Maps',
    whatsapp: 'Chat on WhatsApp',
    mapTitle: 'Map showing Beach Guest House in Addalaichenai',
  },

  booking: {
    eyebrow: 'Book direct',
    title: 'Ready for a memorable beach stay?',
    text: 'Contact us directly to plan your stay with family and friends.',
    cta: 'Book Your Stay on WhatsApp',
    orCall: 'Or call us on',
  },

  floating: {
    label: 'Chat with us on WhatsApp',
  },

  footer: {
    tagline: 'A peaceful beachfront guest house in Addalaichenai, Sri Lanka.',
    explore: 'Explore',
    address: 'Addalaichenai, Ampara District, Sri Lanka',
    whatsapp: 'Message us on WhatsApp',
    maps: 'View on Google Maps',
    reviews: 'Read our {count} reviews on Google',
    rights: '© {year} Beach Guest House. All rights reserved.',
    credit: 'Website by',
  },

  /** Image alt text – describes what is visible in each photograph. */
  alt: {
    hero: 'Tiled garden patio lined with coconut palms, opening through a yellow gate onto the beach and sea',
    'room-ac': 'Guest bedroom with a double bed, sage-green feature wall and floor lamp',
    'room-nonac': 'Guest bedroom with a double bed, framed botanical prints and full-length curtains',
    'beach-1': 'Sandy garden shaded by coconut palms, with the sea visible beyond the boundary railing',
    hall: 'Sitting room with carved wooden sofas and a large window onto the garden',
    kitchen: 'Kitchen with wooden cabinets, a two-burner gas hob and a refrigerator',
    parking: 'Wide paved courtyard lined with palms, leading to the beach gate',
    'gallery-1': 'Front of the guest house at dusk, with warm lighting on the upper terrace',
    'gallery-2': 'Attached bathroom with tiled walls, shower and washbasin',
    'gallery-3': 'Upstairs terrace lounge with wooden reclining chairs and a seating area',
    'gallery-4': 'Upstairs terrace with a dining table, chairs and a washbasin',
    'gallery-5': 'Entrance lobby with a desk, opening onto the courtyard',
    'gallery-6': 'Covered open-air hall in the sandy garden, under coconut palms',
    placeholder: 'Photo coming soon',
  },

  /** Pre-filled WhatsApp messages. Line breaks are kept and URL-encoded. */
  whatsapp: {
    general:
      "Hello! I'm interested in staying at Beach Guest House, Addalaichenai.\n\n" +
      'Check-in date:\nCheck-out date:\nNumber of guests:\nRoom preference:\n\n' +
      'Please share the availability and booking details. Thank you!',
    ac:
      "Hello! I'd like to book an AC room at Beach Guest House, Addalaichenai.\n\n" +
      'Check-in date:\nCheck-out date:\nNumber of guests:\n\n' +
      'Please share the availability. Thank you!',
    nonac:
      "Hello! I'd like to book a Non-AC room at Beach Guest House, Addalaichenai.\n\n" +
      'Check-in date:\nCheck-out date:\nNumber of guests:\n\n' +
      'Please share the availability. Thank you!',
    functions:
      "Hello! I'd like to enquire about holding a small function or event at Beach Guest House, Addalaichenai.\n\n" +
      'Type of event:\nDate:\nNumber of guests:\n\n' +
      'Please share the details. Thank you!',
  },
};

type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> };
export type Translation = Widen<typeof en>;

const ta: Translation = {
  meta: {
    title: 'Beach Guest House அட்டாளைச்சேனை | இலங்கையில் கடற்கரையோரத் தங்குமிடம்',
  },

  nav: {
    home: 'முகப்பு',
    rooms: 'அறைகள்',
    facilities: 'வசதிகள்',
    gallery: 'புகைப்படங்கள்',
    location: 'அமைவிடம்',
    bookNow: 'WhatsApp மூலம் முன்பதிவு',
    bookShort: 'முன்பதிவு',
    contact: 'தொடர்புக்கு',
  },

  common: {
    perNight: 'ஒரு இரவுக்கு',
    opensInNewTab: 'புதிய தாவலில் திறக்கும்',
    skipToContent: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்',
    locationShort: 'அட்டாளைச்சேனை, இலங்கை',
    brandTagline: 'அட்டாளைச்சேனை · இலங்கை',
  },

  a11y: {
    mainNav: 'முதன்மை வழிசெலுத்தல்',
    mobileNav: 'மெனு வழிசெலுத்தல்',
    language: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    openMenu: 'மெனுவைத் திறக்கவும்',
    closeMenu: 'மெனுவை மூடவும்',
    menu: 'மெனு',
    callUs: 'எங்களை அழைக்கவும்',
  },

  hero: {
    eyebrow: 'கடற்கரையோர விருந்தினர் இல்லம் · அட்டாளைச்சேனை',
    titleBefore: 'அட்டாளைச்சேனையில் உங்கள் அமைதியான ',
    titleEm: 'கடற்கரைத் தங்குமிடம்',
    titleAfter: '',
    subtitle:
      'கடல் காட்சி அறைகள், சுத்தமான மணல் கடற்கரை, குடும்பத்தினருடனும் நண்பர்களுடனும் தங்குவதற்கு விசாலமான இடம்.',
    viewRooms: 'அறைகளைப் பார்க்க',
    priceFrom: 'அறைக் கட்டணம்: ஒரு இரவுக்கு {price} முதல்',
    ratingOnGoogle: 'Google-இல்',
    reviews: '{count} மதிப்புரைகள்',
    outOf5: ' / 5',
  },

  highlights: {
    title: 'சிறப்பம்சங்கள்',
    seaView: 'ஒவ்வொரு அறையிலிருந்தும் கடல் காட்சி',
    balcony: 'தனிப்பட்ட பல்கனி',
    bathroom: 'இணைந்த குளியலறை',
    beach: 'முன்னாலேயே கடற்கரை',
    parking: '6+ வாகனங்கள் நிறுத்த இடவசதி',
    bbq: 'BBQ வசதிகள்',
  },

  rooms: {
    eyebrow: 'அறைகளும் கட்டணங்களும்',
    title: 'உங்களுக்கு ஏற்ற அறையைத் தேர்ந்தெடுங்கள்',
    description: 'அழகிய கடல் காட்சியுடனும் உங்களுக்கென்றே தனிப் பல்கனியுடனும் வசதியாகத் தங்கி மகிழுங்கள்.',
    ac: 'AC அறை',
    nonac: 'Non-AC அறை',
    available: '{count} அறைகள் உள்ளன',
    maxGuests: 'ஒரு அறைக்கு அதிகபட்சம் {count} விருந்தினர்கள்',
    included: 'உள்ளடங்கியவை',
    seaView: 'கடல் காட்சி',
    balcony: 'தனிப்பட்ட பல்கனி',
    bathroom: 'இணைந்த குளியலறை',
    bookRoom: 'WhatsApp மூலம் முன்பதிவு செய்ய',
    note: 'நீங்கள் வர விரும்பும் திகதிகளை WhatsApp மூலம் அனுப்புங்கள்; முன்பதிவுக்கு முன் அறைகள் கிடைப்பதை உறுதிப்படுத்துவோம்.',
  },

  facilities: {
    eyebrow: 'வசதிகள்',
    title: 'நிம்மதியாகத் தங்குவதற்குத் தேவையான அனைத்தும்',
    kitchen: {
      title: 'சமையலறை',
      items: [
        'முழுமையான வசதிகளுடன் கூடிய சமையலறை',
        'குளிர்சாதனப் பெட்டியும் அத்தியாவசியப் பொருட்களும்',
        'எரிவாயு (Gas) மேலதிகக் கட்டணத்தில் பெற்றுக்கொள்ளலாம்',
      ],
    },
    parking: {
      title: 'வாகனத் தரிப்பிடம்',
      items: ['விசாலமான தனியார் வாகனத் தரிப்பிடம்', '6-க்கும் மேற்பட்ட வாகனங்களை நிறுத்த இடவசதி'],
    },
    outdoor: {
      title: 'வெளிப்புற வசதிகள்',
      items: ['முன்னாலேயே சுத்தமான மணல் கடற்கரை', 'சிறுவர்களுக்கான மணல் விளையாட்டுப் பகுதி', 'BBQ வசதிகள்'],
    },
    functions: {
      title: 'நிகழ்வுகளும் ஒன்றுகூடல்களும்',
      items: [
        'சிறு நிகழ்வுகளுக்கும் ஒன்றுகூடல்களுக்கும் தனிப் பகுதிகள்',
        'சிறு நிகழ்ச்சிகளுக்கான மேடை',
        'பெரிய குழுக்களுக்கான தனிச் சமையல் பகுதி',
      ],
      cta: 'WhatsApp மூலம் விசாரிக்க',
    },
  },

  perfectFor: {
    eyebrow: 'ஒன்றாகக் கொண்டாட',
    title: 'எல்லா நிகழ்வுகளுக்கும் ஏற்ற இடம்',
    family: { title: 'குடும்ப விடுமுறைகள்', text: 'கடல் காட்சி அறைகளும் சிறுவர்களுக்கான மணல் விளையாட்டுப் பகுதியும்.' },
    friends: { title: 'நண்பர்களுடன் சுற்றுலா', text: 'BBQ மாலைப் பொழுதுகளும் 6-க்கும் மேற்பட்ட வாகனங்களுக்குத் தரிப்பிடமும்.' },
    functions: { title: 'சிறு நிகழ்வுகள்', text: 'தனிப் பகுதிகள், மேடை, குழுக்களுக்கான சமையல் பகுதி.' },
    beach: { title: 'அமைதியான கடற்கரை ஓய்வு', text: 'விருந்தினர் இல்லத்துக்கு முன்னாலேயே சுத்தமான மணல் கடற்கரை.' },
  },

  checkInOut: {
    eyebrow: 'உங்கள் வருகையைத் திட்டமிடுங்கள்',
    title: 'வருகை & புறப்பாடு நேரங்கள்',
    checkIn: 'வருகை (Check-in)',
    checkOut: 'புறப்பாடு (Check-out)',
    checkInFrom: 'பிற்பகல் 2:00',
    checkInTo: 'நள்ளிரவு 12:00',
    checkOutFrom: 'காலை 10:00',
    checkOutTo: 'காலை 11:00',
    to: 'முதல்',
  },

  gallery: {
    eyebrow: 'புகைப்படங்கள்',
    title: 'உங்கள் கடற்கரைத் தங்குமிடத்தின் ஒரு பார்வை',
    description: 'விருந்தினர் இல்லம், அறைகள், கடற்கரையோரத் தோட்டம் — ஒரு சுற்றுப் பார்வை.',
    open: 'புகைப்படத்தைத் திறக்க',
    viewer: 'புகைப்படக் காட்சி',
    previous: 'முந்தைய புகைப்படம்',
    next: 'அடுத்த புகைப்படம்',
    close: 'புகைப்படக் காட்சியை மூடவும்',
    counter: '{total} இல் {current}',
  },

  location: {
    eyebrow: 'அமைவிடம்',
    title: 'உங்கள் கடற்கரை ஓய்விடத்தைக் கண்டறியுங்கள்',
    name: 'Beach Guest House, அட்டாளைச்சேனை',
    address: 'அட்டாளைச்சேனை, அம்பாறை மாவட்டம், கிழக்கு மாகாணம், இலங்கை',
    addressLabel: 'முகவரி',
    phoneLabel: 'தொலைபேசி',
    openMaps: 'Google Maps-இல் திறக்க',
    whatsapp: 'WhatsApp-இல் தொடர்புகொள்ள',
    mapTitle: 'அட்டாளைச்சேனையில் Beach Guest House அமைவிடத்தைக் காட்டும் வரைபடம்',
  },

  booking: {
    eyebrow: 'நேரடி முன்பதிவு',
    title: 'மறக்க முடியாத கடற்கரை விடுமுறைக்குத் தயாரா?',
    text: 'குடும்பத்தினருடனும் நண்பர்களுடனும் உங்கள் பயணத்தைத் திட்டமிட எங்களை நேரடியாகத் தொடர்புகொள்ளுங்கள்.',
    cta: 'WhatsApp மூலம் முன்பதிவு செய்யுங்கள்',
    orCall: 'அல்லது அழைக்கவும்',
  },

  floating: {
    label: 'WhatsApp-இல் எங்களுடன் பேசுங்கள்',
  },

  footer: {
    tagline: 'இலங்கை, அட்டாளைச்சேனையில் அமைதியான கடற்கரையோர விருந்தினர் இல்லம்.',
    explore: 'பக்கங்கள்',
    address: 'அட்டாளைச்சேனை, அம்பாறை மாவட்டம், இலங்கை',
    whatsapp: 'WhatsApp-இல் செய்தி அனுப்ப',
    maps: 'Google Maps-இல் பார்க்க',
    reviews: 'Google-இல் எங்கள் {count} மதிப்புரைகளைப் படியுங்கள்',
    rights: '© {year} Beach Guest House. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    credit: 'இணையதள வடிவமைப்பு:',
  },

  alt: {
    hero: 'தென்னை மரங்கள் சூழ்ந்த ஓடு பதித்த முற்றம்; மஞ்சள் வாயில் வழியாகக் கடற்கரையும் கடலும் தெரிகின்றன',
    'room-ac': 'இரட்டைக் கட்டில், பச்சை நிறச் சுவர், நிற்கும் விளக்குடன் கூடிய விருந்தினர் அறை',
    'room-nonac': 'இரட்டைக் கட்டில், சுவர் ஓவியங்கள், நீண்ட திரைச்சீலைகளுடன் கூடிய விருந்தினர் அறை',
    'beach-1': 'தென்னை மர நிழலில் மணல் தோட்டம்; வேலிக்கு அப்பால் கடல் தெரிகிறது',
    hall: 'செதுக்கிய மரச் சோபாக்களும் தோட்டத்தை நோக்கிய பெரிய சாளரமும் கொண்ட வரவேற்பறை',
    kitchen: 'மர அலமாரிகள், இரண்டு அடுப்புகள் கொண்ட எரிவாயு அடுப்பு, குளிர்சாதனப் பெட்டியுடன் கூடிய சமையலறை',
    parking: 'கடற்கரை வாயிலுக்குச் செல்லும், தென்னை மரங்கள் சூழ்ந்த விசாலமான முற்றம்',
    'gallery-1': 'அந்திப் பொழுதில் விருந்தினர் இல்லத்தின் முன்தோற்றம்; மேல் மாடியில் மின்விளக்குகள்',
    'gallery-2': 'ஓடு பதித்த சுவர்கள், ஷவர், கை கழுவும் தொட்டியுடன் கூடிய இணைந்த குளியலறை',
    'gallery-3': 'மரச் சாய்வு நாற்காலிகளும் அமரும் இடமும் கொண்ட மேல் மாடி ஓய்வறை',
    'gallery-4': 'உணவு மேசை, நாற்காலிகள், கை கழுவும் தொட்டியுடன் கூடிய மேல் மாடி',
    'gallery-5': 'முற்றத்தை நோக்கித் திறக்கும், மேசையுடன் கூடிய நுழைவு மண்டபம்',
    'gallery-6': 'தென்னை மரங்களின் கீழ் மணல் தோட்டத்தில் உள்ள கூரையுடன் கூடிய திறந்தவெளி மண்டபம்',
    placeholder: 'புகைப்படம் விரைவில்',
  },

  whatsapp: {
    general:
      'வணக்கம்! அட்டாளைச்சேனை Beach Guest House-இல் தங்க விரும்புகிறேன்.\n\n' +
      'வருகைத் திகதி:\nபுறப்படும் திகதி:\nவிருந்தினர் எண்ணிக்கை:\nவிரும்பும் அறை வகை:\n\n' +
      'அறைகள் கிடைக்குமா என்பதையும் முன்பதிவு விவரங்களையும் தெரியப்படுத்துங்கள். நன்றி!',
    ac:
      'வணக்கம்! அட்டாளைச்சேனை Beach Guest House-இல் ஒரு AC அறையை முன்பதிவு செய்ய விரும்புகிறேன்.\n\n' +
      'வருகைத் திகதி:\nபுறப்படும் திகதி:\nவிருந்தினர் எண்ணிக்கை:\n\n' +
      'அறை கிடைக்குமா என்பதைத் தெரியப்படுத்துங்கள். நன்றி!',
    nonac:
      'வணக்கம்! அட்டாளைச்சேனை Beach Guest House-இல் ஒரு Non-AC அறையை முன்பதிவு செய்ய விரும்புகிறேன்.\n\n' +
      'வருகைத் திகதி:\nபுறப்படும் திகதி:\nவிருந்தினர் எண்ணிக்கை:\n\n' +
      'அறை கிடைக்குமா என்பதைத் தெரியப்படுத்துங்கள். நன்றி!',
    functions:
      'வணக்கம்! அட்டாளைச்சேனை Beach Guest House-இல் ஒரு சிறு நிகழ்வை நடத்துவது பற்றி அறிய விரும்புகிறேன்.\n\n' +
      'நிகழ்வின் வகை:\nதிகதி:\nவிருந்தினர் எண்ணிக்கை:\n\n' +
      'விவரங்களைத் தெரியப்படுத்துங்கள். நன்றி!',
  },
};

export const translations = { en, ta } as const;

export type Language = keyof typeof translations;
export const languages: readonly Language[] = ['en', 'ta'];
export const defaultLanguage: Language = 'en';
