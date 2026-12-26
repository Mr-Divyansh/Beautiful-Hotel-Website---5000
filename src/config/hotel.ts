import heroImg from '../assets/images/hero_hotel_gulmarg_1798304437263.jpg';
import aboutCourtyardImg from '../assets/images/about_hotel_courtyard_1798304438121.jpg';
import roomSuiteImg from '../assets/images/room_suite_interior_1798304436572.jpg';
import roomDeluxeImg from '../assets/images/room_deluxe_twin_1798304438098.jpg';
import banquetHallImg from '../assets/images/banquet_event_hall_1798304438549.jpg';
import loungeCommonImg from '../assets/images/lounge_common_area_1798304439081.jpg';

/**
 * Editable configuration for Hotel Gulmarg, Aligarh.
 * Replace placeholder contact details and illustrative images once
 * confirmed directly with the hotel.
 */
export const HOTEL_CONFIG = {
  name: 'Hotel Gulmarg',
  city: 'Aligarh, Uttar Pradesh',
  landmark: 'Near AMU Gate, Aligarh, Uttar Pradesh',
  coordinates: {
    lat: 27.9175784,
    lng: 78.0726966,
    label: '27.9176° N, 78.0727° E',
  },
  mapsUrl:
    'https://www.google.co.in/maps/place/Hotel+Gulmarg/@27.9175784,78.0701217,670m/data=!3m2!1e3!4b1!4m9!3m8!1s0x3974a4fdbdc42859:0xeec5420d3942f519!5m2!4m1!1i2!8m2!3d27.9175784!4d78.0726966',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=27.9175784,78.0726966',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=27.9175784,78.0726966&z=16&output=embed',

  /**
   * Editable contact details — update these once verified with Hotel Gulmarg.
   * Setting whatsappDigits (e.g. '9198XXXXXXXX', digits only) immediately activates
   * direct WhatsApp enquiry links across the hero, room cards, contact form, and footer.
   */
  contact: {
    phoneDisplay: '+91 [Phone to be confirmed]',
    phoneTel: '', // e.g. '+9198XXXXXXXX'
    whatsappDigits: '', // e.g. '9198XXXXXXXX' (country code + number, digits only)
    emailDisplay: 'enquiries@[domain-to-be-confirmed]',
    emailAddress: '', // e.g. 'stay@hotelgulmarg.example'
  },
};

export const isWhatsAppConfigured = () =>
  HOTEL_CONFIG.contact.whatsappDigits.replace(/\D/g, '').length >= 10;

export const isPhoneConfigured = () =>
  HOTEL_CONFIG.contact.phoneTel.replace(/\D/g, '').length >= 10;

export const isEmailConfigured = () =>
  HOTEL_CONFIG.contact.emailAddress.includes('@');

export function buildWhatsAppLink(message: string): string | null {
  const digits = HOTEL_CONFIG.contact.whatsappDigits.replace(/\D/g, '');
  if (digits.length < 10) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const HOTEL_IMAGES = {
  hero: {
    src: heroImg,
    alt: 'Warm contemporary boutique hotel lobby and lounge bathed in golden hour light',
    caption: 'Lobby & Lounge — Illustrative hospitality photograph',
  },
  about: {
    src: aboutCourtyardImg,
    alt: 'Boutique hotel exterior entrance framed by manicured courtyard greenery at dusk',
    caption: 'Entrance & Courtyard — Illustrative hospitality photograph',
  },
  roomOne: {
    src: roomSuiteImg,
    alt: 'Sunlit guest room with crisp white cotton linens, warm wood bedside tables, and soft sage throw',
    caption: 'Guest Room Interior — Illustrative hospitality photograph',
  },
  roomTwo: {
    src: roomDeluxeImg,
    alt: 'Contemporary hotel bedroom with reading chair beside a tall sunlit window and writing desk',
    caption: 'Reading Corner & Bed — Illustrative hospitality photograph',
  },
  banquet: {
    src: banquetHallImg,
    alt: 'Elegant banquet and event hall arranged with ivory table linens and warm chandeliers',
    caption: 'Event & Gathering Space — Illustrative hospitality photograph',
  },
  lounge: {
    src: loungeCommonImg,
    alt: 'Calm hotel reception counter and seating lounge with natural timber louvers and indoor greenery',
    caption: 'Reception & Seating Area — Illustrative hospitality photograph',
  },
};

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Accommodation', href: '#accommodation' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export interface AccommodationItem {
  id: string;
  label: string;
  title: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
  enquirySubject: string;
  note: string;
}

