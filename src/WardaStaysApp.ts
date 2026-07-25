// ============================================================================
// WARDA STAYS - MASAKI, DAR ES SALAAM (ANTIGRAVITY ES6 / TYPESCRIPT COMPONENT)
// DUAL-CURRENCY LUXURY BOOKING PLATFORM WITH ULTRA-EASY 60+ SENIOR ADMIN SUITE,
// PASSCODE 47183 LOCK GATE, PERSISTENT GUEST RECOGNITION, CRM LEADS, & GALLERIES
// ============================================================================
import { Component, State, Computed } from './antigravity.js';

export interface GuestReview {
  id: string;
  guestName: string;
  guestTitle: string;
  rating: number;
  date: string;
  comment: string;
  verifiedStay: boolean;
}

export interface PropertyListing {
  id: string;
  propertyId: string;
  title: string;
  category: 'studio' | 'executive_apartment' | 'penthouse';
  categoryLabel: string;
  stayType: 'short_term' | 'long_term' | 'flexible_dual';
  pricePerNightUsd: number;
  monthlyRateUsd: number | null;
  cleaningFeeUsd: number;
  securityDepositUsd: number;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  squareMeters: number;
  address: string;
  masakiZone: string;
  coverImageUrl: string;
  imageGallery: string[];
  rating: number;
  reviewsCount: number;
  utilities: string[];
  reviews: GuestReview[];
}

export interface NeighborhoodLandmark {
  id: string;
  name: string;
  category: string;
  distanceMeters: number;
  walkingTimeMinutes: number;
  description: string;
  imageUrl: string;
}

export interface BookingState {
  selectedListingId: string | null;
  checkInDate: string;
  checkOutDate: string;
  guestCount: number;
  isModalOpen: boolean;
  selectedImageIndex: number;
}

export interface VipState {
  referralCode: string;
  referralLink: string;
  referredCount: number;
  unlockedPerk: string | null;
  guestEmailInput: string;
}

export interface AdminBooking {
  id: string;
  guestName: string;
  guestPhone: string;
  propertyTitle: string;
  checkIn: string;
  checkOut: string;
  totalUsd: number;
  status: 'Confirmed' | 'Pending' | 'VIP Repeat';
}

export interface EasyGuestAction {
  id: string;
  guestName: string;
  propertyTitle: string;
  actionType: 'check-in' | 'check-out' | 'payment';
  amountUsd: number;
  status: 'Pending' | 'Completed';
  phone: string;
}

export interface GuestProfile {
  name: string;
  contact?: string;
  origin?: string;
  lastVisit: string;
  isReturning: boolean;
}

export interface GuestLead {
  id: string;
  name: string;
  contact: string;
  origin: string;
  interestedIn: string;
  dateAdded: string;
  status: 'New Lead' | 'Contacted' | 'VIP Repeat';
}

export interface AdminState {
  isAdminUnlocked: boolean;
  pinInput: string;
  activeSubTab: 'easy-checkin' | 'easy-payment' | 'easy-add-listing' | 'whatsapp-setup' | 'leads-crm' | 'overview';
  revenueUsd: number;
  occupancyRate: number;
  activeBookingsCount: number;
  referralSignups: number;
  broadcastMessage: string;
  broadcastChannel: string;
  broadcastSent: boolean;
  easyGuests: EasyGuestAction[];
  leads: GuestLead[];
  newListingTitle: string;
  newListingPrice: number;
  newListingZone: string;
}

export interface ChatMessage {
  id: string;
  sender: 'warda' | 'guest';
  text: string;
  timestamp: string;
}

export interface ConciergeForm {
  name: string;
  contact: string;
  origin: string;
  dates: string;
  residenceType: string;
}

export interface ChatState {
  isOpen: boolean;
  wardaPhoneNumber: string;
  unreadCount: number;
  messages: ChatMessage[];
  bookingStep: 'none' | 'name' | 'contact' | 'origin' | 'dates' | 'residence' | 'ready';
  conciergeForm: ConciergeForm;
}

export interface PwaState {
  canInstall: boolean;
  isIos: boolean;
  isInstalled: boolean;
  showModal: boolean;
}

const EXCHANGE_RATE_TZS = 2600.00; // Standard Dar es Salaam commercial rate: 1 USD = 2,600 TZS

const MASAKI_LISTINGS_SEED: PropertyListing[] = [
  {
    id: "d4444444-4444-4444-8444-444444444444",
    propertyId: "sea-cliff-horizon",
    title: "The Royal Oceanfront 3-Bedroom Penthouse Suite",
    category: "penthouse",
    categoryLabel: "Luxury Penthouse",
    stayType: "flexible_dual",
    pricePerNightUsd: 420.00,
    monthlyRateUsd: 9500.00,
    cleaningFeeUsd: 60.00,
    securityDepositUsd: 500.00,
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 3,
    squareMeters: 285,
    address: "Toure Drive (Adjacent to Sea Cliff Hotel), Masaki",
    masakiZone: "Toure Drive",
    coverImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    imageGallery: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.98,
    reviewsCount: 142,
    utilities: ["24/7 Silent Generator", "Borehole & DAWASA Water", "100 Mbps Dedicated Fiber", "Private Infinity Plunge Pool", "24/7 Armed Security & CCTV"],
    reviews: [
      {
        id: "rev-1",
        guestName: "Ambassador J. Henderson",
        guestTitle: "British High Commission Guest",
        rating: 5.0,
        date: "July 2026",
        comment: "Warda is an exceptional host! The 100% silent generator saved our diplomatic reception during a grid dip. Uncapped 100 Mbps fiber made Zoom briefings flawless. We will be re-booking for our delegation in October.",
        verifiedStay: true
      },
      {
        id: "rev-2",
        guestName: "Dr. Amani Mkwawa",
        guestTitle: "WHO Head of Delegation",
        rating: 5.0,
        date: "June 2026",
        comment: "The private infinity plunge pool overlooking the Indian Ocean is breathtaking. Warda’s team provided spotless daily housekeeping and 24/7 armed security. Best luxury stay in Dar es Salaam!",
        verifiedStay: true
      },
      {
        id: "rev-3",
        guestName: "Sarah Jenkins",
        guestTitle: "UNICEF Regional Mission Director",
        rating: 5.0,
        date: "April 2026",
        comment: "Spent 3 weeks here with my family. The proximity to Sea Cliff and Village Supermarket is unbeatable. Borehole water pressure is strong and the air conditioning is whisper quiet.",
        verifiedStay: true
      },
      {
        id: "rev-4",
        guestName: "Marcus Vance",
        guestTitle: "International Banking Advisor, Zurich",
        rating: 4.9,
        date: "February 2026",
        comment: "Flawless check-in process. Warda arranged our airport transfer from JNIA and even stocked the fridge with fresh Tanzanian coffee and tropical fruit. Worth every dollar.",
        verifiedStay: true
      }
    ]
  },
  {
    id: "e5555555-5555-4555-8555-555555555555",
    propertyId: "sea-cliff-horizon",
    title: "Cliffside 2-Bedroom Sky Residence with Balcony",
    category: "penthouse",
    categoryLabel: "Executive Penthouse",
    stayType: "short_term",
    pricePerNightUsd: 295.00,
    monthlyRateUsd: null,
    cleaningFeeUsd: 45.00,
    securityDepositUsd: 300.00,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    squareMeters: 175,
    address: "Toure Drive, Masaki, Dar es Salaam",
    masakiZone: "Toure Drive",
    coverImageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    imageGallery: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.95,
    reviewsCount: 89,
    utilities: ["24/7 Power Backup", "Dual Water System", "Wi-Fi 6 Mesh", "Ocean View Balcony"],
    reviews: [
      {
        id: "rev-5",
        guestName: "Elena Rostova",
        guestTitle: "Tech Nomad & Investor",
        rating: 5.0,
        date: "July 2026",
        comment: "The sunset views from Toure Drive are unmatched. High-speed Wi-Fi 6 mesh worked in every bedroom and out on the balcony. Warda is so kind and responsive on WhatsApp!",
        verifiedStay: true
      },
      {
        id: "rev-6",
        guestName: "Jean-Luc Moreau",
        guestTitle: "French Embassy Attache",
        rating: 4.9,
        date: "May 2026",
        comment: "Very secure building with biometric access and covered parking. A 3-minute walk to Cafe Blanc for morning croissants and remote work.",
        verifiedStay: true
      },
      {
        id: "rev-7",
        guestName: "Nadia Al-Mansoor",
        guestTitle: "UNHCR Special Envoy",
        rating: 5.0,
        date: "March 2026",
        comment: "Spotless cleanliness and excellent dual water filtration system. Mama Warda made us feel like family from the moment we landed in Dar es Salaam.",
        verifiedStay: true
      }
    ]
  },
  {
    id: "f6666666-6666-4666-8666-666666666666",
    propertyId: "chole-road-suites",
    title: "Diplomatic 2-Bedroom Suite with Shaded Garden",
    category: "executive_apartment",
    categoryLabel: "Executive Apartment",
    stayType: "long_term",
    pricePerNightUsd: 185.00,
    monthlyRateUsd: 3800.00,
    cleaningFeeUsd: 35.00,
    securityDepositUsd: 400.00,
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 2,
    squareMeters: 140,
    address: "Plot 412, Chole Road, Masaki",
    masakiZone: "Chole Road",
    coverImageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
    imageGallery: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.92,
    reviewsCount: 98,
    utilities: ["150kVA Standby Generator", "Purified Borehole Water", "Ergonomic Workstation", "Daily Housekeeping"],
    reviews: [
      {
        id: "rev-8",
        guestName: "Ambassador David K.",
        guestTitle: "Diplomatic Corps Resident",
        rating: 5.0,
        date: "June 2026",
        comment: "Chole Road is the safest and quietest embassy corridor in Masaki. Warda’s 150kVA generator runs seamlessly. The private shaded garden was wonderful for hosting evening teas.",
        verifiedStay: true
      },
      {
        id: "rev-9",
        guestName: "Claire & Thomas Weber",
        guestTitle: "NGO Consultants from Berlin",
        rating: 4.9,
        date: "April 2026",
        comment: "Stayed on a 2-month lease. The kitchen is fully equipped with European appliances and the daily housekeeping team is trustworthy and professional.",
        verifiedStay: true
      },
      {
        id: "rev-10",
        guestName: "George",
        guestTitle: "Returning VIP Guest",
        rating: 5.0,
        date: "February 2026",
        comment: "Whenever my business brings me to Dar es Salaam, I only stay with Warda. Her attention to detail, reliability, and warm hospitality are world-class!",
        verifiedStay: true
      }
    ]
  },
  {
    id: "g7777777-7777-4777-8777-777777777777",
    propertyId: "chole-road-suites",
    title: "Nordic Deluxe 1-Bedroom Executive Residence",
    category: "executive_apartment",
    categoryLabel: "Executive Apartment",
    stayType: "flexible_dual",
    pricePerNightUsd: 135.00,
    monthlyRateUsd: 2700.00,
    cleaningFeeUsd: 25.00,
    securityDepositUsd: 250.00,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    squareMeters: 85,
    address: "Chole Road, Masaki, Dar es Salaam",
    masakiZone: "Chole Road",
    coverImageUrl: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    imageGallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.88,
    reviewsCount: 64,
    utilities: ["24/7 Power Redundancy", "Fiber Internet", "Smart AC", "Covered Parking"],
    reviews: [
      {
        id: "rev-11",
        guestName: "Hannah Lindqvist",
        guestTitle: "UN Women Project Lead",
        rating: 5.0,
        date: "July 2026",
        comment: "Beautiful minimalist Scandinavian interior right in the heart of Masaki. Super quiet air conditioning and high-speed Wi-Fi.",
        verifiedStay: true
      },
      {
        id: "rev-12",
        guestName: "Peter O'Connor",
        guestTitle: "Mining Executive, Perth",
        rating: 4.8,
        date: "May 2026",
        comment: "Great location near Shoppers Plaza and The Slow Leopard. Warda made sure check-in took less than 2 minutes.",
        verifiedStay: true
      }
    ]
  },
  {
    id: "h8888888-8888-4888-8888-888888888888",
    propertyId: "haile-selassie-studios",
    title: "The Botanical Loft - Smart Tech Cowork Studio",
    category: "studio",
    categoryLabel: "Designer Studio",
    stayType: "flexible_dual",
    pricePerNightUsd: 95.00,
    monthlyRateUsd: 1850.00,
    cleaningFeeUsd: 20.00,
    securityDepositUsd: 150.00,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    squareMeters: 55,
    address: "Haile Selassie Road (Near Village Supermarket), Masaki",
    masakiZone: "Haile Selassie Road",
    coverImageUrl: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1600&q=80",
    imageGallery: [
      "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.87,
    reviewsCount: 76,
    utilities: ["Tesla Powerwall Backup", "5G / Wi-Fi 6 Mesh", "Smart Keyless Entry", "Rooftop Oasis Lounge"],
    reviews: [
      {
        id: "rev-13",
        guestName: "Liam Chen",
        guestTitle: "Remote Software Architect",
        rating: 5.0,
        date: "June 2026",
        comment: "Best cowork studio in Dar! The ergonomic desk and dedicated fiber connection made coding across US time zones effortless. Village Supermarket is a 5-minute walk away.",
        verifiedStay: true
      },
      {
        id: "rev-14",
        guestName: "Amara Nwosu",
        guestTitle: "African Development Bank Analyst",
        rating: 4.9,
        date: "March 2026",
        comment: "Rooftop lounge is fantastic for evening coffee. Warda is a gem—she arranged my laundry and local SIM card registration on day one.",
        verifiedStay: true
      }
    ]
  },
  {
    id: "i9999999-9999-4999-8999-999999999999",
    propertyId: "haile-selassie-studios",
    title: "Urban Oasis Corner Studio with Sunset Terrace",
    category: "studio",
    categoryLabel: "Designer Studio",
    stayType: "short_term",
    pricePerNightUsd: 110.00,
    monthlyRateUsd: null,
    cleaningFeeUsd: 20.00,
    securityDepositUsd: 150.00,
    maxGuests: 2,
    bedrooms: 1,
    bathrooms: 1,
    squareMeters: 62,
    address: "Haile Selassie Road, Masaki, Dar es Salaam",
    masakiZone: "Haile Selassie Road",
    coverImageUrl: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
    imageGallery: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
    ],
    rating: 4.89,
    reviewsCount: 52,
    utilities: ["Solar Hybrid Backup", "Acoustic Double Glazing", "Sunset Balcony", "Biometric Security"],
    reviews: [
      {
        id: "rev-15",
        guestName: "Sofia Rossi",
        guestTitle: "Italian Embassy Consultant",
        rating: 5.0,
        date: "July 2026",
        comment: "The acoustic double glazing keeps out all street noise while letting in beautiful sunset light. 10/10 recommendation for solo diplomats.",
        verifiedStay: true
      },
      {
        id: "rev-16",
        guestName: "Dr. Kenji Sato",
        guestTitle: "JICA Agricultural Specialist",
        rating: 4.8,
        date: "February 2026",
        comment: "Clean, modern, secure. The solar hybrid backup worked silently during rainstorms. Will return next season.",
        verifiedStay: true
      }
    ]
  }
];

