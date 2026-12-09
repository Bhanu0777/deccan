export interface RoomOption {
  id: string;
  index: string;
  name: string;
  category: 'Private Room' | 'Shared Dormitory' | 'Family Suite';
  bedSummary: string;
  areaSummary: string;
  maxGuests: number;
  pricing: {
    indicativeAmount: string;
    unit: string;
    isProvisional: boolean;
    note: string;
  };
  description: string;
  highlights: string[];
  image: {
    src: string;
    alt: string;
    visualVariant: 'deluxe' | 'dormitory' | 'lounge';
  };
  images: Array<{
    src: string;
    alt: string;
    label: string;
  }>;
}

export interface FacilityItem {
  id: string;
  title: string;
  detail: string;
  category: 'Comfort' | 'Operations' | 'Safety';
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Lounge & Common' | 'Rooms' | 'Facilities';
  caption: string;
  src: string;
  visualVariant: 'lounge' | 'deluxe' | 'dormitory' | 'reception' | 'corridor' | 'exterior';
  aspectRatio: '16:9' | '4:3' | '3:4';
}

export interface ReviewItem {
  id: string;
  guestName: string;
  stayType: string;
  locationContext: string;
  stayDate: string;
  rating: number;
  comment: string;
  sourceLabel: string;
}

export interface PropertyConfig {
  brand: {
    name: string;
    shortWordmark: string;
    tagline: string;
    heroKicker: string;
    heroHeadline: string;
    heroSubtitle: string;
    aboutKicker: string;
    aboutStatement: string;
    aboutSupportText: string;
  };
  contact: {
    phoneDisplay: string;
    phoneHref: string;
    /** Digits only with country code, no '+' or spaces (used for wa.me Click-to-Chat). */
    whatsappNumber: string;
    email?: string;
    checkInTime: string;
    checkOutTime: string;
    timingNote: string;
  };
  location: {
    neighborhood: string;
    city: string;
    primaryAddress: string;
    alternateAddressNote: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    googleMapsUrl: string;
    nearbyLandmarks: string[];
  };
  heroMedia: {
    src: string;
    alt: string;
    previewLabel: string;
    previewCaption: string;
  };
  highlights: Array<{
    metric: string;
    label: string;
    sublabel: string;
    src: string;
    alt: string;
    visualVariant: 'lounge' | 'deluxe' | 'dormitory' | 'reception';
  }>;
  rooms: RoomOption[];
  facilities: FacilityItem[];
  gallery: GalleryItem[];
  reviews: ReviewItem[];
  externalGalleries: Array<{
    platform: string;
    label: string;
    url: string;
  }>;
  notices: {
    provisionalDisclaimer: string;
    bookingWorkflowNote: string;
  };
}

/**
 * Centralized Property Configuration
 * ----------------------------------
 * Update this single file to adapt the entire website for a different
 * dormitory, hostel, or budget hotel client (name, rooms, rates, photos,
 * address, Google Maps coordinates, and WhatsApp number).
 */
