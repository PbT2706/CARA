export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlight?: string;
}

export interface ServiceCategory {
  id: 'holiday-styles' | 'specialty-heritage' | 'transport-desk';
  index: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'holiday-styles',
    index: '01',
    title: 'Holiday Styles',
    subtitle: 'Private, unhurried journeys tailored around your travel dates, hotel preferences, and dining comfort.',
    items: [
      {
        id: 'customised-private',
        title: 'Customised Private Holidays',
        description: 'Built from a blank sheet around your exact flight arrivals, pace, and interests—never a rigid bus schedule.',
      },
      {
        id: 'luxury-holidays',
        title: 'Luxury Holidays',
        description: 'Vetted 5-star palaces, private pool villas, boutique eco-lodges, and chauffeur-driven comfort.',
      },
      {
        id: 'domestic-packages',
        title: 'Domestic Holiday Packages',
        description: 'End-to-end curation across iconic regions of India, from Himachal and Kutch to Rajasthan, Kerala, and the North East.',
      },
      {
        id: 'international-packages',
        title: 'International Holiday Packages',
        description: 'Seamless overseas getaways across global destinations with vegetarian, Jain, and family dining care.',
      },
      {
        id: 'family-holidays',
        title: 'Family Holidays',
        description: 'Multi-generational routes balancing heritage, relaxation, and gentle drive times for grandparents and children alike.',
      },
      {
        id: 'honeymoon-packages',
        title: 'Honeymoon Packages',
        description: 'Intimate stays, candlelight lakeside dinners, private transfers, and unhurried island or mountain escapes.',
      },
      {
        id: 'fixed-departure',
        title: 'Fixed Departure Tours',
        description: 'Curated small-group seasonal departures with guaranteed accommodation, experienced tour managers, and transparent pricing.',
      },
    ],
  },
  {
    id: 'specialty-heritage',
    index: '02',
    title: 'Specialty & Heritage Tours',
    subtitle: 'Thoughtfully paced journeys designed with care for cultural depth, spiritual ease, and community warmth.',
    items: [
      {
        id: 'senior-citizen',
        title: 'Senior Citizen Tours',
        description: 'Minimal walking stretches, ground-floor or elevator hotels, step-free transfers, medical readiness, and gentle daily starts.',
      },
      {
        id: 'womens-special',
        title: "Women's Special Tours",
        description: 'Safe, vetted stays, trusted local hosts, artisan encounters, and relaxed camaraderie for solo women and friend circles.',
      },
      {
        id: 'student-group',
        title: 'Student Group Tours',
        description: 'Educational heritage trails, wildlife immersion, and well-supervised logistics for schools and university groups.',
      },
      {
        id: 'pilgrimage-tours',
        title: 'Pilgrimage Tours',
        description: 'Chardham Yatra, 12 Jyotirlinga circuits, and Gujarat temple trails with priority darshan guidance and hygienic sattvic meals.',
      },
      {
        id: 'rann-utsav-booking',
        title: 'Rann Utsav – Tent City Booking',
        description: 'Direct Bhuj-based reservations for official Dhordo Tent City suites, luxury Bhungas, full-moon passes, and Kutch craft tours.',
        highlight: 'Bhuj Home-Turf Specialty',
      },
    ],
  },
  {
    id: 'transport-desk',
    index: '03',
    title: 'Transport, Stays & Travel Desk',
    subtitle: 'Reliable private fleet, handpicked accommodation, and complete travel documentation handled under one roof.',
    items: [
      {
        id: 'hotel-reservations',
        title: 'Hotel Reservations',
        description: 'Personally inspected boutique hotels, heritage havelis, and international resorts with preferred partner rates.',
      },
      {
        id: 'car-rental',
        title: 'Car Rental',
        description: 'Clean, air-conditioned Innova Crysta, Hycross, and luxury sedans with courteous, verified English-speaking chauffeurs.',
      },
      {
        id: 'self-drive',
        title: 'Self-Drive Vehicles',
        description: 'Well-maintained self-drive fleet options with clear documentation and roadside support for independent road trippers.',
      },
      {
        id: 'tempo-urbania',
        title: 'Tempo Traveller & Urbania',
        description: 'Premium Force Urbania and Maharaja-seat Tempo Travellers with high roofs, wide aisles, and generous overseas luggage space.',
        highlight: 'Preferred by NRI Families',
      },
      {
        id: 'air-ticket',
        title: 'Air Ticket Booking',
        description: 'Domestic and international flight coordination aligned smoothly with your road transfers and hotel check-ins.',
      },
      {
        id: 'train-ticket',
        title: 'Train Ticket Assistance',
        description: 'AC First Class, Vande Bharat, and heritage rail booking guidance for scenic Indian journeys.',
      },
      {
        id: 'passport-assistance',
        title: 'Passport Assistance',
        description: 'Dedicated form preparation, appointment scheduling, and renewal guidance for hassle-free travel readiness.',
      },
    ],
  },
];
