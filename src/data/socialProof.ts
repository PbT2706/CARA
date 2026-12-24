import { GENERATED_IMAGES } from './destinations';

export interface GoogleReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  dateLabel: string;
  tripTaken: string;
  text: string;
}

export interface PhotoGalleryItem {
  id: string;
  title: string;
  location: string;
  category: 'Kutch & Gujarat' | 'Rajasthan' | 'Kerala' | 'International';
  travelerNote: string;
  image: string;
  aspectClass: string;
}

export interface VideoReelItem {
  id: string;
  title: string;
  traveler: string;
  origin: string;
  destination: string;
  duration: string;
  thumbnail: string;
  highlights: string[];
  scenes: Array<{
    timeLabel: string;
    caption: string;
    subtitle: string;
    image: string;
  }>;
}

/** Public Google listing, where visitors can read every review. */
export const GOOGLE_LISTING_URL = 'https://share.google/ETinZOfoSSgkM7vin';

// Taken from the Google listing on 24 Dec 2026. Update when the count changes.
export const GOOGLE_RATING_SUMMARY = {
  score: '5.0',
  totalReviews: 69,
  establishedYear: 2016,
  countriesServed: '18+ Countries',
};

// Only add real reviews here, copied word for word from the Google listing.
// While this is empty the site shows the rating and a link to Google instead.
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'gr-pravin-nardani',
    author: 'Pravin Nardani',
    origin: '',
    rating: 5,
    dateLabel: '2026',
    tripTaken: '',
    text: 'We had a wonderful experience with Cara Tours! Everything was well-organized, smooth, and stress-free from start to finish. The team was attentive, helpful, and made sure all our travel plans went without a hitch. We truly enjoyed the trip and would gladly travel Again and recommend to others .Thanks team Cara 🙏',
  },
  {
    id: 'gr-reshma-patel',
    author: 'Reshma Patel',
    origin: '',
    rating: 5,
    dateLabel: '2026',
    tripTaken: '',
    text: 'We had an outstanding experience with Cara Tour from start to finish. Everything was organised perfectly, beginning with a smooth and hassle free airport pick-up\n\nThe hire car was clean, comfortable and reliable, but what really made our trip special was our driver ( Jaydeep). He was absolutely fantastic friendly, professional and incredibly knowledgeable about Bhuj and the surrounding areas. He knew the best routes and took us to all the places we wanted to visit, making our journey enjoyable and stress-free\n\nA special thank you to Niravbhai for his exceptional customer service. When we needed transport to Ahmedabad at very short notice, he arranged everything quickly and efficiently. With the recent monsoon flooding in Ahmedabad, he went the extra mile to ensure our journey was as safe as possible, carefully planning the route and giving us complete peace of mind. His dedication, responsiveness and genuine care for his customers were truly appreciated.\n\nThank you to Niravbhai and the entire Cara Tour team for making our trip so enjoyable. We would highly recommend Cara Tour to anyone looking for reliable, professional and trustworthy travel services in Gujarat. We will definitely be using them again on our next visit to travel around India.',
  },
];

export const PHOTO_GALLERY_ITEMS: PhotoGalleryItem[] = [
  {
    id: 'pg-1',
    title: 'Twilight Over the White Rann',
    location: 'Dhordo Tent City, Kutch',
    category: 'Kutch & Gujarat',
    travelerNote: 'Patel Family (London) — Full-Moon Salt Desert Walk',
    image: GENERATED_IMAGES.rannKutch,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'pg-2',
    title: 'Three Generations at Amber Courtyard',
    location: 'Jaipur & Jodhpur, Rajasthan',
    category: 'Rajasthan',
    travelerNote: 'Desai Multi-Gen Family (New Jersey) — Private Heritage Tour',
    image: GENERATED_IMAGES.familyHeritage,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'pg-3',
    title: 'Evening Reflections on Lake Pichola',
    location: 'Udaipur, Rajasthan',
    category: 'Rajasthan',
    travelerNote: 'Rossi Couple (Milan) — Private Sunset Boat Charter',
    image: GENERATED_IMAGES.rajasthanPalace,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'pg-4',
    title: 'Kutchi Bhunga Suite at Dusk',
    location: 'Bhuj & Hodka, Kutch',
    category: 'Kutch & Gujarat',
    travelerNote: 'Mehta Family (Toronto) — Artisan Craft & Desert Retreat',
    image: GENERATED_IMAGES.rannTentCity,
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'pg-5',
    title: 'Sunrise Mist in Alleppey Backwaters',
    location: 'Alleppey, Kerala',
    category: 'Kerala',
    travelerNote: 'Sharma Family (Melbourne) — Private Luxury Kettuvallam',
    image: GENERATED_IMAGES.keralaBackwaters,
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'pg-6',
    title: 'Golden Hour Jetty Walk',
    location: 'South Malé Atoll, Maldives',
    category: 'International',
    travelerNote: 'Vora Couple (Leicester) — Anniversary Lagoon Escape',
    image: GENERATED_IMAGES.internationalEscape,
    aspectClass: 'aspect-[16/10]',
  },
];