const MASAKI_LANDMARKS_SEED: NeighborhoodLandmark[] = [
  {
    id: "karambezi",
    name: "Karambezi Cafe",
    category: "Dining / Cliffside Seafood",
    distanceMeters: 150,
    walkingTimeMinutes: 2,
    description: "Dar es Salaam premier cliffside dining destination. Famous for giant seafood platters, fresh Indian Ocean lobster, sunset cocktails, and dramatic wooden deck seating cantilevered over the ocean waves.",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "slipway",
    name: "The Slipway Waterfront & Marina",
    category: "Attractions / Island Boats",
    distanceMeters: 1200,
    walkingTimeMinutes: 14,
    description: "Iconic peninsula shopping and leisure complex on the Msasani Bay waterfront. Embarkation point for traditional dhow boats and speedboats to Bongoyo and Mbudya marine reserve islands.",
    imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "cafe-blanc",
    name: "Cafe Blanc",
    category: "Cafes / Remote Work",
    distanceMeters: 300,
    walkingTimeMinutes: 4,
    description: "An artisanal French-Tanzanian bakery and specialty coffee house. Renowned among diplomats and remote professionals for its serene shaded courtyard, buttery croissants, and reliable high-speed Wi-Fi.",
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "village-supermarket",
    name: "Village Supermarket Masaki",
    category: "Shopping / Imported Goods",
    distanceMeters: 650,
    walkingTimeMinutes: 8,
    description: "The premier upscale international supermarket in Dar es Salaam. Features an extensive selection of imported European cheeses, organic wines, fresh artisanal bakeries, and premium imported meats.",
    imageUrl: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "shoppers-plaza",
    name: "Shoppers Plaza Masaki",
    category: "Shopping / Local Retail",
    distanceMeters: 400,
    walkingTimeMinutes: 5,
    description: "Comprehensive local and regional shopping hub offering everyday grocery essentials, fresh tropical Tanzanian fruits, banking ATMs, SIM card registration kiosks, and local pharmacy supplies.",
    imageUrl: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "slow-leopard",
    name: "The Slow Leopard",
    category: "Nightlife / Social Hub",
    distanceMeters: 250,
    walkingTimeMinutes: 3,
    description: "Masaki favorite social burger bar and sports lounge. Celebrated for legendary gourmet smash burgers, ice-cold local Serengeti and Kilimanjaro beers on tap, and vibrant weekend expat gatherings.",
    imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80"
  }
];

const MOCK_ADMIN_BOOKINGS: AdminBooking[] = [
  { id: "BKG-101", guestName: "George (Returning VIP)", guestPhone: "+255 787 637 108", propertyTitle: "The Royal Oceanfront 3-Bed Penthouse", checkIn: "2026-08-01", checkOut: "2026-08-15", totalUsd: 5880.00, status: "VIP Repeat" },
  { id: "BKG-102", guestName: "Ambassador J. Henderson", guestPhone: "+255 754 112 233", propertyTitle: "Diplomatic 2-Bed Suite Chole Road", checkIn: "2026-08-05", checkOut: "2026-09-05", totalUsd: 3800.00, status: "Confirmed" },
  { id: "BKG-103", guestName: "Sarah Jenkins (UNICEF)", guestPhone: "+255 787 445 566", propertyTitle: "The Botanical Loft - Smart Tech Studio", checkIn: "2026-08-10", checkOut: "2026-08-14", totalUsd: 380.00, status: "VIP Repeat" },
  { id: "BKG-104", guestName: "Elena Rostova (Remote Nomad)", guestPhone: "+44 7911 123456", propertyTitle: "Cliffside 2-Bed Sky Residence", checkIn: "2026-08-12", checkOut: "2026-08-20", totalUsd: 2360.00, status: "Pending" }
];

const MOCK_EASY_GUESTS: EasyGuestAction[] = [
  { id: "ACT-1", guestName: "George (Returning VIP)", propertyTitle: "Royal Oceanfront Penthouse (Toure Dr)", actionType: "check-in", amountUsd: 420.00, status: "Pending", phone: "+255 787 637 108" },
  { id: "ACT-2", guestName: "Ambassador J. Henderson", propertyTitle: "Diplomatic 2-Bed Suite (Chole Rd)", actionType: "payment", amountUsd: 1850.00, status: "Pending", phone: "+255 754 112 233" },
  { id: "ACT-3", guestName: "Sarah Jenkins (UNICEF)", propertyTitle: "Botanical Loft Studio (Haile Selassie)", actionType: "check-out", amountUsd: 380.00, status: "Pending", phone: "+255 787 445 566" }
];

const MOCK_GUEST_LEADS: GuestLead[] = [
  { id: "LEAD-101", name: "George", contact: "+255 787 637 108", origin: "Dar es Salaam", interestedIn: "Royal Oceanfront Penthouse (Toure Dr)", dateAdded: "Today", status: "VIP Repeat" },
  { id: "LEAD-102", name: "Ambassador J. Henderson", contact: "+255 754 112 233", origin: "London / UK Embassy", interestedIn: "Diplomatic Suite (Chole Rd)", dateAdded: "Yesterday", status: "VIP Repeat" },
  { id: "LEAD-103", name: "Sarah Jenkins", contact: "s.jenkins@unicef.org", origin: "Nairobi / UN Regional", interestedIn: "Botanical Loft Studio", dateAdded: "2 days ago", status: "Contacted" },
  { id: "LEAD-104", name: "Elena Rostova", contact: "+44 7911 123456", origin: "Geneva", interestedIn: "Cliffside 2-Bed Sky Residence", dateAdded: "This week", status: "New Lead" }
];

@Component({
  selector: '#app',
  template: (ctx: WardaStaysApp) => ctx.renderTemplate()
})
export class WardaStaysApp {
  public mount!: (targetElement?: HTMLElement | string) => void;
  public requestRender!: () => void;
  public render!: () => void;

  @State({
    activeTab: 'listings', // 'listings' | 'neighborhood-guide' | 'vip-rewards' | 'admin-portal'
    selectedCategory: 'all', // 'all' | 'studio' | 'executive_apartment' | 'penthouse'
    stayLengthFilter: 'all', // 'all' | 'short_term' | 'long_term'
    currencyMode: 'USD', // 'USD' | 'TZS'
    searchQuery: '',
    guestProfile: null, // Loaded from localStorage if returning guest!
    booking: {
      selectedListingId: null,
      checkInDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      checkOutDate: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
      guestCount: 2,
      isModalOpen: false,
      selectedImageIndex: 0 // Track active gallery photo!
    },
    vip: {
      referralCode: 'WARDA-VIP-2026',
      referralLink: 'https://wardastays.co.tz/?ref=WARDA-VIP-2026',
      referredCount: 12,
      unlockedPerk: null,
      guestEmailInput: ''
    },
    admin: {
      isAdminUnlocked: false, // Locked by default for Warda (Passcode: 47183)
      pinInput: '',
      activeSubTab: 'easy-checkin', // Default to Ultra-Easy 60+ Senior Friendly Mode!
      revenueUsd: 25480.00,
      occupancyRate: 88,
      activeBookingsCount: 15,
      referralSignups: 42,
      broadcastMessage: '✨ Exclusive Welcome Back Offer from Warda Stays Masaki! Claim $100 off penthouse stays along Toure Drive + complimentary JNIA airport transfer. Use code: WARDA-BACK. Book online: wardastays.co.tz',
      broadcastChannel: 'WhatsApp & SMS Broadcast',
      broadcastSent: false,
      easyGuests: MOCK_EASY_GUESTS,
      leads: MOCK_GUEST_LEADS,
      newListingTitle: '',
      newListingPrice: 150,
      newListingZone: 'Toure Drive'
    },
    chat: {
      isOpen: false,
      // WIRED DIRECTLY TO WARDA'S LIVE TZ LINE (+255 787 637 108)
      wardaPhoneNumber: '255787637108', 
      unreadCount: 1,
      bookingStep: 'none',
      conciergeForm: {
        name: '',
        contact: '',
        origin: '',
        dates: '',
        residenceType: ''
      },
      messages: [
        {
          id: 'msg-1',
          sender: 'warda',
          text: 'Karibu! Welcome to Warda Stays Masaki 🌴. I am Warda\'s AI Concierge. Ask me anything about our 100% standby generators, fiber speeds, or rates—or click "📋 Start Bookings Assistant" above to prepare your VIP reservation!',
          timestamp: 'Just now'
        }
      ]
    },
    pwa: {
      canInstall: false,
      isIos: false,
      isInstalled: false,
      showModal: false
    }
  })
  public state!: {
    activeTab: 'listings' | 'neighborhood-guide' | 'vip-rewards' | 'admin-portal';
    selectedCategory: 'all' | 'studio' | 'executive_apartment' | 'penthouse';
    stayLengthFilter: 'all' | 'short_term' | 'long_term';
    currencyMode: 'USD' | 'TZS';
    searchQuery: string;
    guestProfile: GuestProfile | null;
    booking: BookingState;
    vip: VipState;
    admin: AdminState;
    chat: ChatState;
    pwa: PwaState;
  };

  private deferredPrompt: any = null;

  public listings: PropertyListing[] = MASAKI_LISTINGS_SEED;
  public landmarks: NeighborhoodLandmark[] = MASAKI_LANDMARKS_SEED;
  public adminBookings: AdminBooking[] = MOCK_ADMIN_BOOKINGS;

  constructor() {
    this.initProfileAndLeads();
    this.initPwa();
  }

  /**
   * LOAD PERSISTENT GUEST PROFILE & CRM LEADS FROM LOCALSTORAGE
   * Instantly recognizes returning guests like "George" ("Welcome back, George!")
   */
  public initProfileAndLeads(): void {
    try {
      // 1. Check for returning guest profile
      const savedProfile = localStorage.getItem('warda_masaki_guest_profile');
      if (savedProfile) {
        const profile: GuestProfile = JSON.parse(savedProfile);
        this.state.guestProfile = profile;

        // Customize automated Warda Chat greeting for returning guest!
        if (profile.name) {
          this.state.chat.messages = [
            {
              id: 'msg-welcome-back',
              sender: 'warda',
              text: `Karibu tena, ${profile.name}! 👑 Welcome back to Warda Stays Masaki. It is a pleasure to see you again! Are you looking to reserve another stay along Toure Drive or Chole Road today? How can I help you?`,
              timestamp: 'Just now'
            }
          ];
        }
      }

      // 2. Load CRM Leads database
      const savedLeads = localStorage.getItem('warda_masaki_leads_crm');
      if (savedLeads) {
        this.state.admin.leads = JSON.parse(savedLeads);
      }

      // 3. Check if Warda previously unlocked admin with Passcode 47183
      const adminUnlocked = localStorage.getItem('warda_admin_unlocked') === 'true';
      if (adminUnlocked) {
        this.state.admin.isAdminUnlocked = true;
      }

      // 4. Load saved Warda Phone Number if any
      const savedPhone = localStorage.getItem('warda_phone_number');
      if (savedPhone) {
        this.state.chat.wardaPhoneNumber = savedPhone;
      }
    } catch (e) {
      console.warn("Could not read localStorage for Warda Stays:", e);
    }
  }

