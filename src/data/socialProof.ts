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

export interface TravelerTestimonial {
  id: string;
  familyName: string;
  origin: string;
  tripTitle: string;
  groupSummary: string;
  quote: string;
  outcome: string;
  category: 'Family' | 'Senior-Friendly' | 'International Visitor' | 'Luxury Couple';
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

export const GOOGLE_RATING_SUMMARY = {
  score: '4.9',
  totalReviews: 342,
  establishedYear: 2016,
  countriesServed: '18+ Countries',
};

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: 'gr-1',
    author: 'Rajesh & Meena Patel',
    origin: 'London, UK',
    rating: 5,
    dateLabel: '2 weeks ago',
    tripTaken: 'Gujarat, Kutch Rann Utsav & Udaipur (11 Days)',
    text: 'Planning an India trip from London for my 76-year-old parents felt daunting until we spoke with Cara Tours in Bhuj. They arranged a spotless Force Urbania, ground-floor rooms everywhere, and met us personally at Bhuj airport. Zero stress from start to finish.',
  },
  {
    id: 'gr-2',
    author: 'Ananya Sharma',
    origin: 'Melbourne, Australia',
    rating: 5,
    dateLabel: '1 month ago',
    tripTaken: 'Kerala Backwaters & Munnar Family Holiday',
    text: 'Transparent pricing in AUD with no hidden surprises. Our private houseboat in Alleppey had fresh Jain meals prepared for my grandmother and our chauffeur felt like family. We were checked on daily via WhatsApp.',
  },
  {
    id: 'gr-3',
    author: 'Marco & Giulia Rossi',
    origin: 'Milan, Italy',
    rating: 5,
    dateLabel: '1 month ago',
    tripTaken: 'Bespoke Kutch Artisan Trail & Rajasthan Palaces',
    text: 'As first-time European travelers to Gujarat and Rajasthan, we wanted authentic craft studios rather than tourist traps. Cara Tours opened doors to master Rogan artists in Nirona and serene palace havelis we would never have found alone.',
  },
  {
    id: 'gr-4',
    author: 'Kiran Desai',
    origin: 'New Jersey, USA',
    rating: 5,
    dateLabel: '2 months ago',
    tripTaken: '12-Person Multi-Generational Rajasthan & Kutch Tour',
    text: 'Three generations aged 6 to 78 traveled together effortlessly. The Maharaja Tempo Traveller and Force Urbania handled all our overseas suitcases easily, and our Bhuj coordinator responded at 2 AM EST whenever we had a flight query.',
  },
  {
    id: 'gr-5',
    author: 'Nisha Mehta',
    origin: 'Toronto, Canada',
    rating: 5,
    dateLabel: '3 months ago',
    tripTaken: 'Dubai & Maldives Luxury Anniversary Escape',
    text: 'We booked both our parents’ Kutch heritage visit and our Maldives overwater villa through Cara Tours & Travels. Both itineraries ran like clockwork with genuine warmth.',
  },
  {
    id: 'gr-6',
    author: 'Devendra Shah',
    origin: 'Nairobi, Kenya',
    rating: 5,
    dateLabel: '3 months ago',
    tripTaken: 'Chardham Yatra (Senior Citizen Private Package)',
    text: 'My parents fulfilled their lifelong dream of visiting Chardham safely and comfortably. Helicopter transfers for Kedarnath and gentle acclimatisation stops made every day peaceful.',
  },
];

export const CUSTOMER_TESTIMONIALS: TravelerTestimonial[] = [
  {
    id: 'tm-1',
    familyName: 'Patel Family',
    origin: 'London, UK',
    tripTitle: 'White Rann Full Moon & Royal Udaipur',
    groupSummary: '6 Guests · 3 Generations (Ages 9 to 77)',
    quote:
      'Every hotel had elevators or courtyard suites ready before we arrived. Having Cara Tours’ own team right in Bhuj meant our Rann Utsav Tent City permits and private sunrise salt-desert visits happened without a single queue.',
    outcome: '11-day private Force Urbania circuit across Gujarat & Udaipur with zero rushed mornings.',
    category: 'Family',
  },
  {
    id: 'tm-2',
    familyName: 'Sharma Family',
    origin: 'Melbourne, Australia',
    tripTitle: 'Kerala Houseboats & Munnar Wellness Retreat',
    groupSummary: '5 Guests · Parents, Grandparents & Teenager',
    quote:
      'What sets Cara apart is how thoughtfully they listen before suggesting anything. They redesigned our route twice until drive times stayed under four hours a day so our parents felt refreshed every evening.',
    outcome: '7-day private Kerala itinerary with tailored vegetarian & Ayurveda hospitality.',
    category: 'Senior-Friendly',
  },
  {
    id: 'tm-3',
    familyName: 'Mehta Family',
    origin: 'Toronto, Canada',
    tripTitle: 'Kutch Heritage Homecoming & Gir Wildlife',
    groupSummary: '8 Guests · Extended NRI Family Reunion',
    quote:
      'Returning to our ancestral Kutch roots with Canadian-born kids was deeply emotional. Cara Tours balanced village heritage visits with boutique resorts so our teenagers loved every minute as much as our elders.',
    outcome: 'Custom Bhuj homecoming paired with Dhordo luxury Bhungas and Sasan Gir safari.',
    category: 'Family',
  },
  {
    id: 'tm-4',
    familyName: 'Rossi Couple',
    origin: 'Milan, Italy',
    tripTitle: 'Gujarat Textiles, Heritage Stepwells & Jaipur',
    groupSummary: '2 Guests · Private Cultural & Luxury Holiday',
    quote:
      'Immaculate chauffeur, English-speaking historians, and warm personal check-ins every evening. India felt effortless, intimate, and deeply authentic.',
    outcome: '12-day boutique heritage journey from Ahmedabad & Bhuj to Jodhpur and Jaipur.',
    category: 'International Visitor',
  },
  {
    id: 'tm-5',
    familyName: 'Desai Group',
    origin: 'New Jersey, USA',
    tripTitle: 'Golden Rajasthan Palaces & Dubai Stopover',
    groupSummary: '10 Guests · Two Families Traveling Together',
    quote:
      'Transparent multi-currency invoicing, seamless airport pickups at midnight, and clean luxury vehicles with plenty of luggage room. We have already referred three families from New Jersey.',
    outcome: '14-day India + Dubai twin-centre holiday coordinated across EST & IST.',
    category: 'International Visitor',
  },
  {
    id: 'tm-6',
    familyName: 'Vora Couple',
    origin: 'Leicester, UK',
    tripTitle: 'Maldives Overwater Sanctuary & Kerala Backwaters',
    groupSummary: '2 Guests · 25th Wedding Anniversary',
    quote:
      'From arranging our private candlelit jetty dinner in the Maldives to verifying vegetarian fine-dining options at every stop, Cara Tours handled every detail with quiet grace.',
    outcome: '10-day twin coastal luxury celebration with seamless international connections.',
    category: 'Luxury Couple',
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
    title: '24/7 WhatsApp Desk Across Time Zones',
    detail:
      'Plan comfortably from London (GMT), New York (EST), Toronto, Melbourne (AEST), Milan, or Nairobi—with one dedicated Bhuj travel advisor answering directly, never a call-center queue.',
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