export const ACCOMMODATION_ITEMS: AccommodationItem[] = [
  {
    id: 'stay-option-1',
    label: 'Category to be confirmed',
    title: 'Guest Room Accommodation',
    description:
      'A calm, welcoming space designed for rest and comfort during your visit to Aligarh. Contact our team to confirm current room categories and details.',
    image: HOTEL_IMAGES.roomOne,
    enquirySubject: 'I would like to enquire about guest room availability and categories at Hotel Gulmarg.',
    note: 'Room category, tariff, and specifications editable once confirmed.',
  },
  {
    id: 'stay-option-2',
    label: 'Category to be confirmed',
    title: 'Additional Room Options',
    description:
      'Whether visiting for family stays, academic visits near AMU Gate, or short trips, reach out directly for tailored guidance on suitable stays.',
    image: HOTEL_IMAGES.roomTwo,
    enquirySubject: 'I would like to enquire about suitable room options and availability for my upcoming stay in Aligarh.',
    note: 'Room category, tariff, and specifications editable once confirmed.',
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  statusNote: string;
  description: string;
  icon: 'bed' | 'concierge' | 'mapPin' | 'utensils';
}

export const FACILITY_ITEMS: FacilityItem[] = [
  {
    id: 'accommodation',
    title: 'Comfortable Accommodation',
    statusNote: 'Core Offering',
    description:
      'Quiet, welcoming spaces arranged for guests seeking a pleasant and restful stay in Aligarh.',
    icon: 'bed',
  },
  {
    id: 'assistance',
    title: 'Guest Assistance',
    statusNote: 'Editable · Confirm hours',
    description:
      'Reach out to our team with questions about your visit, directions, arrival timing, or stay enquiries.',
    icon: 'concierge',
  },
  {
    id: 'location',
    title: 'Convenient Location',
    statusNote: 'Near AMU Gate',
    description:
      'Situated near AMU Gate in Aligarh, Uttar Pradesh, offering straightforward access for visitors.',
    icon: 'mapPin',
  },
  {
    id: 'dining',
    title: 'Dining Facilities',
    statusNote: 'Subject to confirmation',
    description:
      'Please contact Hotel Gulmarg directly to confirm current dining options, meal arrangements, and timings.',
    icon: 'utensils',
  },
];

export type GalleryCategory = 'All' | 'Exterior' | 'Rooms' | 'Common Areas' | 'Events';

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  description: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Exterior',
  'Rooms',
  'Common Areas',
  'Events',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-lobby',
    src: HOTEL_IMAGES.hero.src,
    alt: HOTEL_IMAGES.hero.alt,
    title: 'Lobby & Lounge Atmosphere',
    category: 'Common Areas',
    description: 'Illustrative hospitality photograph — replaceable with original Hotel Gulmarg imagery.',
  },
  {
    id: 'gal-exterior',
    src: HOTEL_IMAGES.about.src,
    alt: HOTEL_IMAGES.about.alt,
    title: 'Arrival & Courtyard Entrance',
    category: 'Exterior',
    description: 'Illustrative hospitality photograph — replaceable with original Hotel Gulmarg imagery.',
  },
  {
    id: 'gal-room-1',
    src: HOTEL_IMAGES.roomOne.src,
    alt: HOTEL_IMAGES.roomOne.alt,
    title: 'Calm Guest Bedroom',
    category: 'Rooms',
    description: 'Illustrative hospitality photograph — replaceable with original Hotel Gulmarg imagery.',
  },
  {
    id: 'gal-room-2',
    src: HOTEL_IMAGES.roomTwo.src,
    alt: HOTEL_IMAGES.roomTwo.alt,
    title: 'Sunlit Seating & Rest Space',
    category: 'Rooms',
    description: 'Illustrative hospitality photograph — replaceable with original Hotel Gulmarg imagery.',
  },
  {
    id: 'gal-lounge',
    src: HOTEL_IMAGES.lounge.src,
    alt: HOTEL_IMAGES.lounge.alt,
    title: 'Reception & Guest Lounge',
    category: 'Common Areas',
    description: 'Illustrative hospitality photograph — replaceable with original Hotel Gulmarg imagery.',
  },
  {
    id: 'gal-banquet',
    src: HOTEL_IMAGES.banquet.src,
    alt: HOTEL_IMAGES.banquet.alt,
    title: 'Gatherings & Event Venue',
    category: 'Events',
    description: 'Illustrative hospitality photograph — replaceable with original Hotel Gulmarg imagery.',
  },
];