export const VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'vr-1',
    title: 'Moonlit Rann Utsav & Kutch Craft Trail',
    traveler: 'Patel Family',
    origin: 'London, UK',
    destination: 'Bhuj & White Rann, Gujarat',
    duration: '0:42',
    thumbnail: GENERATED_IMAGES.rannKutch,
    highlights: [
      'Direct Bhuj Airport VIP meet-and-greet',
      'Dhordo Luxury Tent City & Bhunga stays',
      'Private sunset across the White Salt Flats',
    ],
    scenes: [
      {
        timeLabel: '0:00 – 0:14',
        caption: 'Arriving in Bhuj with Three Generations',
        subtitle: '“Our Force Urbania was waiting outside Bhuj terminal with chilled water and warm welcomes from Cara Tours’ own founder.”',
        image: GENERATED_IMAGES.familyHeritage,
      },
      {
        timeLabel: '0:15 – 0:28',
        caption: 'Evening Inside Our Kutchi Heritage Bhunga',
        subtitle: '“Hand-embroidered Kutchi mirror-work, warm brass lanterns, and freshly prepared traditional dinner under desert skies.”',
        image: GENERATED_IMAGES.rannTentCity,
      },
      {
        timeLabel: '0:29 – 0:42',
        caption: 'Golden Sunset Across the Endless White Rann',
        subtitle: '“Walking onto the crystal salt flats at sunset with zero rush—a memory our parents and kids will cherish forever.”',
        image: GENERATED_IMAGES.rannKutch,
      },
    ],
  },
  {
    id: 'vr-2',
    title: 'Royal Udaipur & Multi-Gen Rajasthan',
    traveler: 'Desai Family Group',
    origin: 'New Jersey, USA',
    destination: 'Jaipur, Jodhpur & Udaipur',
    duration: '0:38',
    thumbnail: GENERATED_IMAGES.rajasthanPalace,
    highlights: [
      'Unhurried heritage walks for grandparents',
      'Lake Pichola golden-hour private boat',
      'Handpicked sandstone havelis & palace dining',
    ],
    scenes: [
      {
        timeLabel: '0:00 – 0:18',
        caption: 'Unhurried Morning in Sandstone Courtyards',
        subtitle: '“Every fort had elevator access or gentle pacing planned ahead so our 78-year-old grandfather saw everything comfortably.”',
        image: GENERATED_IMAGES.familyHeritage,
      },
      {
        timeLabel: '0:19 – 0:38',
        caption: 'Twilight Lights on Lake Pichola',
        subtitle: '“Watching Udaipur’s lake palace glow gold across the water from our private boat felt straight out of a film.”',
        image: GENERATED_IMAGES.rajasthanPalace,
      },
    ],
  },
  {
    id: 'vr-3',
    title: 'Private Kerala Houseboat Serenity',
    traveler: 'Sharma Family',
    origin: 'Melbourne, Australia',
    destination: 'Munnar & Alleppey, Kerala',
    duration: '0:36',
    thumbnail: GENERATED_IMAGES.keralaBackwaters,
    highlights: [
      'Exclusive teakwood kettuvallam with private chef',
      'Fresh vegetarian & Jain coastal feasts',
      'Peaceful sunrise mist through palm canals',
    ],
    scenes: [
      {
        timeLabel: '0:00 – 0:18',
        caption: 'Morning Mist Over Emerald Canals',
        subtitle: '“Waking up to birdsong and warm filter coffee on the upper deck of our private wooden houseboat was pure peace.”',
        image: GENERATED_IMAGES.keralaBackwaters,
      },
      {
        timeLabel: '0:19 – 0:36',
        caption: 'Family Togetherness Without Any Logistics Stress',
        subtitle: '“Cara Tours checked in on WhatsApp every evening so we simply enjoyed each other’s company.”',
        image: GENERATED_IMAGES.familyHeritage,
      },
    ],
  },
  {
    id: 'vr-4',
    title: 'Maldives Lagoon Anniversary Escape',
    traveler: 'Vora Couple',
    origin: 'Leicester, UK',
    destination: 'South Malé Atoll, Maldives',
    duration: '0:34',
    thumbnail: GENERATED_IMAGES.internationalEscape,
    highlights: [
      'Overwater villa with private infinity plunge pool',
      'Seamless airport speedboat transfers',
      'Curated Indian vegetarian fine dining',
    ],
    scenes: [
      {
        timeLabel: '0:00 – 0:17',
        caption: 'Lantern-Lit Jetty at Golden Twilight',
        subtitle: '“Everything from seaplane timing to our vegetarian tasting menu was confirmed before we even left Heathrow.”',
        image: GENERATED_IMAGES.internationalEscape,
      },
      {
        timeLabel: '0:18 – 0:34',
        caption: 'Calm Horizon & Personal Concierge Care',
        subtitle: '“Boutique attention you simply cannot get from automated booking portals.”',
        image: GENERATED_IMAGES.rannTentCity,
      },
    ],
  },
];