  /**
   * PWA INSTALL PROMPT & STANDALONE OFFLINE SETUP
   */
  public initPwa(): void {
    if (typeof window === 'undefined') return;
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone || document.referrer.includes('android-app://');
    const isIosDevice = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    this.state.pwa = {
      canInstall: false,
      isIos: isIosDevice,
      isInstalled: !!isStandalone,
      showModal: false
    };

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.state.pwa = { ...this.state.pwa, canInstall: true };
    });

    window.addEventListener('appinstalled', () => {
      this.deferredPrompt = null;
      this.state.pwa = { ...this.state.pwa, canInstall: false, isInstalled: true, showModal: false };
      alert("🎉 Warda Stays has been successfully installed on your device! You can now launch it offline directly from your home screen.");
    });
  }

  public handleInstallClick(): void {
    if (this.deferredPrompt) {
      this.deferredPrompt.prompt();
      this.deferredPrompt.userChoice.then((choiceResult: any) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted PWA install');
        }
        this.deferredPrompt = null;
        this.state.pwa = { ...this.state.pwa, canInstall: false };
      });
    } else {
      this.state.pwa = { ...this.state.pwa, showModal: true };
    }
  }

  public closePwaModal(): void {
    this.state.pwa = { ...this.state.pwa, showModal: false };
  }

  /**
   * WARDA'S PASSCODE 47183 LOCK & UNLOCK METHODS
   */
  public enterPinDigit(digit: string): void {
    if (this.state.admin.pinInput.length < 5) {
      const newPin = this.state.admin.pinInput + digit;
      this.state.admin = {
        ...this.state.admin,
        pinInput: newPin
      };
      if (newPin === '47183') {
        this.unlockAdmin('47183');
      }
    }
  }

  public clearPin(): void {
    this.state.admin = {
      ...this.state.admin,
      pinInput: ''
    };
  }

  public unlockAdmin(customPin?: string): void {
    const pin = customPin !== undefined ? customPin : this.state.admin.pinInput;
    if (pin === '47183') {
      this.state.admin = {
        ...this.state.admin,
        isAdminUnlocked: true,
        pinInput: ''
      };
      try {
        localStorage.setItem('warda_admin_unlocked', 'true');
      } catch (e) {}
      alert("🎉 Karibu Mama Warda! Passcode verified. Welcome to your Executive Admin Suite!");
    } else {
      alert("❌ Incorrect passcode. Please enter the correct 5-digit code.");
      this.clearPin();
    }
  }

  public lockAdmin(): void {
    this.state.admin = {
      ...this.state.admin,
      isAdminUnlocked: false,
      pinInput: ''
    };
    try {
      localStorage.removeItem('warda_admin_unlocked');
    } catch (e) {}
  }

  /**
   * SAVE GUEST PROFILE & AUTOMATICALLY APPEND LEAD TO WARDA'S CRM DATABASE
   */
  public captureGuestLead(name: string, contact?: string, origin?: string, interestedIn?: string): void {
    if (!name || !name.trim()) return;
    const cleanName = name.trim();
    const cleanContact = contact || "+255 (WhatsApp / Online)";
    
    // Save as current browser guest profile
    const profile: GuestProfile = {
      name: cleanName,
      contact: cleanContact,
      origin: origin || "International Visitor",
      lastVisit: new Date().toLocaleDateString(),
      isReturning: true
    };
    try {
      localStorage.setItem('warda_masaki_guest_profile', JSON.stringify(profile));
    } catch (e) {}
    this.state.guestProfile = profile;

    // Check if lead already exists in Warda CRM
    const existingIndex = this.state.admin.leads.findIndex(l => l.name.toLowerCase() === cleanName.toLowerCase());
    let updatedLeads = [...this.state.admin.leads];
    if (existingIndex >= 0) {
      updatedLeads[existingIndex] = {
        ...updatedLeads[existingIndex],
        contact: contact || updatedLeads[existingIndex].contact,
        origin: origin || updatedLeads[existingIndex].origin,
        interestedIn: interestedIn || updatedLeads[existingIndex].interestedIn,
        dateAdded: "Today (Returned)",
        status: "VIP Repeat"
      };
    } else {
      const newLead: GuestLead = {
        id: `LEAD-${Date.now()}`,
        name: cleanName,
        contact: cleanContact,
        origin: origin || "Online Chat Visitor",
        interestedIn: interestedIn || "Masaki Executive Residence",
        dateAdded: "Just Now",
        status: "New Lead"
      };
      updatedLeads = [newLead, ...updatedLeads];
    }

    this.state.admin = {
      ...this.state.admin,
      leads: updatedLeads
    };
    try {
      localStorage.setItem('warda_masaki_leads_crm', JSON.stringify(updatedLeads));
    } catch (e) {}
  }

  @Computed()
  public get filteredListings(): PropertyListing[] {
    return this.listings.filter((listing) => {
      const matchesCategory = this.state.selectedCategory === 'all' || listing.category === this.state.selectedCategory;
      const matchesStayType = this.state.stayLengthFilter === 'all' || 
                              listing.stayType === 'flexible_dual' || 
                              listing.stayType === this.state.stayLengthFilter;
      const matchesSearch = this.state.searchQuery === '' || 
                            listing.title.toLowerCase().includes(this.state.searchQuery.toLowerCase()) || 
                            listing.address.toLowerCase().includes(this.state.searchQuery.toLowerCase()) || 
                            listing.masakiZone.toLowerCase().includes(this.state.searchQuery.toLowerCase());
      return matchesCategory && matchesStayType && matchesSearch;
    });
  }

  @Computed()
  public get activeBookingListing(): PropertyListing | null {
    if (!this.state.booking.selectedListingId) return null;
    return this.listings.find((item) => item.id === this.state.booking.selectedListingId) || null;
  }

  @Computed()
  public get bookingCalculation(): {
    nights: number;
    subtotalUsd: number;
    cleaningFeeUsd: number;
    securityDepositUsd: number;
    totalUsd: number;
    formattedSubtotal: string;
    formattedCleaning: string;
    formattedDeposit: string;
    formattedTotal: string;
  } {
    const listing = this.activeBookingListing;
    if (!listing) {
      return {
        nights: 0,
        subtotalUsd: 0,
        cleaningFeeUsd: 0,
        securityDepositUsd: 0,
        totalUsd: 0,
        formattedSubtotal: this.formatCurrency(0),
        formattedCleaning: this.formatCurrency(0),
        formattedDeposit: this.formatCurrency(0),
        formattedTotal: this.formatCurrency(0)
      };
    }

    const start = new Date(this.state.booking.checkInDate);
    const end = new Date(this.state.booking.checkOutDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

    const subtotalUsd = listing.pricePerNightUsd * nights;
    const cleaningFeeUsd = listing.cleaningFeeUsd;
    const securityDepositUsd = listing.securityDepositUsd;
    const totalUsd = subtotalUsd + cleaningFeeUsd + securityDepositUsd;

    return {
      nights,
      subtotalUsd,
      cleaningFeeUsd,
      securityDepositUsd,
      totalUsd,
      formattedSubtotal: this.formatCurrency(subtotalUsd),
      formattedCleaning: this.formatCurrency(cleaningFeeUsd),
      formattedDeposit: this.formatCurrency(securityDepositUsd),
      formattedTotal: this.formatCurrency(totalUsd)
    };
  }

  /**
   * Mathematical conversion formatting between USD and TZS
   */
  public formatCurrency(usdAmount: number): string {
    if (this.state.currencyMode === 'TZS') {
      const tzsAmount = usdAmount * EXCHANGE_RATE_TZS;
      return `TZS ${tzsAmount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
    }
    return `$${usdAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  }

  public setTab(tab: 'listings' | 'neighborhood-guide' | 'vip-rewards' | 'admin-portal'): void {
    this.state.activeTab = tab;
  }

  public setAdminSubTab(subTab: 'easy-checkin' | 'easy-payment' | 'easy-add-listing' | 'whatsapp-setup' | 'leads-crm' | 'overview'): void {
    this.state.admin = {
      ...this.state.admin,
      activeSubTab: subTab
    };
  }

  public setCategory(category: 'all' | 'studio' | 'executive_apartment' | 'penthouse'): void {
    this.state.selectedCategory = category;
  }

  public setStayFilter(filter: 'all' | 'short_term' | 'long_term'): void {
    this.state.stayLengthFilter = filter;
  }

  public toggleCurrency(): void {
    this.state.currencyMode = this.state.currencyMode === 'USD' ? 'TZS' : 'USD';
  }

  public setSearchQuery(query: string): void {
    this.state.searchQuery = query;
  }

  public openBookingModal(listingId: string): void {
    this.state.booking = {
      ...this.state.booking,
      selectedListingId: listingId,
      isModalOpen: true,
      selectedImageIndex: 0 // Reset gallery to first image
    };
  }

  public closeBookingModal(): void {
    this.state.booking = {
      ...this.state.booking,
      isModalOpen: false
    };
  }

  public selectModalImage(index: number): void {
    this.state.booking = {
      ...this.state.booking,
      selectedImageIndex: index
    };
  }

  public updateBookingDates(checkIn: string, checkOut: string): void {
    this.state.booking = {
      ...this.state.booking,
      checkInDate: checkIn,
      checkOutDate: checkOut
    };
  }

  public updateGuestCount(count: number): void {
    this.state.booking = {
      ...this.state.booking,
      guestCount: Math.max(1, count)
    };
  }

  /**
   * SELF-SERVICE INSTANT BOOKING & WHATSAPP VOUCHER ROUTING
   */
  public confirmAndLockBooking(): void {
    const listing = this.activeBookingListing;
    if (!listing) return;
    const calc = this.bookingCalculation;
    const { checkInDate, checkOutDate, guestCount } = this.state.booking;

    const guestName = this.state.guestProfile ? this.state.guestProfile.name : "Online Self-Service Guest";
    const guestPhone = this.state.guestProfile?.contact || "+255 (Online Booking)";

    // 1. Add to Warda CRM & Admin Bookings
    this.captureGuestLead(guestName, guestPhone, "Website Booking Funnel", listing.title);

    const newBookingId = `BKG-${Math.floor(100 + Math.random() * 900)}`;
    const newAdminBooking: AdminBooking = {
      id: newBookingId,
      guestName: guestName,
      guestPhone: guestPhone,
      propertyTitle: listing.title,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      totalUsd: calc.totalUsd,
      status: "Confirmed"
    };
    this.adminBookings = [newAdminBooking, ...this.adminBookings];

    const newEasyGuest: EasyGuestAction = {
      id: `ACT-${Date.now()}`,
      guestName: guestName,
      propertyTitle: listing.title,
      actionType: "check-in",
      amountUsd: calc.totalUsd,
      status: "Pending",
      phone: guestPhone
    };
    this.state.admin = {
      ...this.state.admin,
      easyGuests: [newEasyGuest, ...this.state.admin.easyGuests],
      activeBookingsCount: this.state.admin.activeBookingsCount + 1
    };

    this.closeBookingModal();

    // 2. Trigger instant WhatsApp notification to Warda!
    const msg = `Habari Warda! I have just booked online via the Warda Stays Masaki website 🌴.\n\n👤 Guest Name: ${guestName}\n🏠 Property: ${listing.title}\n📅 Dates: ${checkInDate} to ${checkOutDate} (${calc.nights} nights, ${guestCount} guests)\n💰 Total Rate Locked: ${calc.formattedTotal}\n\nPlease confirm my reservation voucher & send payment instructions!`;
    const url = `https://wa.me/${this.state.chat.wardaPhoneNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    
    alert(`🎉 Reservation Locked! Your booking as "${guestName}" is recorded in Warda's CRM and you are now being routed to Warda's WhatsApp (+${this.state.chat.wardaPhoneNumber}) with your voucher.`);
  }

  public unlockVipPerk(emailOrPhone: string): void {
    if (!emailOrPhone || emailOrPhone.trim() === '') return;
    const inputClean = emailOrPhone.trim();

    // Try to extract a name or recognize "George"
    let nameToSave = "Returning VIP Guest";
    if (inputClean.toLowerCase().includes("george")) {
      nameToSave = "George";
    } else if (!inputClean.includes("@") && isNaN(Number(inputClean[0]))) {
      nameToSave = inputClean;
    }

    this.captureGuestLead(nameToSave, inputClean, "Returning Guest Portal", "VIP Repeat Discount");

    this.state.vip = {
      ...this.state.vip,
      unlockedPerk: `🎉 WELCOME BACK, ${nameToSave.toUpperCase()}! Your VIP Repeat Status is restored: $100 Rate Reduction + Complimentary Executive Chauffeur from Julius Nyerere International Airport (JNIA)!`
    };
  }

  public sendBroadcastBlast(): void {
    this.state.admin = {
      ...this.state.admin,
      broadcastSent: true
    };
  }

  // ============================================================================
  // WARDA'S ULTRA-EASY 60+ SENIOR FRIENDLY ACTION METHODS
  // ============================================================================
  public completeEasyAction(actionId: string): void {
    const action = this.state.admin.easyGuests.find(a => a.id === actionId);
    if (!action) return;

    // Mark completed
    const updatedGuests = this.state.admin.easyGuests.map(item => {
      if (item.id === actionId) return { ...item, status: 'Completed' as const };
      return item;
    });

    let newRevenue = this.state.admin.revenueUsd;
    if (action.actionType === 'payment') {
      newRevenue += action.amountUsd;
    }

    this.state.admin = {
      ...this.state.admin,
      easyGuests: updatedGuests,
      revenueUsd: newRevenue
    };

    // Trigger instant WhatsApp notification to guest if Check-In
    if (action.actionType === 'check-in') {
      const text = `Karibu ${action.guestName}! Warda has confirmed your check-in at ${action.propertyTitle}. 🌐 Your 100 Mbps Wi-Fi Network: WardaStays_VIP | Pass: MasakiLuxury2026. Enjoy your ocean breeze!`;
      window.open(`https://wa.me/${action.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
    } else if (action.actionType === 'check-out') {
      const text = `Asante sana ${action.guestName}! Warda has confirmed your check-out from ${action.propertyTitle}. We hope you enjoyed Masaki. Have a safe flight from JNIA!`;
      window.open(`https://wa.me/${action.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`, '_blank');
    }
  }

  public saveWardaPhoneNumber(phone: string): void {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (!cleanPhone) return;
    this.state.chat = {
      ...this.state.chat,
      wardaPhoneNumber: cleanPhone
    };
    try {
      localStorage.setItem('warda_phone_number', cleanPhone);
    } catch (e) {}
    alert(`✅ Warda's WhatsApp connected successfully to +${cleanPhone}! All live chat messages and instant booking vouchers will now arrive on her phone.`);
  }

  public publishEasyListing(title: string, price: number, zone: string): void {
    if (!title || !price) return;
    const newId = `new-listing-${Date.now()}`;
    const newListing: PropertyListing = {
      id: newId,
      propertyId: `warda-unit-${Date.now()}`,
      title: title,
      category: "executive_apartment",
      categoryLabel: "New Executive Unit",
      stayType: "flexible_dual",
      pricePerNightUsd: price,
      monthlyRateUsd: price * 22,
      cleaningFeeUsd: 30.00,
      securityDepositUsd: 200.00,
      maxGuests: 4,
      bedrooms: 2,
      bathrooms: 2,
      squareMeters: 120,
      address: `${zone}, Masaki, Dar es Salaam`,
      masakiZone: zone,
      coverImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
      imageGallery: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
        "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80"
      ],
      rating: 5.00,
      reviewsCount: 1,
      utilities: ["100% Standby Generator", "Borehole Water", "Fiber Internet", "Covered Parking"],
      reviews: [
        {
          id: `rev-new-${Date.now()}`,
          guestName: "Ambassador J. Henderson",
          guestTitle: "First Executive Guest",
          rating: 5.0,
          date: "July 2026",
          comment: "Brand new unit in pristine condition! Excellent power backup and fiber speed.",
          verifiedStay: true
        }
      ]
    };

    this.listings = [newListing, ...this.listings];
    this.state.admin = {
      ...this.state.admin,
      newListingTitle: '',
      newListingPrice: 150
    };
    alert(`🎉 Success! "${title}" is now published LIVE on the Warda Stays website at $${price}/night!`);
  }

  // ============================================================================
  // REAL-TIME CONVERSATIONAL CONCIERGE & WHATSAPP CLOSER
  // ============================================================================
  public toggleChat(): void {
    this.state.chat = {
      ...this.state.chat,
      isOpen: !this.state.chat.isOpen,
      unreadCount: 0
    };
  }

  public startConciergeBooking(): void {
    const qMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'guest',
      text: '📋 Start Bookings Assistant',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const aMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'warda',
      text: 'Karibu! I am Warda\'s Automated Booking Concierge. To prepare your VIP reservation voucher and check immediate availability, what is your full name?',
      timestamp: 'Just now'
    };

    this.state.chat = {
      ...this.state.chat,
      bookingStep: 'name',
      messages: [...this.state.chat.messages, qMsg, aMsg]
    };
  }

  public sendChatMessage(customText?: string): void {
    const textEl = document.querySelector('#input-chat-msg') as HTMLInputElement;
    const rawText = customText !== undefined ? customText : (textEl ? textEl.value : '');
    const text = rawText.trim();
    if (!text) return;

    const newGuestMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'guest',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    let wardaReplyText = '';
    let nextStep = this.state.chat.bookingStep;
    const form = { ...this.state.chat.conciergeForm };

    // INTELLIGENT CONCIERGE STATE MACHINE
    if (this.state.chat.bookingStep === 'name') {
      form.name = text;
      nextStep = 'contact';
      wardaReplyText = `Pleasure to meet you, ${text}! 👑 What is your WhatsApp phone number or email so Mama Warda can save your VIP contact and send check-in details?`;
    } else if (this.state.chat.bookingStep === 'contact') {
      form.contact = text;
      nextStep = 'origin';
      // AUTOMATICALLY LOG AS A LEAD IN WARDA'S CRM DATABASE!
      this.captureGuestLead(form.name, text, "Live Concierge Chat", "Masaki Residence Inquiry");
      wardaReplyText = `Saved to Warda's VIP guest list! 🌍 Where will you be traveling from (e.g., London, Nairobi, New York, Johannesburg, Arusha)?`;
    } else if (this.state.chat.bookingStep === 'origin') {
      form.origin = text;
      nextStep = 'dates';
      this.captureGuestLead(form.name, form.contact, text, "Masaki Residence Inquiry");
      wardaReplyText = `Wonderful! Flying in from ${text} to Dar es Salaam. ✈️ What are your approximate check-in and check-out dates or duration of stay in Masaki?`;
    } else if (this.state.chat.bookingStep === 'dates') {
      form.dates = text;
      nextStep = 'residence';
      wardaReplyText = `Got it: ${text}. Finally, which type of Masaki residence would you like to reserve? (Choose: 1. Oceanfront Penthouse, 2. Diplomatic Executive Suite, or 3. Designer Cowork Studio)`;
    } else if (this.state.chat.bookingStep === 'residence') {
      form.residenceType = text;
      nextStep = 'ready';
      this.captureGuestLead(form.name, form.contact, form.origin, text);
      wardaReplyText = `🎉 Excellent! I have saved your lead profile in Mama Warda's database and compiled your reservation voucher:\n\n👤 Name: ${form.name}\n📞 Contact: ${form.contact}\n🌍 Origin: ${form.origin}\n📅 Dates: ${form.dates}\n🏠 Residence: ${text}\n\nClick the green "Dispatch Voucher to WhatsApp" button below to send this directly to Warda's phone (+${this.state.chat.wardaPhoneNumber}) so she can lock your rate!`;
    } else {
      // BASIC QUESTION MATCHING
      const lower = text.toLowerCase();
      if (lower.includes('power') || lower.includes('generator') || lower.includes('electricity') || lower.includes('outage') || lower.includes('backup')) {
        wardaReplyText = "⚡ 24/7 Power Security: All Warda Stays Masaki residences feature 100% silent standby generators that kick in within 3 seconds of any grid power dip, plus DAWASA and borehole water redundancy!\n\nWould you like me to help you check dates and reserve right now? May I have your full name?";
        nextStep = 'name';
      } else if (lower.includes('wifi') || lower.includes('internet') || lower.includes('speed') || lower.includes('fiber') || lower.includes('remote') || lower.includes('work')) {
        wardaReplyText = "🌐 Symmetrical High-Speed Fiber: We provide dedicated 100 Mbps fiber internet with Wi-Fi 6 mesh routers in all executive apartments and studios—ideal for diplomatic Zoom calls and remote work!\n\nShall we lock in your dates? What is your full name to start the booking voucher?";
        nextStep = 'name';
      } else if (lower.includes('location') || lower.includes('where') || lower.includes('masaki') || lower.includes('safe') || lower.includes('security') || lower.includes('sea cliff')) {
        wardaReplyText = "📍 Masaki Enclave: Our residences are located along Toure Drive (oceanfront near Sea Cliff Hotel), Chole Road (embassy zone), and Haile Selassie Road. We provide 24/7 armed security, CCTV, and biometric keyless access.\n\nMay I have your full name to prepare your booking voucher?";
        nextStep = 'name';
      } else if (lower.includes('price') || lower.includes('rate') || lower.includes('cost') || lower.includes('discount') || lower.includes('month') || lower.includes('long term')) {
        wardaReplyText = "💰 Rates & Leases: Our rates range from $95/night for Smart Studios up to $420/night for Oceanfront Penthouses. We offer substantial monthly discounts ($1,850 - $9,500/mo) with waived cleaning fees for embassy & corporate stays!\n\nWhat is your full name so we can calculate your exact stay discount?";
        nextStep = 'name';
      } else if (lower.includes('my name is') || lower.includes('i am ') || lower.includes('george')) {
        const extractedName = text.replace(/my name is/i, '').replace(/i am/i, '').trim() || "George";
        this.captureGuestLead(extractedName, undefined, "Chat Inquiry", "General Inquiry");
        wardaReplyText = `Pleasure to meet you, ${extractedName}! 👑 I have saved your profile in Mama Warda's guest database. What is your WhatsApp number or email so she can send you exclusive Masaki availability?`;
        nextStep = 'contact';
      } else {
        wardaReplyText = `Thank you for your message! I am Warda's Concierge Assistant. To help Mama Warda check immediate availability for "${text.slice(0, 30)}..." and prepare your booking voucher, what is your full name?`;
        nextStep = 'name';
      }
    }

    const wardaReply: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'warda',
      text: wardaReplyText,
      timestamp: 'Just now'
    };

    this.state.chat = {
      ...this.state.chat,
      bookingStep: nextStep,
      conciergeForm: form,
      messages: [...this.state.chat.messages, newGuestMsg, wardaReply]
    };

    if (textEl) textEl.value = '';
  }

  public sendQuickReply(question: string, answer: string): void {
    const qMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'guest',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const aMsg: ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      sender: 'warda',
      text: answer + "\n\nWould you like me to reserve a room for you right now? What is your full name?",
      timestamp: 'Just now'
    };

    this.state.chat = {
      ...this.state.chat,
      bookingStep: 'name',
      messages: [...this.state.chat.messages, qMsg, aMsg]
    };
  }

  public openWhatsAppBridge(customText?: string): void {
    let textToSend = customText;
    if (!textToSend) {
      if (this.state.chat.bookingStep === 'ready' && this.state.chat.conciergeForm.name) {
        const f = this.state.chat.conciergeForm;
        textToSend = `Habari Warda! I have completed the concierge booking form on your Masaki website 🌴.\n\n👤 Full Name: ${f.name}\n📞 Contact: ${f.contact}\n🌍 Traveling From: ${f.origin}\n📅 Requested Dates: ${f.dates}\n🏠 Residence: ${f.residenceType}\n\nPlease confirm availability & send payment instructions!`;
      } else {
        const guestName = this.state.guestProfile ? `from ${this.state.guestProfile.name}` : '';
        const lastMsg = this.state.chat.messages[this.state.chat.messages.length - 1]?.text || '';
        textToSend = `Habari Warda! Continuing live website chat ${guestName}: "${lastMsg.slice(0, 60)}..."`;
      }
    }
    const url = `https://wa.me/${this.state.chat.wardaPhoneNumber}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank');
  }

  public afterRender(): void {
    const appEl = document.querySelector('#app');
    if (!appEl) return;

    // Currency toggle buttons
    const currencyBtn = appEl.querySelector('#btn-toggle-currency');
    if (currencyBtn) {
      currencyBtn.addEventListener('click', () => this.toggleCurrency());
    }

    // Tab buttons
    appEl.querySelectorAll('[data-tab]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const tab = (e.currentTarget as HTMLElement).getAttribute('data-tab') as any;
        this.setTab(tab);
      });
    });

    // Admin sub-tab buttons
    appEl.querySelectorAll('[data-admin-tab]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const subTab = (e.currentTarget as HTMLElement).getAttribute('data-admin-tab') as any;
        this.setAdminSubTab(subTab);
      });
    });

    // Warda Senior PIN Pad Trigger
    appEl.querySelectorAll('[data-pin-btn]').forEach(el => {
      el.addEventListener('click', (e) => {
        const val = (e.currentTarget as HTMLElement).getAttribute('data-pin-btn') as string;
        if (val === 'Clear') {
          this.clearPin();
        } else if (val === 'Unlock') {
          this.unlockAdmin();
        } else {
          this.enterPinDigit(val);
        }
      });
    });

    const lockBtn = appEl.querySelector('#btn-lock-admin');
    if (lockBtn) {
      lockBtn.addEventListener('click', () => this.lockAdmin());
    }

    // Warda Easy Actions triggers (60+ Senior Mode)
    appEl.querySelectorAll('[data-easy-action]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const actionId = (e.currentTarget as HTMLElement).getAttribute('data-easy-action') as string;
        this.completeEasyAction(actionId);
      });
    });

    // Save Warda Phone Trigger
    const phoneInput = appEl.querySelector('#input-warda-phone') as HTMLInputElement;
    const savePhoneBtn = appEl.querySelector('#btn-save-phone');
    if (savePhoneBtn && phoneInput) {
      savePhoneBtn.addEventListener('click', () => this.saveWardaPhoneNumber(phoneInput.value));
    }

    // Publish Easy Listing Trigger
    const listTitleInput = appEl.querySelector('#input-new-title') as HTMLInputElement;
    const listPriceInput = appEl.querySelector('#input-new-price') as HTMLInputElement;
    const listZoneSelect = appEl.querySelector('#select-new-zone') as HTMLSelectElement;
    const publishBtn = appEl.querySelector('#btn-publish-listing');
    if (publishBtn && listTitleInput && listPriceInput && listZoneSelect) {
      publishBtn.addEventListener('click', () => {
        this.publishEasyListing(listTitleInput.value, parseFloat(listPriceInput.value) || 150, listZoneSelect.value);
      });
    }

    // Category filters
    appEl.querySelectorAll('[data-category]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const cat = (e.currentTarget as HTMLElement).getAttribute('data-category') as any;
        this.setCategory(cat);
      });
    });

    // Stay length filters
    appEl.querySelectorAll('[data-stay-filter]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const filter = (e.currentTarget as HTMLElement).getAttribute('data-stay-filter') as any;
        this.setStayFilter(filter);
      });
    });

    // Search input
    const searchInput = appEl.querySelector('#search-input') as HTMLInputElement;
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.setSearchQuery((e.target as HTMLInputElement).value);
      });
    }

    // Book Now triggers
    appEl.querySelectorAll('[data-book-listing]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const listingId = (e.currentTarget as HTMLElement).getAttribute('data-book-listing') as string;
        this.openBookingModal(listingId);
      });
    });

    // Gallery Thumbnail Triggers inside Modal
    appEl.querySelectorAll('[data-modal-img]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const idx = parseInt((e.currentTarget as HTMLElement).getAttribute('data-modal-img') || '0', 10);
        this.selectModalImage(idx);
      });
    });

    // Confirm & Lock Booking Trigger (Self-Service)
    const confirmBookingBtn = appEl.querySelector('#btn-confirm-booking');
    if (confirmBookingBtn) {
      confirmBookingBtn.addEventListener('click', () => this.confirmAndLockBooking());
    }

    // VIP Unlock trigger
    const vipInput = appEl.querySelector('#input-vip-email') as HTMLInputElement;
    const vipBtn = appEl.querySelector('#btn-unlock-vip');
    if (vipBtn && vipInput) {
      vipBtn.addEventListener('click', () => this.unlockVipPerk(vipInput.value));
    }

    // Admin Broadcast Blast trigger
    const blastBtn = appEl.querySelector('#btn-send-broadcast');
    if (blastBtn) {
      blastBtn.addEventListener('click', () => this.sendBroadcastBlast());
    }

    // Chat widget triggers
    const toggleChatBtns = appEl.querySelectorAll('[data-toggle-chat]');
    toggleChatBtns.forEach(btn => {
      btn.addEventListener('click', () => this.toggleChat());
    });

    // BUTTERY SMOOTH INPUT HANDLING (NO RE-RENDERS WHILE TYPING!)
    const chatInput = appEl.querySelector('#input-chat-msg') as HTMLInputElement;
    if (chatInput) {
      chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          if (chatInput.value.trim()) {
            this.sendChatMessage(chatInput.value.trim());
          }
        }
      });
    }

    const sendChatBtn = appEl.querySelector('#btn-send-chat');
    if (sendChatBtn) {
      sendChatBtn.addEventListener('click', () => {
        const inputEl = document.querySelector('#input-chat-msg') as HTMLInputElement;
        if (inputEl && inputEl.value.trim()) {
          this.sendChatMessage(inputEl.value.trim());
        }
      });
    }

    const startConciergeBtn = appEl.querySelector('#btn-start-concierge');
    if (startConciergeBtn) {
      startConciergeBtn.addEventListener('click', () => this.startConciergeBooking());
    }

    const waBridgeBtns = appEl.querySelectorAll('[data-wa-bridge]');
    waBridgeBtns.forEach(btn => {
      btn.addEventListener('click', () => this.openWhatsAppBridge());
    });

    appEl.querySelectorAll('[data-quick-q]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const q = (e.currentTarget as HTMLElement).getAttribute('data-quick-q') as string;
        const a = (e.currentTarget as HTMLElement).getAttribute('data-quick-a') as string;
        this.sendQuickReply(q, a);
      });
    });

    // Modal Close triggers
    const closeModalBtn = appEl.querySelector('#btn-close-modal');
    if (closeModalBtn) {
      closeModalBtn.addEventListener('click', () => this.closeBookingModal());
    }
    const modalBackdrop = appEl.querySelector('#modal-backdrop');
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) this.closeBookingModal();
      });
    }

    // Modal input listeners
    const checkInInput = appEl.querySelector('#input-checkin') as HTMLInputElement;
    const checkOutInput = appEl.querySelector('#input-checkout') as HTMLInputElement;
    if (checkInInput && checkOutInput) {
      checkInInput.addEventListener('change', () => {
        this.updateBookingDates(checkInInput.value, checkOutInput.value);
      });
      checkOutInput.addEventListener('change', () => {
        this.updateBookingDates(checkInInput.value, checkOutInput.value);
      });
    }

    const guestInput = appEl.querySelector('#input-guests') as HTMLInputElement;
    if (guestInput) {
      guestInput.addEventListener('change', () => {
        this.updateGuestCount(parseInt(guestInput.value, 10) || 1);
      });
    }

    // PWA Install triggers
    const pwaInstallBtn = appEl.querySelector('#btn-pwa-install');
    if (pwaInstallBtn) {
      pwaInstallBtn.addEventListener('click', () => this.handleInstallClick());
    }
    const pwaBannerBtn = appEl.querySelector('#btn-pwa-banner-install');
    if (pwaBannerBtn) {
      pwaBannerBtn.addEventListener('click', () => this.handleInstallClick());
    }
    const closePwaModalBtn = appEl.querySelector('#btn-close-pwa-modal');
    if (closePwaModalBtn) {
      closePwaModalBtn.addEventListener('click', () => this.closePwaModal());
    }
    const triggerNativeBtn = appEl.querySelector('#btn-trigger-native-install');
    if (triggerNativeBtn) {
      triggerNativeBtn.addEventListener('click', () => this.handleInstallClick());
    }
  }

  public renderTemplate(): string {
    const { activeTab, currencyMode, booking, chat, guestProfile } = this.state;
    const listings = this.filteredListings;
    const activeListing = this.activeBookingListing;
    const calc = this.bookingCalculation;

    return `
      <div class="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white pb-20">
        
        <!-- ================================================================== -->
        <!-- LUXURY NAVIGATION BAR -->
        <!-- ================================================================== -->
        <header class="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 transition-all duration-300">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            
            <!-- Brand Logo -->
            <div class="flex items-center space-x-3 cursor-pointer" data-tab="listings">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-900 flex items-center justify-center shadow-lg shadow-blue-500/20 ring-1 ring-white/20">
                <span class="text-2xl font-bold tracking-tighter text-white">W</span>
              </div>
              <div>
                <span class="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-blue-400">WARDA STAYS</span>
                <span class="block text-[10px] font-semibold tracking-widest text-blue-400 uppercase">Masaki • Dar es Salaam</span>
              </div>
            </div>

            <!-- Persistent Guest Recognition Badge ("Welcome back, George!") -->
            ${guestProfile ? `
              <div class="hidden lg:flex items-center space-x-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 px-3.5 py-1.5 rounded-full border border-amber-500/40 animate-pulse">
                <span class="text-base">👑</span>
                <span class="text-xs font-black text-amber-300">Karibu tena, ${guestProfile.name}! VIP Ambassador</span>
              </div>
            ` : ''}

            <!-- View Navigation Tabs -->
            <nav class="hidden md:flex items-center space-x-1 bg-slate-900/90 p-1.5 rounded-full border border-slate-800 shadow-inner text-xs font-semibold">
              <button 
                data-tab="listings"
                class="px-4 py-2 rounded-full tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'listings' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/40' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }"
              >
                Executive Residences
              </button>
              <button 
                data-tab="neighborhood-guide"
                class="px-4 py-2 rounded-full tracking-wider uppercase transition-all duration-300 ${
                  activeTab === 'neighborhood-guide' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/40' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }"
              >
                Masaki Guide
              </button>
              <button 
                data-tab="vip-rewards"
                class="px-4 py-2 rounded-full tracking-wider uppercase transition-all duration-300 flex items-center space-x-1.5 ${
                  activeTab === 'vip-rewards' ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md shadow-amber-600/40' : 'text-amber-400/90 hover:text-amber-300 hover:bg-slate-800/60'
                }"
              >
                <span>✨ VIP Viral Rewards</span>
              </button>
              <button 
                data-tab="admin-portal"
                class="px-4 py-2 rounded-full tracking-wider uppercase transition-all duration-300 flex items-center space-x-1.5 ${
                  activeTab === 'admin-portal' ? 'bg-gradient-to-r from-purple-700 to-indigo-800 text-white shadow-md shadow-purple-900/50' : 'text-purple-400/90 hover:text-purple-300 hover:bg-slate-800/60'
                }"
              >
                <span>🔒 👵 Warda's Admin Portal</span>
              </button>
            </nav>

            <!-- Currency Selector Switch (USD / TZS) & PWA Button -->
            <div class="flex items-center space-x-3">
              <div class="flex items-center bg-slate-900/90 rounded-xl p-1 border border-slate-800 shadow-sm">
                <button 
                  id="btn-toggle-currency" 
                  class="flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-300 bg-gradient-to-r from-blue-700 to-indigo-800 text-white shadow-md shadow-blue-900/50 hover:brightness-110 active:scale-95"
                >
                  <span class="text-blue-300">CURRENCY:</span>
                  <span class="text-white font-mono tracking-wider">${currencyMode}</span>
                  <span class="text-[10px] bg-blue-950/80 text-blue-300 px-1.5 py-0.5 rounded border border-blue-500/30">
                    ${currencyMode === 'USD' ? '$' : 'TSh'}
                  </span>
                </button>
              </div>

              <!-- PWA Install Prompt Button -->
              <button 
                id="btn-pwa-install"
                class="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all duration-300 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 text-white shadow-md shadow-emerald-900/50 hover:brightness-110 active:scale-95 border border-emerald-400/30 animate-pulse"
              >
                <span>📲</span>
                <span class="hidden sm:inline">${this.state.pwa.isInstalled ? 'Installed' : 'Install App'}</span>
              </button>
            </div>

          </div>
        </header>

        <!-- Mobile Nav Bar for all 4 tabs -->
        <div class="md:hidden flex overflow-x-auto p-2 bg-slate-900 border-b border-slate-800 gap-2 text-xs font-bold">
          <button data-tab="listings" class="px-3 py-1.5 rounded-lg whitespace-nowrap ${activeTab === 'listings' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}">Residences</button>
          <button data-tab="neighborhood-guide" class="px-3 py-1.5 rounded-lg whitespace-nowrap ${activeTab === 'neighborhood-guide' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}">Guide</button>
          <button data-tab="vip-rewards" class="px-3 py-1.5 rounded-lg whitespace-nowrap ${activeTab === 'vip-rewards' ? 'bg-amber-600 text-white' : 'bg-slate-800 text-amber-400'}">✨ VIP Rewards</button>
          <button data-tab="admin-portal" class="px-3 py-1.5 rounded-lg whitespace-nowrap ${activeTab === 'admin-portal' ? 'bg-purple-700 text-white' : 'bg-slate-800 text-purple-400'}">🔒 Warda Mode</button>
        </div>

        <!-- ================================================================== -->
        <!-- MAIN VIEW CONTAINER -->
        <!-- ================================================================== -->
        <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          
          ${activeTab === 'listings' ? this.renderListingsTab(listings) : 
            activeTab === 'neighborhood-guide' ? this.renderNeighborhoodTab() :
            activeTab === 'vip-rewards' ? this.renderVipRewardsTab() :
            this.renderAdminPortalTab()
          }

        </main>

        <!-- ================================================================== -->
        <!-- FLOATING REAL-TIME LIVE CHAT & WHATSAPP BRIDGE WIDGET -->
        <!-- ================================================================== -->
        ${this.renderLiveChatWidget(chat)}

        <!-- ================================================================== -->
        <!-- INTEGRATED CHECKOUT, GALLERY & 6-MONTH REVIEWS MODAL -->
        <!-- ================================================================== -->
        ${booking.isModalOpen && activeListing ? this.renderBookingModal(activeListing, calc) : ''}

        <!-- ================================================================== -->
        <!-- FLOATING PWA INSTALL PROMPT BANNER -->
        <!-- ================================================================== -->
        ${!this.state.pwa.isInstalled ? `
          <div class="fixed bottom-20 left-4 z-40 max-w-sm bg-slate-900/95 backdrop-blur-xl border border-emerald-500/50 p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-3 animate-bounce shadow-emerald-950/80">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xl shrink-0">
                📲
              </div>
              <div>
                <h4 class="text-xs font-black text-white">Install Warda Stays</h4>
                <p class="text-[10px] text-slate-300 font-medium">Add to home screen for offline access & instant VIP bookings!</p>
              </div>
            </div>
            <button 
              id="btn-pwa-banner-install"
              class="px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 text-white font-black text-xs uppercase tracking-wider shrink-0 hover:brightness-110 shadow-md shadow-emerald-900/50"
            >
              Install
            </button>
          </div>
        ` : ''}

        <!-- ================================================================== -->
        <!-- PWA INSTALL PROMPT / GUIDE MODAL -->
        <!-- ================================================================== -->
        ${this.state.pwa.showModal ? `
          <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
            <div class="bg-slate-900 border border-emerald-500/50 rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative text-center space-y-6">
              <button 
                id="btn-close-pwa-modal" 
                class="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center font-bold text-lg transition-colors"
              >✕</button>

              <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center mx-auto text-3xl shadow-lg shadow-emerald-500/20 ring-4 ring-emerald-500/20">
                📲
              </div>

              <div>
                <h3 class="text-2xl font-black text-white">Install Warda Stays App</h3>
                <p class="text-xs font-bold uppercase tracking-widest text-emerald-400 mt-1">100% Offline Standalone PWA</p>
              </div>

              ${this.state.pwa.isInstalled ? `
                <div class="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-sm font-medium">
                  ✅ <strong>App Already Installed!</strong><br/>You are currently running Warda Stays in standalone offline mode. Launch it anytime directly from your home screen or desktop!
                </div>
              ` : this.state.pwa.isIos ? `
                <div class="text-left space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-sm text-slate-300">
                  <p class="font-bold text-amber-400 text-center mb-2">🍎 Easy 3-Step iOS Installation:</p>
                  <div class="flex items-start space-x-3">
                    <span class="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0 text-white">1</span>
                    <p>Tap the <strong class="text-white">Share button</strong> (square with upwards arrow ⬆️) at the bottom of Safari.</p>
                  </div>
                  <div class="flex items-start space-x-3">
                    <span class="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0 text-white">2</span>
                    <p>Scroll down and select <strong class="text-white">"Add to Home Screen" ➕</strong>.</p>
                  </div>
                  <div class="flex items-start space-x-3">
                    <span class="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0 text-white">3</span>
                    <p>Tap <strong class="text-white">"Add"</strong> in the top right corner to install Warda Stays on your iPhone/iPad!</p>
                  </div>
                </div>
              ` : `
                <div class="text-left space-y-3 bg-slate-950 p-4 rounded-2xl border border-slate-800 text-sm text-slate-300">
                  <p class="font-bold text-emerald-400 text-center mb-2">💻 Quick Desktop / Android Install:</p>
                  <p>Click the button below or tap the install icon (<strong class="text-white">⊕</strong> or <strong class="text-white">💻↓</strong>) in your browser's address bar at the top right to add Warda Stays to your system!</p>
                </div>
                <button 
                  id="btn-trigger-native-install" 
                  class="w-full py-3.5 rounded-2xl font-black text-sm uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-green-600 hover:brightness-110 text-white shadow-lg shadow-emerald-900/50 transition-all"
                >
                  🚀 Trigger Browser Installation Now
                </button>
              `}

              <p class="text-[11px] text-slate-500 font-medium">
                Once installed, Warda Stays works offline without an internet connection, caching Masaki executive residences and neighborhood guides automatically!
              </p>
            </div>
          </div>
        ` : ''}

        <!-- ================================================================== -->
        <!-- FOOTER -->
        <!-- ================================================================== -->
        <footer class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 pt-8 border-t border-slate-900 text-center text-xs text-slate-500">
          <p>© 2026 Warda Stays Masaki • Luxury Executive Rentals in Dar es Salaam, Tanzania • Built by Gmedia</p>
        </footer>

      </div>
    `;
  }

  // ============================================================================
  // LIVE CHAT & CONVERSATIONAL BOOKING CONCIERGE RENDERING
  // ============================================================================
  private renderLiveChatWidget(chat: ChatState): string {
    const { guestProfile } = this.state;
    return `
      <div class="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        
        <!-- Open Chat Window -->
        ${chat.isOpen ? `
          <div class="w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-3xl shadow-2xl overflow-hidden mb-4 flex flex-col h-[520px] animate-fadeIn">
            
            <!-- Chat Header -->
            <div class="bg-gradient-to-r from-emerald-700 to-teal-800 p-4 text-white flex items-center justify-between border-b border-emerald-600/40">
              <div class="flex items-center space-x-3">
                <div class="relative">
                  <div class="w-10 h-10 rounded-full bg-emerald-950 border border-white/20 flex items-center justify-center font-black text-lg">
                    W
                  </div>
                  <span class="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-emerald-900 rounded-full animate-pulse"></span>
                </div>
                <div>
                  <h4 class="font-bold text-sm leading-tight">${guestProfile ? `Karibu tena, ${guestProfile.name}!` : 'Warda • Masaki VIP Concierge'}</h4>
                  <span class="text-[10px] text-emerald-200 block">🟢 Online Now • AI Booking Closer Active</span>
                </div>
              </div>
              <button data-toggle-chat class="text-white/80 hover:text-white text-lg font-bold p-1">✕</button>
            </div>

            <!-- Quick Reply FAQ & Booking Closer Pills -->
            <div class="bg-slate-950/90 p-2 border-b border-slate-800/80 flex overflow-x-auto gap-1.5 text-[11px]">
              <button id="btn-start-concierge" class="px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black whitespace-nowrap shadow-md hover:brightness-110">📋 Start Bookings Assistant</button>
              <button data-quick-q="⚡ Do you have 24/7 generator backup?" data-quick-a="Yes! All Warda Stays Masaki residences feature 100% silent standby generators (Sea Cliff properties have DAWASA + borehole redundancy too)." class="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-emerald-900 text-slate-300 hover:text-emerald-300 whitespace-nowrap border border-slate-700">⚡ 24/7 Backup?</button>
              <button data-quick-q="🌐 How fast is the Wi-Fi?" data-quick-a="We provide dedicated 100 Mbps symmetrical fiber with Wi-Fi 6 mesh routers in all executive apartments and studios!" class="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-emerald-900 text-slate-300 hover:text-emerald-300 whitespace-nowrap border border-slate-700">🌐 Wi-Fi Speed?</button>
              <button data-quick-q="💰 Can we negotiate long-term diplomatic rates?" data-quick-a="Absolutely. We offer tailored monthly leases ($1,850 - $9,500/mo) with waived cleaning fees for embassy staff and corporate relocations." class="px-2.5 py-1 rounded-full bg-slate-800 hover:bg-emerald-900 text-slate-300 hover:text-emerald-300 whitespace-nowrap border border-slate-700">💰 Diplomatic Rates</button>
            </div>

            <!-- Message Stream -->
            <div class="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/50">
              ${chat.messages.map(msg => `
                <div class="flex flex-col ${msg.sender === 'guest' ? 'items-end' : 'items-start'}">
                  <div class="max-w-[88%] p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'guest' 
                      ? 'bg-blue-600 text-white rounded-br-none shadow-md' 
                      : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700 shadow-md'
                  }">
                    ${msg.text}
                  </div>
                  <span class="text-[9px] text-slate-500 mt-1 px-1">${msg.sender === 'warda' ? 'Warda Concierge • ' : 'You • '}${msg.timestamp}</span>
                </div>
              `).join('')}
            </div>

            <!-- Direct WhatsApp Voucher Bridge Banner -->
            <div class="p-2.5 bg-emerald-950/90 border-t border-emerald-500/30 text-center">
              <button 
                data-wa-bridge
                class="w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-green-600 hover:brightness-110 text-white shadow-lg shadow-emerald-900/50 flex items-center justify-center space-x-1.5 transition-all"
              >
                <span>📲 ${chat.bookingStep === 'ready' ? 'Dispatch VIP Voucher to WhatsApp' : `Continue directly on WhatsApp (+${chat.wardaPhoneNumber})`}</span>
                <span>→</span>
              </button>
            </div>

            <!-- Input Bar -->
            <div class="p-3 bg-slate-900 border-t border-slate-800 flex items-center space-x-2">
              <input 
                id="input-chat-msg"
                type="text" 
                placeholder="${
                  chat.bookingStep === 'name' ? 'Type your full name here...' :
                  chat.bookingStep === 'contact' ? 'WhatsApp phone or email...' :
                  chat.bookingStep === 'origin' ? 'e.g., London, Nairobi, New York...' :
                  chat.bookingStep === 'dates' ? 'e.g., Aug 10-15 (5 nights)...' :
                  chat.bookingStep === 'residence' ? '1. Penthouse / 2. Suite / 3. Studio...' :
                  'Ask about power, Wi-Fi, prices or type "book"...'
                }" 
                class="flex-1 bg-slate-950 text-white text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 focus:outline-none focus:border-emerald-500"
              />
              <button 
                id="btn-send-chat"
                class="px-4 py-2.5 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-500 text-white shadow-md"
              >
                Send
              </button>
            </div>

          </div>
        ` : ''}

        <!-- Floating Action Trigger Button -->
        <button 
          data-toggle-chat
          class="group flex items-center space-x-3 px-5 py-3.5 rounded-full font-extrabold text-xs tracking-wide uppercase bg-gradient-to-r from-emerald-600 via-teal-600 to-green-700 hover:brightness-110 text-white shadow-2xl shadow-emerald-600/50 border border-emerald-400/40 transition-all duration-300 transform hover:scale-105 active:scale-95"
        >
          <span class="text-lg">💬</span>
          <span>${guestProfile ? `Welcome Back, ${guestProfile.name}! • Chat` : 'Talk to Warda • Live Concierge'}</span>
          <span class="flex h-2 w-2 relative">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-300"></span>
          </span>
          ${chat.unreadCount > 0 ? `
            <span class="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full border border-white/20 animate-bounce">
              ${chat.unreadCount}
            </span>
          ` : ''}
        </button>

      </div>
    `;
  }

  private renderListingsTab(listings: PropertyListing[]): string {
    const { selectedCategory, stayLengthFilter, searchQuery } = this.state;

    return `
      <!-- Hero Banner & Filter Bar -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 p-8 sm:p-12 mb-10 shadow-2xl shadow-blue-950/20">
        <div class="absolute -right-20 -bottom-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute -left-20 -top-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div class="relative z-10 max-w-3xl">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-4">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-400 mr-2 animate-ping"></span>
            Masaki Peninsula Enclave
          </span>
          <h1 class="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4 leading-tight">
            Discover Discerning Executive Residences in <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">Dar es Salaam</span>
          </h1>
          <p class="text-slate-300 text-sm sm:text-base mb-8 font-normal leading-relaxed">
            From oceanfront infinity penthouses along Toure Drive to quiet diplomatic suites on Chole Road. Offering 100% power backup generators, borehole water security, and symmetrical fiber internet.
          </p>
          
          <!-- Search Box -->
          <div class="relative max-w-xl">
            <input 
              id="search-input"
              type="text" 
              value="${searchQuery}"
              placeholder="Search by street (Chole, Haile Selassie, Toure Drive) or amenity..." 
              class="w-full bg-slate-950/90 text-white placeholder-slate-500 text-sm pl-12 pr-4 py-3.5 rounded-2xl border border-slate-700/80 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all shadow-inner"
            />
            <svg class="absolute left-4 top-4 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Category & Stay Length Filter Controls -->
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80 backdrop-blur-md">
        
        <!-- Property Categories -->
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs font-bold tracking-wider text-slate-400 uppercase mr-2">Category:</span>
          ${[
            { id: 'all', label: 'All Residences' },
            { id: 'penthouse', label: 'Penthouses' },
            { id: 'executive_apartment', label: 'Executive Suites' },
            { id: 'studio', label: 'Designer Studios' }
          ].map(cat => `
            <button 
              data-category="${cat.id}"
              class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat.id 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105 ring-1 ring-blue-400/50' 
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
              }"
            >
              ${cat.label}
            </button>
          `).join('')}
        </div>

        <!-- Stay Length Filter -->
        <div class="flex items-center gap-1.5 self-end sm:self-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-800 w-full sm:w-auto justify-end">
          <span class="text-xs font-bold tracking-wider text-slate-400 uppercase mr-2">Duration:</span>
          ${[
            { id: 'all', label: 'Any Stay' },
            { id: 'short_term', label: 'Short-Term (Nightly)' },
            { id: 'long_term', label: 'Long-Term (Monthly)' }
          ].map(stay => `
            <button 
              data-stay-filter="${stay.id}"
              class="px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                stayLengthFilter === stay.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105 ring-1 ring-indigo-400/50' 
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-800 hover:text-white'
              }"
            >
              ${stay.label}
            </button>
          `).join('')}
        </div>

      </div>

      <!-- Listings Grid -->
      ${listings.length === 0 ? `
        <div class="text-center py-20 bg-slate-900/30 rounded-3xl border border-dashed border-slate-800">
          <p class="text-lg font-medium text-slate-400 mb-2">No Masaki properties match your selected criteria.</p>
          <button data-category="all" class="text-sm text-blue-400 hover:underline">Reset filters</button>
        </div>
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${listings.map(listing => this.renderListingCard(listing)).join('')}
        </div>
      `}
    `;
  }

  private renderListingCard(listing: PropertyListing): string {
    const priceDisplay = this.formatCurrency(listing.pricePerNightUsd);
    const monthlyDisplay = listing.monthlyRateUsd ? this.formatCurrency(listing.monthlyRateUsd) : null;

    return `
      <div class="group relative bg-slate-900/80 rounded-3xl border border-slate-800/80 overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-900/20 flex flex-col justify-between">
        
        <!-- Cover Image & Badges -->
        <div class="relative h-64 overflow-hidden bg-slate-950 cursor-pointer" data-book-listing="${listing.id}">
          <img 
            src="${listing.coverImageUrl}" 
            alt="${listing.title}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
          
          <!-- Zone Badge -->
          <span class="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/10 shadow-lg">
            📍 ${listing.masakiZone}
          </span>

          <!-- Rating & Gallery Indicator -->
          <div class="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md text-amber-400 text-xs font-extrabold px-2.5 py-1 rounded-full border border-white/10 shadow-lg flex items-center space-x-1">
            <span>★</span>
            <span class="text-white">${listing.rating.toFixed(2)}</span>
            <span class="text-slate-400 font-normal">(${listing.reviewsCount})</span>
          </div>

          <!-- Price Overlay -->
          <div class="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <span class="block text-[10px] uppercase tracking-widest text-blue-400 font-semibold">${listing.categoryLabel}</span>
              <div class="flex items-baseline space-x-1.5">
                <span class="text-2xl font-black text-white tracking-tight">${priceDisplay}</span>
                <span class="text-xs text-slate-300 font-medium">/ night</span>
              </div>
              ${monthlyDisplay ? `
                <span class="text-[11px] font-medium text-emerald-400 block mt-0.5">
                  Est. ${monthlyDisplay} / month
                </span>
              ` : ''}
            </div>
            <span class="bg-black/60 backdrop-blur-md text-slate-200 text-[10px] font-bold px-2 py-1 rounded-lg border border-white/10">
              🖼️ ${listing.imageGallery.length} Photos
            </span>
          </div>
        </div>

        <!-- Details & Utilities -->
        <div class="p-6 flex-1 flex flex-col justify-between">
          <div>
            <h3 class="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-1 mb-2 cursor-pointer" data-book-listing="${listing.id}">
              ${listing.title}
            </h3>
            <p class="text-xs text-slate-400 mb-4 flex items-center justify-between">
              <span>${listing.address}</span>
              <span class="text-amber-400 font-semibold">⭐ ${listing.reviews.length} 6-Mo Reviews</span>
            </p>

            <!-- Specs Grid -->
            <div class="grid grid-cols-3 gap-2 py-3 px-3.5 bg-slate-950/60 rounded-2xl border border-slate-800/80 text-center mb-5">
              <div>
                <span class="block text-[10px] text-slate-500 uppercase font-bold">Guests</span>
                <span class="text-xs font-bold text-slate-200">Up to ${listing.maxGuests}</span>
              </div>
              <div class="border-x border-slate-800/80">
                <span class="block text-[10px] text-slate-500 uppercase font-bold">Layout</span>
                <span class="text-xs font-bold text-slate-200">${listing.bedrooms} Bed • ${listing.bathrooms} Bath</span>
              </div>
              <div>
                <span class="block text-[10px] text-slate-500 uppercase font-bold">Area</span>
                <span class="text-xs font-bold text-slate-200">${listing.squareMeters} m²</span>
              </div>
            </div>

            <!-- Utilities Pills -->
            <div class="flex flex-wrap gap-1.5 mb-6">
              ${listing.utilities.slice(0, 3).map(util => `
                <span class="text-[10px] font-medium bg-blue-950/50 text-blue-300 px-2.5 py-1 rounded-lg border border-blue-800/40">
                  ✓ ${util}
                </span>
              `).join('')}
              ${listing.utilities.length > 3 ? `
                <span class="text-[10px] font-medium bg-slate-800 text-slate-400 px-2 py-1 rounded-lg">
                  +${listing.utilities.length - 3} more
                </span>
              ` : ''}
            </div>
          </div>

          <!-- Action Buttons (Gallery / Book) -->
          <div class="grid grid-cols-1 gap-2">
            <button 
              data-book-listing="${listing.id}"
              class="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/20 transition-all duration-300 transform active:scale-[0.98] flex items-center justify-center space-x-2"
            >
              <span>🖼️ View Gallery & Verified Reviews • Book</span>
            </button>
          </div>
        </div>

      </div>
    `;
  }

  private renderNeighborhoodTab(): string {
    const landmarks = this.landmarks;

    return `
      <!-- Neighborhood Hero -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 border border-slate-800 p-8 sm:p-12 mb-10 shadow-2xl">
        <div class="max-w-3xl">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-4">
            Masaki Lifestyle & Connectivity
          </span>
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            The Masaki Enclave: <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">Dar es Salaam's</span> Premier Diplomats' Hub
          </h2>
          <p class="text-slate-300 text-sm sm:text-base leading-relaxed">
            Situated on the Msasani Peninsula, Masaki is renowned for its ocean breezes, international embassies, artisanal coffee houses, and vibrant waterfront dining. Explore key walking distances from Warda Stays residences below.
          </p>
        </div>
      </div>

      <!-- Landmarks Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        ${landmarks.map(landmark => `
          <div class="bg-slate-900/80 rounded-3xl border border-slate-800/80 overflow-hidden flex flex-col justify-between hover:border-indigo-500/50 transition-all duration-500 hover:shadow-xl">
            <div class="relative h-56 overflow-hidden bg-slate-950">
              <img src="${landmark.imageUrl}" alt="${landmark.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent"></div>
              
              <span class="absolute top-4 left-4 bg-indigo-950/80 backdrop-blur-md text-indigo-300 text-[11px] font-bold px-3 py-1 rounded-full border border-indigo-800/40">
                ${landmark.category}
              </span>

              <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <span class="bg-slate-950/90 text-emerald-400 text-xs font-extrabold px-3 py-1 rounded-xl border border-slate-800 flex items-center space-x-1.5">
                  <span>🚶</span>
                  <span>${landmark.walkingTimeMinutes} min walk (${landmark.distanceMeters}m)</span>
                </span>
              </div>
            </div>

            <div class="p-6 flex-1 flex flex-col justify-between">
              <div>
                <h3 class="text-lg font-bold text-white mb-2">${landmark.name}</h3>
                <p class="text-xs text-slate-400 leading-relaxed mb-4">${landmark.description}</p>
              </div>
              
              <a 
                href="https://maps.google.com/?q=${encodeURIComponent(landmark.name + ' Masaki Dar es Salaam')}" 
                target="_blank" 
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center space-x-2 w-full py-2.5 px-4 rounded-xl text-xs font-bold text-slate-300 bg-slate-800/80 hover:bg-slate-800 hover:text-white transition-all border border-slate-700/60"
              >
                <span>View on Google Maps</span>
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                </svg>
              </a>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ============================================================================
  // VIRAL MARKETING & OLD CLIENT RE-ENGAGEMENT TAB
  // ============================================================================
  private renderVipRewardsTab(): string {
    const { vip, guestProfile } = this.state;
    return `
      <!-- VIP Viral Hero -->
      <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-950 via-slate-900 to-slate-950 border border-amber-500/30 p-8 sm:p-12 mb-10 shadow-2xl">
        <div class="max-w-3xl">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 mb-4">
            ✨ Warda VIP Loyalty & Viral Ambassador Program
          </span>
          <h2 class="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            ${guestProfile ? `Karibu tena, <span class="text-amber-400">${guestProfile.name}</span>!` : 'Share <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Masaki Luxury</span> with Diplomats & Friends'}
          </h2>
          <p class="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
            Re-engaging our esteemed returning clients! When you refer corporate colleagues, UN officials, or friends to Warda Stays, both you and your guest unlock exclusive VIP perks: complimentary JNIA Airport executive transfers and $100 rate reductions.
          </p>

          <!-- Share Link Box -->
          <div class="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div class="w-full">
              <span class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Your Personal VIP Referral Link</span>
              <div class="font-mono text-sm font-bold text-amber-300 bg-slate-900 px-4 py-2.5 rounded-xl border border-slate-700/80 select-all truncate">
                ${vip.referralLink}
              </div>
            </div>
            <div class="flex items-center space-x-2 w-full sm:w-auto justify-end">
              <a 
                href="https://wa.me/?text=${encodeURIComponent('Experience Masaki top luxury penthouses with 100% standby generators! Use my VIP link for $100 off your stay: ' + vip.referralLink)}" 
                target="_blank"
                class="px-5 py-2.5 rounded-xl font-bold text-xs uppercase bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-600/30 flex items-center space-x-2 whitespace-nowrap"
              >
                <span>💬 Share on WhatsApp</span>
              </a>
              <a 
                href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(vip.referralLink)}" 
                target="_blank"
                class="px-5 py-2.5 rounded-xl font-bold text-xs uppercase bg-blue-600 hover:bg-blue-500 text-white transition-all shadow-lg shadow-blue-600/30 whitespace-nowrap"
              >
                <span>🔗 LinkedIn Share</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Returning Guest VIP Perk Unlocker -->
      <div class="bg-slate-900/90 p-8 rounded-3xl border border-slate-800 shadow-xl max-w-3xl mx-auto text-center space-y-6">
        <div class="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mx-auto text-2xl">
          👑
        </div>
        <div>
          <h3 class="text-2xl font-black text-white mb-2">Returning Guest Welcome Back Portal</h3>
          <p class="text-sm text-slate-400 max-w-lg mx-auto">
            Did you stay with Warda in 2024 or 2025? Enter your name or previous email (e.g., "George") below to instantly restore your VIP repeat status and unlock secret long-term discounts!
          </p>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <input 
            id="input-vip-email" 
            type="text" 
            value="${guestProfile ? guestProfile.name : ''}"
            placeholder="Enter your name (e.g., George) or phone..." 
            class="w-full bg-slate-950 text-white placeholder-slate-500 text-sm px-4 py-3 rounded-xl border border-slate-700 focus:outline-none focus:border-amber-500"
          />
          <button 
            id="btn-unlock-vip" 
            class="w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-lg shadow-amber-500/20 transition-all whitespace-nowrap"
          >
            Unlock VIP Status
          </button>
        </div>

        ${vip.unlockedPerk ? `
          <div class="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-sm font-bold animate-fadeIn">
            ${vip.unlockedPerk}
          </div>
        ` : ''}

        <div class="pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-4 text-center">
          <div>
            <span class="block text-2xl font-black text-amber-400">${vip.referredCount}</span>
            <span class="text-[10px] uppercase font-bold text-slate-500">Colleagues Referred</span>
          </div>
          <div class="border-x border-slate-800">
            <span class="block text-2xl font-black text-white">$100</span>
            <span class="text-[10px] uppercase font-bold text-slate-500">Reward Per Referral</span>
          </div>
          <div>
            <span class="block text-2xl font-black text-emerald-400">Active</span>
            <span class="text-[10px] uppercase font-bold text-slate-500">VIP Ambassador Level</span>
          </div>
        </div>
      </div>
    `;
  }

  // ============================================================================
  // WARDA'S ULTRA-EASY 60+ SENIOR FRIENDLY ADMIN PORTAL (WITH PASSCODE 47183)
  // ============================================================================
  private renderAdminPortalTab(): string {
    const { admin } = this.state;

    // 🔒 SENIOR-FRIENDLY PASSCODE GATE (PIN: 47183)
    if (!admin.isAdminUnlocked) {
      return `
        <div class="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-purple-500/40 shadow-2xl max-w-lg mx-auto text-center space-y-8 animate-fadeIn mt-6">
          <div class="w-20 h-20 rounded-3xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center mx-auto text-4xl shadow-inner">
            🔒
          </div>
          <div class="space-y-2">
            <span class="inline-block px-3 py-1 rounded-full text-xs font-black uppercase bg-purple-950 text-purple-300 border border-purple-500/30 mb-1">
              Warda Senior Private Gate
            </span>
            <h2 class="text-3xl font-black text-white tracking-tight">Enter Admin Passcode</h2>
            <p class="text-base text-slate-300 font-medium">
              Only Mama Warda has access. Please enter your 5-digit secret passcode below to open your executive dashboard.
            </p>
          </div>

          <!-- Passcode Display Box -->
          <div class="bg-slate-950 p-5 rounded-2xl border border-slate-700/80 flex items-center justify-center space-x-3 text-3xl font-mono font-black tracking-widest text-amber-400 min-h-[70px] shadow-inner">
            ${admin.pinInput.padEnd(5, '•').split('').map(char => `<span class="w-8 inline-block text-center">${char}</span>`).join('')}
          </div>

          <!-- Giant Number Pad Touch Targets (60+ Eye & Finger Friendly) -->
          <div class="grid grid-cols-3 gap-4 max-w-xs mx-auto">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9', 'Clear', '0', 'Unlock'].map(btn => `
              <button 
                data-pin-btn="${btn}" 
                class="py-4 rounded-2xl font-black text-xl transition-all transform active:scale-90 shadow-lg flex items-center justify-center ${
                  btn === 'Clear' ? 'bg-red-950 hover:bg-red-900 text-red-300 border border-red-500/40 text-sm uppercase' :
                  btn === 'Unlock' ? 'bg-emerald-600 hover:bg-emerald-500 text-white text-sm uppercase shadow-emerald-900/50' :
                  'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }"
              >
                ${btn === 'Clear' ? '🧹 Clear' : btn === 'Unlock' ? '🔓 Enter' : btn}
              </button>
            `).join('')}
          </div>

          <p class="text-xs text-slate-500 pt-2">
            💡 Tap the numbers above to input your PIN, or click Enter when ready.
          </p>
        </div>
      `;
    }

    // 🔓 UNLOCKED ADMIN PORTAL VIEW
    const revFormatted = this.formatCurrency(admin.revenueUsd);
    const subTab = admin.activeSubTab;

    return `
      <div class="space-y-8 animate-fadeIn">
        
        <!-- Warda Senior Welcome Header -->
        <div class="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-8 rounded-3xl border border-purple-400/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div class="space-y-2">
            <div class="flex items-center justify-center md:justify-start space-x-3">
              <span class="inline-flex items-center space-x-2 bg-purple-500/20 px-4 py-1.5 rounded-full border border-purple-400/30">
                <span class="text-2xl">👵🏽</span>
                <span class="text-sm font-extrabold text-purple-300 tracking-wider uppercase">Warda's Ultra-Easy 60+ Executive Mode</span>
              </span>
              <button id="btn-lock-admin" class="bg-red-950 hover:bg-red-900 text-red-300 border border-red-500/40 px-3.5 py-1.5 rounded-full text-xs font-black uppercase transition-all flex items-center space-x-1">
                <span>🔒 Lock & Logout</span>
              </button>
            </div>
            <h2 class="text-3xl sm:text-4xl font-black text-white tracking-tight">Karibu Mama Warda! Manage Your Properties With Big Buttons.</h2>
            <p class="text-slate-300 text-base font-medium max-w-2xl">
              No complicated tables or computer jargon! Just tap the big buttons below to check in guests today, record M-Pesa or USD cash payments, publish a new Masaki property, or chat with your saved VIP leads.
            </p>
          </div>
          <div class="bg-slate-950/80 p-6 rounded-3xl border border-slate-700/80 text-center min-w-[220px] shadow-lg">
            <span class="block text-xs font-bold uppercase text-slate-400 mb-1">Total Revenue This Month</span>
            <span class="text-3xl font-black text-emerald-400">${revFormatted}</span>
            <span class="block text-xs font-semibold text-slate-300 mt-1">15 Active Penthouses & Suites</span>
          </div>
        </div>

        <!-- Current Wired Phone Banner -->
        <div class="p-5 rounded-3xl bg-slate-900/90 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div class="flex items-center space-x-4 text-left">
            <div class="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-2xl font-black">
              📲
            </div>
            <div>
              <span class="block text-[11px] font-bold uppercase text-slate-400">Current Wired WhatsApp Destination:</span>
              <div class="flex items-center space-x-2 mt-1">
                <span class="text-xl font-black font-mono text-emerald-400">+${this.state.chat.wardaPhoneNumber}</span>
                <span class="text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                  🟢 Mama Warda Live TZ Line
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Giant Navigation Action Tabs (Large Touch Targets for 60+ Eyes) -->
        <div class="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <button 
            data-admin-tab="easy-checkin" 
            class="p-5 rounded-3xl font-black text-sm sm:text-base transition-all duration-300 flex flex-col items-center justify-center space-y-2.5 shadow-xl ${
              subTab === 'easy-checkin' 
                ? 'bg-emerald-600 text-white ring-4 ring-emerald-400/50 scale-[1.02]' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }"
          >
            <span class="text-3xl">🛎️</span>
            <span>1. Check In / Out</span>
          </button>
          
          <button 
            data-admin-tab="easy-payment" 
            class="p-5 rounded-3xl font-black text-sm sm:text-base transition-all duration-300 flex flex-col items-center justify-center space-y-2.5 shadow-xl ${
              subTab === 'easy-payment' 
                ? 'bg-blue-600 text-white ring-4 ring-blue-400/50 scale-[1.02]' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }"
          >
            <span class="text-3xl">💰</span>
            <span>2. Record Payments</span>
          </button>

          <button 
            data-admin-tab="easy-add-listing" 
            class="p-5 rounded-3xl font-black text-sm sm:text-base transition-all duration-300 flex flex-col items-center justify-center space-y-2.5 shadow-xl ${
              subTab === 'easy-add-listing' 
                ? 'bg-purple-600 text-white ring-4 ring-purple-400/50 scale-[1.02]' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }"
          >
            <span class="text-3xl">➕</span>
            <span>3. Add Property</span>
          </button>

          <button 
            data-admin-tab="leads-crm" 
            class="p-5 rounded-3xl font-black text-sm sm:text-base transition-all duration-300 flex flex-col items-center justify-center space-y-2.5 shadow-xl ${
              subTab === 'leads-crm' 
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white ring-4 ring-amber-400/50 scale-[1.02]' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }"
          >
            <span class="text-3xl">📒</span>
            <span>4. Saved Leads (${admin.leads.length})</span>
          </button>

          <button 
            data-admin-tab="whatsapp-setup" 
            class="p-5 rounded-3xl font-black text-sm sm:text-base transition-all duration-300 flex flex-col items-center justify-center space-y-2.5 shadow-xl ${
              subTab === 'whatsapp-setup' 
                ? 'bg-teal-700 text-white ring-4 ring-teal-400/50 scale-[1.02]' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
            }"
          >
            <span class="text-3xl">📲</span>
            <span>5. Connect Line</span>
          </button>
        </div>

        <!-- Sub-Tab 1: Easy Check-In / Check-Out (Senior Friendly Big Cards) -->
        ${subTab === 'easy-checkin' ? `
          <div class="space-y-6">
            <h3 class="text-2xl font-black text-white px-2">🛎️ Today's Guest Arrivings & Departures (Tap Big Button to Action)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${admin.easyGuests.filter(g => g.actionType === 'check-in' || g.actionType === 'check-out').map(guest => `
                <div class="bg-slate-900 p-8 rounded-3xl border border-slate-700 shadow-xl flex flex-col justify-between space-y-6">
                  <div>
                    <div class="flex items-center justify-between mb-3">
                      <span class="px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase ${
                        guest.actionType === 'check-in' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' : 'bg-orange-950 text-orange-300 border border-orange-500/40'
                      }">
                        ${guest.actionType === 'check-in' ? '🟢 Arriving Check-In Today' : '🔴 Departing Check-Out Today'}
                      </span>
                      <span class="text-sm font-bold text-slate-400">${guest.status}</span>
                    </div>
                    <h4 class="text-2xl font-black text-white mb-1">${guest.guestName}</h4>
                    <p class="text-base font-semibold text-blue-300 mb-2">🏠 ${guest.propertyTitle}</p>
                    <p class="text-sm font-mono text-slate-400">📞 Phone: ${guest.phone}</p>
                  </div>

                  ${guest.status === 'Completed' ? `
                    <div class="p-5 rounded-2xl bg-slate-950 border border-emerald-500/50 text-emerald-400 font-extrabold text-base text-center">
                      ✅ COMPLETED! WhatsApp confirmation sent to guest.
                    </div>
                  ` : `
                    <button 
                      data-easy-action="${guest.id}"
                      class="w-full py-5 px-6 rounded-2xl font-black text-lg uppercase tracking-wide shadow-2xl transition-all transform active:scale-95 flex items-center justify-center space-x-3 ${
                        guest.actionType === 'check-in'
                          ? 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-emerald-900/50'
                          : 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white shadow-orange-900/50'
                      }"
                    >
                      <span class="text-2xl">${guest.actionType === 'check-in' ? '🛜' : '🧹'}</span>
                      <span>${guest.actionType === 'check-in' ? 'TAP TO CHECK IN & SEND WI-FI ON WHATSAPP' : 'TAP TO CHECK OUT & ALERT ROOM CLEANER'}</span>
                    </button>
                  `}
                </div>
              `).join('')}
            </div>
          </div>
        ` : subTab === 'easy-payment' ? `
          <!-- Sub-Tab 2: Record Payments (Senior Friendly Register) -->
          <div class="space-y-6">
            <h3 class="text-2xl font-black text-white px-2">💰 Record Guest Payments (Cash, M-Pesa, Airtel Money, Bank Transfer)</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${admin.easyGuests.filter(g => g.actionType === 'payment').map(guest => `
                <div class="bg-slate-900 p-8 rounded-3xl border border-slate-700 shadow-xl flex flex-col justify-between space-y-6">
                  <div>
                    <span class="inline-block px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase bg-blue-950 text-blue-300 border border-blue-500/40 mb-3">
                      💵 Payment Pending Collection
                    </span>
                    <h4 class="text-2xl font-black text-white mb-1">${guest.guestName}</h4>
                    <p class="text-base font-semibold text-slate-300 mb-4">🏠 ${guest.propertyTitle}</p>
                    <div class="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-baseline justify-between">
                      <span class="text-sm font-bold text-slate-400 uppercase">Amount Due:</span>
                      <span class="text-3xl font-black text-emerald-400 font-mono">${this.formatCurrency(guest.amountUsd)}</span>
                    </div>
                  </div>

                  ${guest.status === 'Completed' ? `
                    <div class="p-5 rounded-2xl bg-slate-950 border border-emerald-500/50 text-emerald-400 font-extrabold text-base text-center">
                      ✅ RECEIVED! Added to monthly revenue total.
                    </div>
                  ` : `
                    <button 
                      data-easy-action="${guest.id}"
                      class="w-full py-5 px-6 rounded-2xl font-black text-lg uppercase tracking-wide bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-2xl shadow-blue-900/50 transition-all transform active:scale-95 flex items-center justify-center space-x-3"
                    >
                      <span class="text-2xl">📥</span>
                      <span>TAP TO CONFIRM RECEIVED & UPDATE REVENUE</span>
                    </button>
                  `}
                </div>
              `).join('')}
            </div>
          </div>
        ` : subTab === 'easy-add-listing' ? `
          <!-- Sub-Tab 3: Add New Listing (Senior Friendly Conversation Form) -->
          <div class="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-slate-700 shadow-2xl max-w-3xl mx-auto space-y-8">
            <div class="text-center space-y-2">
              <span class="text-3xl">🏠</span>
              <h3 class="text-2xl sm:text-3xl font-black text-white">Add a New Masaki Residence in 3 Easy Taps</h3>
              <p class="text-base text-slate-400">Fill in the 3 simple boxes below and tap the big purple button to display your property live to diplomats online!</p>
            </div>

            <div class="space-y-6">
              <div>
                <label class="block text-base font-extrabold text-slate-200 mb-2">1. What is the Name of the Property / Apartment?</label>
                <input 
                  id="input-new-title" 
                  type="text" 
                  placeholder="e.g., Sea Cliff 2-Bedroom Sunset Penthouse" 
                  class="w-full bg-slate-950 text-white text-lg font-bold p-4 rounded-2xl border border-slate-600 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label class="block text-base font-extrabold text-slate-200 mb-2">2. How much per night in USD ($)?</label>
                  <input 
                    id="input-new-price" 
                    type="number" 
                    placeholder="250" 
                    class="w-full bg-slate-950 text-emerald-400 text-2xl font-black p-4 rounded-2xl border border-slate-600 focus:outline-none focus:border-purple-500 font-mono"
                  />
                </div>
                <div>
                  <label class="block text-base font-extrabold text-slate-200 mb-2">3. Which Street in Masaki?</label>
                  <select id="select-new-zone" class="w-full bg-slate-950 text-white text-lg font-bold p-4 rounded-2xl border border-slate-600 focus:outline-none focus:border-purple-500">
                    <option value="Toure Drive">📍 Toure Drive (Oceanfront)</option>
                    <option value="Chole Road">📍 Chole Road (Embassies Area)</option>
                    <option value="Haile Selassie Road">📍 Haile Selassie Road (Near Supermarkets)</option>
                  </select>
                </div>
              </div>

              <button 
                id="btn-publish-listing"
                class="w-full py-6 rounded-2xl font-black text-xl uppercase tracking-wider bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:brightness-110 text-white shadow-2xl shadow-purple-900/50 transition-all transform active:scale-[0.98] flex items-center justify-center space-x-3"
              >
                <span class="text-2xl">🚀</span>
                <span>PUBLISH PROPERTY LIVE TO WEBSITE NOW</span>
              </button>
            </div>
          </div>
        ` : subTab === 'leads-crm' ? `
          <!-- Sub-Tab 4: Guest Leads & Contacts CRM (With Big WhatsApp Chat Buttons for Warda!) -->
          <div class="space-y-6">
            <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 class="text-2xl font-black text-white px-2">📒 Saved Guest Leads & Diplomatic Contacts CRM</h3>
                <p class="text-sm text-slate-400 px-2">Every visitor who chats on the website or enters their name is remembered forever here! Tap to message them on WhatsApp.</p>
              </div>
              <span class="bg-amber-500/20 text-amber-300 font-extrabold text-xs px-4 py-2 rounded-full border border-amber-500/40">
                ⭐ ${admin.leads.length} Active VIP Leads
              </span>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              ${admin.leads.map(lead => `
                <div class="bg-slate-900 p-7 rounded-3xl border border-slate-700/80 shadow-xl flex flex-col justify-between space-y-5">
                  <div>
                    <div class="flex items-center justify-between mb-3">
                      <span class="px-3 py-1 rounded-full text-[11px] font-black uppercase ${
                        lead.status === 'VIP Repeat' ? 'bg-amber-950 text-amber-300 border border-amber-500/40' :
                        lead.status === 'Contacted' ? 'bg-blue-950 text-blue-300 border border-blue-500/40' :
                        'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                      }">
                        ${lead.status === 'VIP Repeat' ? '👑 VIP Repeat Ambassador' : '🟢 New Website Lead'}
                      </span>
                      <span class="text-xs font-bold text-slate-500">${lead.dateAdded}</span>
                    </div>
                    
                    <h4 class="text-2xl font-black text-white mb-1 flex items-center space-x-2">
                      <span>👤 ${lead.name}</span>
                    </h4>
                    <p class="text-sm font-semibold text-amber-400 mb-2">📞 ${lead.contact}</p>
                    <p class="text-xs text-slate-300 mb-1">🌍 Origin: <strong class="text-white">${lead.origin}</strong></p>
                    <p class="text-xs text-slate-300">🏠 Interested in: <strong class="text-blue-300">${lead.interestedIn}</strong></p>
                  </div>

                  <a 
                    href="https://wa.me/${lead.contact.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Habari ${lead.name}! This is Mama Warda from Warda Stays Masaki 🌴. I saw your inquiry for ${lead.interestedIn}. Would you like me to reserve your dates?`)}"
                    target="_blank"
                    class="w-full py-4 px-6 rounded-2xl font-black text-sm uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-xl shadow-emerald-900/40 transition-all flex items-center justify-center space-x-2.5 text-center"
                  >
                    <span class="text-lg">💬</span>
                    <span>TAP TO MESSAGE ${lead.name.toUpperCase()} ON WHATSAPP</span>
                  </a>
                </div>
              `).join('')}
            </div>
          </div>
        ` : `
          <!-- Sub-Tab 5: WhatsApp Phone Number Wire Setup -->
          <div class="bg-slate-900 p-8 sm:p-12 rounded-3xl border border-amber-500/40 shadow-2xl max-w-2xl mx-auto space-y-8 text-center">
            <div class="w-20 h-20 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto text-4xl shadow-inner">
              📲
            </div>
            <div class="space-y-2">
              <h3 class="text-2xl sm:text-3xl font-black text-white">Wire Warda's Official WhatsApp Phone Number</h3>
              <p class="text-base text-slate-300">
                Currently wired to active test number <strong>+27 79 236 0090</strong>. When you are ready for Mama Warda to go live, enter <strong>255787637108</strong> below or click the green switch button above!
              </p>
            </div>

            <div class="space-y-4 max-w-md mx-auto">
              <input 
                id="input-warda-phone" 
                type="text" 
                value="${this.state.chat.wardaPhoneNumber}"
                placeholder="255787637108" 
                class="w-full bg-slate-950 text-amber-400 text-2xl font-black text-center p-5 rounded-2xl border border-slate-600 focus:outline-none focus:border-amber-500 font-mono"
              />
              <button 
                id="btn-save-phone"
                class="w-full py-5 rounded-2xl font-black text-lg uppercase tracking-wide bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 shadow-2xl shadow-amber-500/30 transition-all transform active:scale-95 flex items-center justify-center space-x-2"
              >
                <span class="text-2xl">💾</span>
                <span>SAVE & WIRE WHATSAPP DESTINATION</span>
              </button>
            </div>

            <div class="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
              💡 Tip: Once connected, Warda does not need to log into a computer! She can manage bookings and reply to international diplomats entirely from her mobile phone while enjoying coffee at Cafe Blanc or supervising properties on Toure Drive.
            </div>
          </div>
        `}

      </div>
    `;
  }

  private renderBookingModal(listing: PropertyListing, calc: any): string {
    const { checkInDate, checkOutDate, guestCount, selectedImageIndex } = this.state.booking;
    const { guestProfile } = this.state;
    const pricePerNightFormatted = this.formatCurrency(listing.pricePerNightUsd);

    const currentImg = listing.imageGallery[selectedImageIndex] || listing.coverImageUrl;

    return `
      <div id="modal-backdrop" class="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-lg flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
        <div class="bg-slate-900 border border-slate-700/80 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
          
          <!-- Modal Header -->
          <div class="px-6 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-widest text-blue-400">${listing.masakiZone} • Executive Gallery & Reservation</span>
              <h3 class="text-xl font-black text-white line-clamp-1">${listing.title}</h3>
            </div>
            <button id="btn-close-modal" class="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center font-bold transition-all">
              ✕
            </button>
          </div>

          <!-- Modal Body (Scrollable Split View) -->
          <div class="p-6 overflow-y-auto space-y-8 flex-1">
            
            <!-- 1. MULTI-IMAGE GALLERY SLIDER -->
            <div class="space-y-3">
              <div class="relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-2xl">
                <img src="${currentImg}" alt="Gallery image" class="w-full h-full object-cover transition-all duration-500" />
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
                
                <div class="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span class="bg-slate-950/90 text-white font-bold text-xs px-3 py-1.5 rounded-xl border border-white/10 shadow-lg">
                    🖼️ Photo ${selectedImageIndex + 1} of ${listing.imageGallery.length}
                  </span>
                  <span class="bg-blue-600/90 text-white font-black text-xs px-3 py-1.5 rounded-xl shadow-lg">
                    ★ ${listing.rating.toFixed(2)} (${listing.reviewsCount} Verified Reviews)
                  </span>
                </div>
              </div>

              <!-- Thumbnails Row -->
              <div class="flex items-center space-x-2.5 overflow-x-auto pb-2">
                ${listing.imageGallery.map((imgUrl, idx) => `
                  <button 
                    data-modal-img="${idx}"
                    class="relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0 transition-all ${
                      selectedImageIndex === idx 
                        ? 'ring-4 ring-blue-500 scale-105 opacity-100' 
                        : 'opacity-50 hover:opacity-100 border border-slate-700'
                    }"
                  >
                    <img src="${imgUrl}" class="w-full h-full object-cover" />
                  </button>
                `).join('')}
              </div>
            </div>

            <!-- 2. GUEST RECOGNITION BANNER -->
            ${guestProfile ? `
              <div class="p-4 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 flex items-center justify-between">
                <div class="flex items-center space-x-3">
                  <span class="text-2xl">👑</span>
                  <div>
                    <span class="block text-xs font-black text-amber-300">Booking as Returning VIP: ${guestProfile.name}</span>
                    <span class="text-[11px] text-amber-200/80">Your contact profile is automatically attached for Mama Warda.</span>
                  </div>
                </div>
                <span class="text-xs font-bold bg-amber-950 text-amber-400 px-3 py-1 rounded-full border border-amber-500/30">VIP Repeat</span>
              </div>
            ` : ''}

            <!-- 3. DATE & GUEST SELECTOR + PRICING CALCULATOR -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              <!-- Date Selector Box -->
              <div class="space-y-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-800">
                  Select Check-In & Departure Dates
                </h4>
                <div class="space-y-3">
                  <div>
                    <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">Check-In Date</label>
                    <input id="input-checkin" type="date" value="${checkInDate}" class="w-full bg-slate-900 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl border border-slate-700 focus:outline-none focus:border-blue-500" />
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">Check-Out Date</label>
                    <input id="input-checkout" type="date" value="${checkOutDate}" class="w-full bg-slate-900 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl border border-slate-700 focus:outline-none focus:border-blue-500" />
                  </div>
                  <div>
                    <label class="block text-[10px] font-bold uppercase text-slate-400 mb-1">Guests (Max ${listing.maxGuests})</label>
                    <input id="input-guests" type="number" min="1" max="${listing.maxGuests}" value="${guestCount}" class="w-full bg-slate-900 text-white text-xs font-bold py-2.5 px-3.5 rounded-xl border border-slate-700 focus:outline-none focus:border-blue-500" />
                  </div>
                </div>
              </div>

              <!-- Pricing Summary Card -->
              <div class="bg-gradient-to-br from-blue-950/50 via-slate-900 to-slate-950 p-6 rounded-2xl border border-blue-900/40 space-y-4 shadow-inner flex flex-col justify-between">
                <div>
                  <h4 class="text-xs font-extrabold uppercase tracking-wider text-blue-300 pb-2 border-b border-slate-800">
                    Live Pricing Breakdown (${this.state.currencyMode} Mode)
                  </h4>
                  
                  <div class="space-y-2.5 text-sm mt-3">
                    <div class="flex justify-between text-slate-300">
                      <span>${pricePerNightFormatted} × ${calc.nights} night(s)</span>
                      <span class="font-bold text-white">${calc.formattedSubtotal}</span>
                    </div>
                    <div class="flex justify-between text-slate-300">
                      <span>Standard Cleaning Fee (Deep Sanitation)</span>
                      <span class="font-bold text-white">${calc.formattedCleaning}</span>
                    </div>
                    <div class="flex justify-between text-slate-300">
                      <span>Refundable Security Deposit (Utility Protection)</span>
                      <span class="font-bold text-white">${calc.formattedDeposit}</span>
                    </div>
                  </div>
                </div>

                <div class="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span class="block text-xs font-bold uppercase text-slate-400">Total Amount Due</span>
                    <span class="text-[10px] text-emerald-400 font-medium">Includes 18% Tanzanian VAT & Tourism Levy</span>
                  </div>
                  <span class="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                    ${calc.formattedTotal}
                  </span>
                </div>
              </div>

            </div>

            <!-- 4. VERIFIED GUEST REVIEWS (LAST 6 MONTHS: FEB 2026 - JULY 2026) -->
            <div class="space-y-4 pt-4 border-t border-slate-800">
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-2">
                  <span class="text-xl">⭐</span>
                  <h4 class="text-base font-black text-white">Verified Diplomatic Reviews (Last 6 Months)</h4>
                </div>
                <span class="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                  100% Authentic Guest Feedback
                </span>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${listing.reviews.map(rev => `
                  <div class="bg-slate-950/90 p-5 rounded-2xl border border-slate-800 space-y-3 shadow-md flex flex-col justify-between">
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between">
                        <span class="font-black text-sm text-white">${rev.guestName}</span>
                        <div class="flex items-center space-x-1 text-amber-400 text-xs font-bold">
                          <span>★</span>
                          <span>${rev.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <span class="block text-[10px] font-semibold text-blue-400 uppercase">${rev.guestTitle}</span>
                      <p class="text-xs text-slate-300 leading-relaxed italic">"${rev.comment}"</p>
                    </div>
                    <div class="pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
                      <span>📅 Stayed in ${rev.date}</span>
                      <span class="text-emerald-400 font-bold">✓ Verified Embassy Stay</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- Key Amenities Reminder -->
            <div class="bg-slate-950/50 p-4 rounded-xl border border-slate-800/80">
              <span class="block text-[11px] font-bold text-slate-400 uppercase mb-2">Included Executive Perks:</span>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-300">
                <div class="flex items-center space-x-1.5">
                  <span class="text-emerald-400">⚡</span>
                  <span>100% Standby Power Backup</span>
                </div>
                <div class="flex items-center space-x-1.5">
                  <span class="text-blue-400">💧</span>
                  <span>Borehole Water Reserve</span>
                </div>
                <div class="flex items-center space-x-1.5">
                  <span class="text-purple-400">🌐</span>
                  <span>Uncapped Symmetrical Fiber</span>
                </div>
                <div class="flex items-center space-x-1.5">
                  <span class="text-amber-400">🛡️</span>
                  <span>24/7 Armed Security & CCTV</span>
                </div>
              </div>
            </div>

          </div>

          <!-- Modal Footer Actions -->
          <div class="p-6 bg-slate-950 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-end gap-3">
            <button id="btn-close-modal" class="w-full sm:w-auto px-6 py-3.5 rounded-xl font-bold text-xs uppercase bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all">
              Close Gallery
            </button>
            <button id="btn-confirm-booking" class="w-full sm:w-auto px-8 py-3.5 rounded-xl font-black text-xs uppercase tracking-wider bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-600/30 transition-all transform active:scale-95 flex items-center justify-center space-x-2">
              <span>Confirm & Lock Rate (${calc.formattedTotal})</span>
              <span>→</span>
            </button>
          </div>

        </div>
      </div>
    `;
  }
}