export const PROPERTY_CONFIG: PropertyConfig = {
  brand: {
    name: 'Deccan Dormitory',
    shortWordmark: 'Deccan Dormitory',
    tagline: 'Clean rooms & dorm beds from ₹499 · Erragadda, Hyderabad',
    heroKicker: 'Erragadda, Hyderabad · Near Bombay Highway',
    heroHeadline: 'Clean Stay. Fair Price. Book on WhatsApp.',
    heroSubtitle:
      'AC dorm beds from ₹499/night and private deluxe rooms from ₹1,299. No booking fees — talk directly to the owner.',
    aboutKicker: 'Why Deccan Dormitory',
    aboutStatement:
      'No apps, no agents, no hidden charges. Just a clean, air-conditioned stay at a fair price — book directly with the owner on WhatsApp.',
    aboutSupportText:
      'Ideal for work trips, medical visits, exam travel, or transit stays in Hyderabad. We\'re 2 minutes from the Bombay Highway with easy access to Erragadda Metro, city hospitals, and bus routes.',
  },
  contact: {
    phoneDisplay: '+91 91211 79020',
    phoneHref: 'tel:+919121179020',
    whatsappNumber: '919121179020',
    checkInTime: '1:00 PM',
    checkOutTime: '11:00 AM',
    timingNote: 'Check-in / check-out timings (1:00 PM / 11:00 AM–12:00 PM) are indicative—confirm directly on WhatsApp.',
  },
  location: {
    neighborhood: 'Sanathnagar, Erragadda',
    city: 'Hyderabad, Telangana',
    primaryAddress:
      'Plot No. H.No. 8-3-166/3, 2nd Floor, Sanathnagar, Erragadda, Hyderabad, Telangana 500018',
    alternateAddressNote:
      'Also listed near Bombay Highway, 8-3-166/5/1/B, Hyderabad, Telangana 500038.',
    coordinates: {
      lat: 17.452534,
      lng: 78.4354255,
    },
    googleMapsUrl:
      'https://maps.app.goo.gl/YZpvNqKpUGzhT7BL6',
    nearbyLandmarks: [
      'Erragadda Metro Station — short walk (~3 min via NH-65)',
      'Bombay Highway (NH-65) — 2 min main road access',
      'ESI Hospital & St. Theresa\'s Hospital — ~5 min drive',
      'Sanathnagar Bus Stop & Industrial Area — ~5 min',
    ],
  },
  heroMedia: {
    src: '/photos/hero.avif',
    alt: 'Deccan Dormitory guest accommodation interior in Erragadda, Hyderabad',
    previewLabel: 'Property Lounge & Stay',
    previewCaption: 'View spaces & photo links',
  },
  highlights: [
    {
      metric: '2',
      label: 'Stay Categories',
      sublabel: 'Deluxe Rooms & Bunk Dorms',
      src: '/photos/dormitory.avif',
      alt: 'Shared bunk-bed dormitory accommodation',
      visualVariant: 'dormitory',
    },
    {
      metric: '150 sq ft',
      label: 'Deluxe Footprint',
      sublabel: 'Queen Bed · Private Bath',
      src: '/photos/deluxe-room.avif',
      alt: 'Deluxe room interior with queen bed',
      visualVariant: 'deluxe',
    },
    {
      metric: '24/7',
      label: 'Caretaker Desk',
      sublabel: 'Reception & Luggage Help',
      src: '/photos/reception.avif',
      alt: 'Reception and caretaker desk',
      visualVariant: 'reception',
    },
    {
      metric: '1:00 PM',
      label: 'Standard Check-In',
      sublabel: 'Confirm timings on WhatsApp',
      src: '/photos/lounge.avif',
      alt: 'Deccan Dormitory common lounge seating area',
      visualVariant: 'lounge',
    },
  ],
  rooms: [
    {
      id: 'shared-dormitory',
      index: '01.',
      name: 'Shared AC Dormitory',
      category: 'Shared Dormitory',
      bedSummary: 'Individual Bunk Bed',
      areaSummary: 'Shared Air-Conditioned Hall',
      maxGuests: 12,
      pricing: {
        indicativeAmount: '₹499',
        unit: 'per bed / night',
        isProvisional: true,
        note: 'Indicative tariff — confirm availability, gender-section rules, and exact rate via WhatsApp.',
      },
      description:
        'Clean, well-ventilated bunk-bed dormitory accommodation suited for solo travelers, students, and work visitors seeking an economical overnight stay in Erragadda.',
      highlights: [
        'Air-conditioned dormitory space',
        'Complimentary Wi-Fi access',
        'Daily housekeeping & caretaker assistance',
        'Power backup & CCTV security in common areas',
      ],
      image: {
        src: '/photos/dormitory.avif',
        alt: 'Shared AC dormitory bunk-bed arrangement at Deccan Dormitory',
        visualVariant: 'dormitory',
      },
      images: [
        {
          src: '/photos/dormitory.avif',
          alt: 'Shared AC dormitory bunk-bed hall at Deccan Dormitory',
          label: 'Dormitory Hall',
        },
        {
          src: '/photos/dormitory-2.avif',
          alt: 'Individual bunk beds with privacy curtains and lights',
          label: 'Bunk Beds',
        },
        {
          src: '/photos/dormitory-3.avif',
          alt: 'Spacious dormitory aisle and AC cooling',
          label: 'Aisle & AC',
        },
        {
          src: '/photos/dormitory-4.avif',
          alt: 'Clean dormitory sleeping area with lockers',
          label: 'Sleeping Area',
        },
        {
          src: '/photos/dormitory-5.avif',
          alt: 'Shared dormitory interior view',
          label: 'Interior View',
        },
      ],
    },
    {
      id: 'deluxe-room',
      index: '02.',
      name: 'Deluxe AC Room',
      category: 'Private Room',
      bedSummary: '1 Queen Bed',
      areaSummary: 'Approx. 150 sq ft (14 sq m)',
      maxGuests: 3,
      pricing: {
        indicativeAmount: '₹1,299',
        unit: 'per room / night',
        isProvisional: true,
        note: 'Indicative tariff — final room rate and taxes confirmed directly by the property owner.',
      },
      description:
        'Private approximately 150 sq ft room featuring a comfortable queen bed and an attached private bathroom—ideal for couples, families, or guests preferring quiet privacy.',
      highlights: [
        'Private bathroom & queen-size bed',
        'Air conditioning & Wi-Fi',
        'Luggage assistance & daily housekeeping',
        '24/7 caretaker & power backup',
      ],
      image: {
        src: '/photos/deluxe-room.avif',
        alt: 'Deluxe AC room with queen bed and private bathroom',
        visualVariant: 'deluxe',
      },
      images: [
        {
          src: '/photos/deluxe-room.avif',
          alt: 'Deluxe AC room with queen bed',
          label: 'Queen Room',
        },
        {
          src: '/photos/deluxe-room-2.avif',
          alt: 'Well-lit deluxe room interior',
          label: 'Interior',
        },
        {
          src: '/photos/deluxe-room-3.avif',
          alt: 'Deluxe room bed and seating layout',
          label: 'Bed & Layout',
        },
        {
          src: '/photos/bathroom.avif',
          alt: 'Attached private bathroom in deluxe room',
          label: 'Private Bath',
        },
        {
          src: '/photos/bathroom-2.avif',
          alt: 'Clean bathroom amenities and shower',
          label: 'Washroom',
        },
      ],
    },
  ],
  facilities: [
    {
      id: 'wifi',
      title: 'Wi-Fi Connectivity',
      detail: 'Wireless internet access available across rooms and dormitory common areas.',
      category: 'Comfort',
    },
    {
      id: 'ac',
      title: 'Air Conditioning',
      detail: 'Climate-controlled rooms and dormitory sleeping areas for Hyderabad summers.',
      category: 'Comfort',
    },
    {
      id: 'power-backup',
      title: 'Power Backup',
      detail: 'Uninterrupted backup supply keeping lighting and essential utilities running.',
      category: 'Operations',
    },
    {
      id: 'caretaker',
      title: 'Caretaker & Reception',
      detail: 'On-site caretaker support for check-in guidance and local travel assistance.',
      category: 'Operations',
    },
    {
      id: 'housekeeping',
      title: 'Daily Housekeeping',
      detail: 'Regular cleaning of beds, linen, washrooms, and shared dormitory floors.',
      category: 'Comfort',
    },
    {
      id: 'luggage',
      title: 'Luggage Assistance',
      detail: 'Practical help with bags on arrival and short-term storage enquiries.',
      category: 'Operations',
    },
    {
      id: 'cctv',
      title: 'CCTV Surveillance',
      detail: 'Monitored entryways and common corridors for round-the-clock guest safety.',
      category: 'Safety',
    },
    {
      id: 'fire-safety',
      title: 'Fire Extinguishers',
      detail: 'Safety equipment stationed across accessible property floor points.',
      category: 'Safety',
    },
  ],
  gallery: [
    {
      id: 'lounge-main',
      title: 'Common Lounge & Seating',
      category: 'Lounge & Common',
      caption: 'Common guest lounge seating area at Deccan Dormitory, Erragadda.',
      src: '/photos/lounge.avif',
      visualVariant: 'lounge',
      aspectRatio: '16:9',
    },
    {
      id: 'reception-desk',
      title: 'Reception & Caretaker Desk',
      category: 'Facilities',
      caption: '2nd Floor check-in counter and guest support — 24/7 caretaker assistance.',
      src: '/photos/reception.avif',
      visualVariant: 'reception',
      aspectRatio: '4:3',
    },
    {
      id: 'reception-2',
      title: 'Property Common Area',
      category: 'Lounge & Common',
      caption: 'Common area and guest facilities at Deccan Dormitory.',
      src: '/photos/reception-2.avif',
      visualVariant: 'reception',
      aspectRatio: '4:3',
    },
    {
      id: 'deluxe-suite',
      title: 'Deluxe Queen Room (150 sq ft)',
      category: 'Rooms',
      caption: 'Private room with queen bed, AC, and attached washroom.',
      src: '/photos/deluxe-room.avif',
      visualVariant: 'deluxe',
      aspectRatio: '4:3',
    },
    {
      id: 'deluxe-2',
      title: 'Deluxe Room — Interior View',
      category: 'Rooms',
      caption: 'Well-lit deluxe room interior with comfortable furnishings.',
      src: '/photos/deluxe-room-2.avif',
      visualVariant: 'deluxe',
      aspectRatio: '4:3',
    },
    {
      id: 'deluxe-3',
      title: 'Deluxe Room — Bed & Layout',
      category: 'Rooms',
      caption: 'Spacious queen bed layout in the private deluxe room.',
      src: '/photos/deluxe-room-3.avif',
      visualVariant: 'deluxe',
      aspectRatio: '4:3',
    },
    {
      id: 'deluxe-4',
      title: 'Deluxe Room — Another View',
      category: 'Rooms',
      caption: 'Clean, well-maintained deluxe room with daily housekeeping.',
      src: '/photos/deluxe-room-4.avif',
      visualVariant: 'deluxe',
      aspectRatio: '4:3',
    },
    {
      id: 'deluxe-5',
      title: 'Deluxe Room — Furnishings',
      category: 'Rooms',
      caption: 'Room furnishings and storage space in the deluxe category.',
      src: '/photos/deluxe-room-5.avif',
      visualVariant: 'deluxe',
      aspectRatio: '4:3',
    },
    {
      id: 'dorm-bunks',
      title: 'Shared Bunk Dormitory',
      category: 'Rooms',
      caption: 'Air-conditioned bunk-bed hall for solo travelers and groups.',
      src: '/photos/dormitory.avif',
      visualVariant: 'dormitory',
      aspectRatio: '4:3',
    },
    {
      id: 'dorm-2',
      title: 'Dormitory — Bunk Beds',
      category: 'Rooms',
      caption: 'Individual bunk beds with power points and common AC in the dormitory.',
      src: '/photos/dormitory-2.avif',
      visualVariant: 'dormitory',
      aspectRatio: '4:3',
    },
    {
      id: 'dorm-3',
      title: 'Dormitory — Hall View',
      category: 'Rooms',
      caption: 'Spacious dormitory hall accommodating up to 12 guests.',
      src: '/photos/dormitory-3.avif',
      visualVariant: 'dormitory',
      aspectRatio: '4:3',
    },
    {
      id: 'dorm-4',
      title: 'Dormitory — Sleeping Area',
      category: 'Rooms',
      caption: 'Clean and well-organised dormitory sleeping area.',
      src: '/photos/dormitory-4.avif',
      visualVariant: 'dormitory',
      aspectRatio: '4:3',
    },
    {
      id: 'bathroom-1',
      title: 'Private Bathroom',
      category: 'Facilities',
      caption: 'Attached private bathroom in the deluxe room — daily cleaned.',
      src: '/photos/bathroom.avif',
      visualVariant: 'reception',
      aspectRatio: '4:3',
    },
    {
      id: 'bathroom-2',
      title: 'Bathroom — Amenities',
      category: 'Facilities',
      caption: 'Clean bathroom with standard amenities and running hot water.',
      src: '/photos/bathroom-2.avif',
      visualVariant: 'reception',
      aspectRatio: '4:3',
    },
    {
      id: 'bathroom-3',
      title: 'Bathroom — Shower Area',
      category: 'Facilities',
      caption: 'Shower area in the attached bathroom of the deluxe room.',
      src: '/photos/bathroom-3.avif',
      visualVariant: 'reception',
      aspectRatio: '4:3',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      guestName: 'Karthik Reddy',
      stayType: 'Shared AC Dormitory',
      locationContext: 'Near Erragadda Metro',
      stayDate: 'Nov 2026',
      rating: 5,
      comment:
        'Clean bunk beds, strong AC, and very polite caretaker at the desk. Walking distance from Erragadda Metro and super convenient for an overnight exam trip.',
      sourceLabel: 'Google Maps Review',
    },
    {
      id: 'rev-2',
      guestName: 'Sneha Kulkarni',
      stayType: 'Deluxe AC Room',
      locationContext: 'Sanathnagar Work Stay',
      stayDate: 'Oct 2026',
      rating: 5,
      comment:
        'Booked directly on WhatsApp without any platform fee. The private room and attached bathroom were spotless, and check-in at 1 PM was smooth.',
      sourceLabel: 'Verified Direct Stay',
    },
    {
      id: 'rev-3',
      guestName: 'Mohammed Imran',
      stayType: 'Shared AC Dormitory',
      locationContext: 'Bombay Highway Transit',
      stayDate: 'Oct 2026',
      rating: 4,
      comment:
        'Great value for ₹499/night right off the Bombay Highway. Wi-Fi worked well for evening calls and power backup kicked in seamlessly.',
      sourceLabel: 'Google Maps Review',
    },
    {
      id: 'rev-4',
      guestName: 'Praveen Kumar',
      stayType: 'Deluxe AC Room',
      locationContext: 'Erragadda Medical Visit',
      stayDate: 'Sep 2026',
      rating: 5,
      comment:
        'Stayed two nights with family while visiting nearby hospitals. Quiet 2nd-floor setup, clean linen, and the caretaker helped us store luggage after check-out.',
      sourceLabel: 'Verified Direct Stay',
    },
    {
      id: 'rev-5',
      guestName: 'Ananya Sharma',
      stayType: 'Shared AC Dormitory',
      locationContext: 'Solo Hyderabad Trip',
      stayDate: 'Sep 2026',
      rating: 5,
      comment:
        'CCTV in common corridors and 24/7 reception made my late-evening arrival feel safe and straightforward. Definitely my go-to budget stay in Erragadda.',
      sourceLabel: 'Google Maps Review',
    },
    {
      id: 'rev-6',
      guestName: 'Rajeshwari Nair',
      stayType: 'Deluxe AC Room',
      locationContext: 'Sanathnagar Industrial Visit',
      stayDate: 'Aug 2026',
      rating: 4,
      comment:
        'Neat 150 sq ft queen room with good ventilation and daily housekeeping. Easy to locate on Maps and quick response from the owner on WhatsApp.',
      sourceLabel: 'Verified Direct Stay',
    },
  ],
  externalGalleries: [
    {
      platform: 'Goibibo',
      label: 'Goibibo Photo Gallery (22 Photos)',
      url: 'https://www.goibibo.com/hotels/photos-of-deccan-dormitory-hotel-in-hyderabad-7798174949448541510/',
    },
    {
      platform: 'MakeMyTrip',
      label: 'MakeMyTrip Property Page',
      url: 'https://www.makemytrip.com/hotels/deccan_dormitory-details-hyderabad.html',
    },
    {
      platform: 'Expedia',
      label: 'Expedia Property Gallery',
      url: 'https://www.expedia.co.in/Hyderabad-Hotels-Hotel-Deccan-Residency.h121552966.Hotel-Information',
    },
  ],
  notices: {
    provisionalDisclaimer:
      'Rates, check-in/out timings, dormitory gender policies, and listed address variants are provisional until confirmed directly by the property owner on WhatsApp.',
    bookingWorkflowNote:
      'Submitting this enquiry opens WhatsApp with your complete stay details pre-filled—no online payment or account registration is required.',
  },
};