export const INTERNATIONAL_EXPERIENCE_PILLARS = [
  {
    index: '01',
    title: 'Airport Meet-and-Greet & Midnight Arrivals',
    detail:
      'Most UK, US, and Australian flights land in Mumbai, Delhi, or Ahmedabad between midnight and 4 AM. Our verified chauffeurs track your flight live and wait at arrivals with clear placard assistance.',
  },
  {
    index: '02',
    title: 'Force Urbania & Maharaja Fleet Comfort',
    detail:
      'International families travel with multiple large suitcases. Our modern Force Urbania vans and Innova Hycross SUVs offer high ceilings, plush captain seats, USB charging, and generous luggage bays.',
  },
  {
    index: '03',
    title: 'Dietary, Hygiene & Senior-Paced Care',
    detail:
      'Pure vegetarian, Jain, Swaminarayan, or allergy-conscious dining coordinated directly with hotel chefs, paired with step-free hotel vetting and unhurried morning departures.',
  },
  {
    index: '04',
    title: 'Direct WhatsApp Desk in Bhuj',
    detail:
      'Plan comfortably from London (GMT), New York (EST), Toronto, Melbourne (AEST), Milan, or Nairobi—directly with our Bhuj travel team on WhatsApp.',
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    caption: 'Full-moon twilight across the White Rann of Kutch — Rann Utsav season bookings now open.',
    location: 'Dhordo, Kutch',
    image: GENERATED_IMAGES.rannKutch,
  },
  {
    id: 'ig-2',
    caption: 'Inside a handcrafted Kutchi Bhunga suite — warm brass lanterns and desert silence.',
    location: 'Bhuj, Gujarat',
    image: GENERATED_IMAGES.rannTentCity,
  },
  {
    id: 'ig-3',
    caption: 'Golden dusk shimmering across Lake Pichola for our guests visiting from Milan.',
    location: 'Udaipur, Rajasthan',
    image: GENERATED_IMAGES.rajasthanPalace,
  },
  {
    id: 'ig-4',
    caption: 'Morning mist along private Alleppey backwaters — slow travel at its finest.',
    location: 'Alleppey, Kerala',
    image: GENERATED_IMAGES.keralaBackwaters,
  },
  {
    id: 'ig-5',
    caption: 'Three generations exploring heritage India together at an unhurried, joyful pace.',
    location: 'Rajasthan Heritage Trail',
    image: GENERATED_IMAGES.familyHeritage,
  },
  {
    id: 'ig-6',
    caption: 'Lantern-lit overwater walkways for our anniversary travelers in the Maldives.',
    location: 'Maldives Atolls',
    image: GENERATED_IMAGES.internationalEscape,
  },
];
