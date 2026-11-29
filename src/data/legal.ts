export type LegalDocKey =
  | 'privacy-policy'
  | 'cookie-policy'
  | 'terms-and-conditions'
  | 'booking-conditions'
  | 'cancellation-policy'
  | 'refund-policy'
  | 'payment-terms'
  | 'disclaimer';

export interface LegalDocument {
  key: LegalDocKey;
  title: string;
  lastUpdated: string;
  summary: string;
  sections: Array<{
    heading: string;
    body: string[];
  }>;
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    key: 'privacy-policy',
    title: 'Privacy Policy',
    lastUpdated: 'November 2026',
    summary: 'How Cara Tours & Travels (Bhuj, Kutch, Gujarat) collects, safeguards, and uses personal travel details shared by international and domestic guests.',
    sections: [
      {
        heading: '1. Information We Collect',
        body: [
          'When you submit a trip enquiry, book a holiday package, or subscribe to seasonal dispatches, we collect only the details required to arrange your travel: full name, country of residence, email address, phone/WhatsApp number, passenger age groups, dietary/accessibility notes, and passport/ID details when required by airlines, hotels, or Rann of Kutch border permits.',
        ],
      },
      {
        heading: '2. How We Use Your Data',
        body: [
          'Your personal data is used strictly to prepare customised itineraries, reserve hotels, flights, private vehicles (such as Force Urbania or Tempo Traveller), obtain statutory permits (including White Rann & Inner Line Permits), and provide 24/7 on-trip WhatsApp concierge assistance.',
          'We never sell, rent, or trade traveler data to third-party marketing lists.',
        ],
      },
      {
        heading: '3. International Data Care & Third-Party Partners',
        body: [
          'Because we serve families residing in the UK, USA, Australia, Canada, Italy, Africa, and India, we share essential booking fields solely with vetted accommodation partners, airlines, transport operators, and permit authorities necessary to fulfill your confirmed itinerary.',
          'Our website integrates interactive Google Maps features subject to the Google Privacy Policy (https://policies.google.com/privacy).',
        ],
      },
      {
        heading: '4. Data Retention & Deletion Requests',
        body: [
          'You may request access, correction, or deletion of your enquiry records at any time by emailing hello@caratours.in with the subject line "Privacy Request". Statutory tax and invoicing records are retained as required under Indian law.',
        ],
      },
    ],
  },
  {
    key: 'cookie-policy',
    title: 'Cookie Policy',
    lastUpdated: 'November 2026',
    summary: 'Information on essential browser storage and cookies used to remember your currency display and enhance website speed.',
    sections: [
      {
        heading: '1. What Cookies We Use',
        body: [
          'Essential Preference Storage: Remembers your chosen display currency (GBP, USD, AUD, CAD, EUR, or INR) and selected package filters during your browsing session.',
          'Interactive Map Services: Google Maps components may set standard functional cookies required to render interactive tiles and location pins smoothly.',
        ],
      },
      {
        heading: '2. Managing Preferences',
        body: [
          'You can clear or restrict cookies at any time through your browser settings. Disabling essential cookies will not prevent you from contacting our Bhuj travel desk via email or WhatsApp.',
        ],
      },
    ],
  },
  {
    key: 'terms-and-conditions',
    title: 'Terms & Conditions',
    lastUpdated: 'November 2026',
    summary: 'General terms governing use of the Cara Tours & Travels website, sample itineraries, currency estimates, and travel advisory services.',
    sections: [
      {
        heading: '1. About Cara Tours & Travels',
        body: [
          'Cara Tours & Travels is an established travel agency headquartered in Bhuj, Kutch, Gujarat, India (founded in 2016). All quotations, sample itineraries, and custom holiday proposals are prepared in good faith based on prevailing hotel, transport, and government permit tariffs.',
        ],
      },
      {
        heading: '2. Multi-Currency Indicative Pricing',
        body: [
          'Prices displayed in GBP (£), USD ($), AUD (A$), CAD (C$), and EUR (€) are indicative conversions calculated from base INR package rates for the convenience of international travelers. Final confirmed quotes are locked in writing on your formal Booking Confirmation.',
        ],
      },
      {
        heading: '3. Google Maps Integration',
        body: [
          'This website integrates Google Maps Platform features to display our Bhuj office location. By using the interactive map, you agree to be bound by the Google Maps/Google Earth Additional Terms of Service (https://maps.google.com/help/terms_maps/) and Google Privacy Policy.',
        ],
      },
      {
        heading: '4. Governing Jurisdiction',
        body: [
          'All bookings and contractual agreements with Cara Tours & Travels are governed by the laws of India, with exclusive jurisdiction in the courts of Bhuj, Kutch, Gujarat.',
        ],
      },
    ],
  },
  {
    key: 'booking-conditions',
    title: 'Booking Conditions',
    lastUpdated: 'November 2026',
    summary: 'How reservations are confirmed, hotel/vehicle standards, permit documentation, and guest responsibilities for India & international trips.',
    sections: [
      {
        heading: '1. Confirmation of Reservations',
        body: [
          'A booking is considered confirmed only upon receipt of the agreed advance deposit and written confirmation voucher from Cara Tours & Travels detailing exact hotel categories, meal plans, vehicle type, and day-by-day inclusions.',
        ],
      },
      {
        heading: '2. Passports, Visas & Permits',
        body: [
          'Overseas travelers are responsible for ensuring passports carry at least 6 months validity from return date and holding valid Indian e-Visas, OCI cards, or destination entry visas. Our travel desk assists with White Rann permits, Inner Line Permits (Ladakh, Sikkim, Arunachal), and visa checklist guidance.',
        ],
      },
      {
        heading: '3. Senior & Special Assistance Notes',
        body: [
          'Please inform us during itinerary design of any mobility needs, dietary preferences (Jain, pure vegetarian, gluten-free, allergy care), or medical conditions so we can select suitable rooms, vehicle seating, and gentle sightseeing schedules.',
        ],
      },
    ],
  },
  {
    key: 'cancellation-policy',
    title: 'Cancellation Policy',
    lastUpdated: 'November 2026',
    summary: 'Transparent cancellation windows and supplier pass-through rules for customised India, Rann Utsav, and international holidays.',
    sections: [
      {
        heading: '1. Standard Land Package Cancellation Windows',
        body: [
          'More than 30 days prior to departure: 15% of total package cost (or actual non-refundable hotel/airline deposit, whichever is higher).',
          '15 to 29 days prior to departure: 50% of total package cost.',
          '7 to 14 days prior to departure: 75% of total package cost.',
          'Less than 7 days prior to departure or No-Show: 100% cancellation charge.',
        ],
      },
      {
        heading: '2. Peak Season & Rann Utsav Full-Moon Dates',
        body: [
          'Bookings for Rann Utsav Tent City (especially Full Moon dates, Diwali, and December 20 – January 5 peak weeks), Chardham helicopter seats, and luxury palace hotels follow strict supplier cancellation policies disclosed in writing before you pay.',
        ],
      },
      {
        heading: '3. How to Cancel or Reschedule',
        body: [
          'All cancellation or date-amendment requests must be sent in writing via email from the primary traveler. Wherever suppliers allow credit notes or date shifts, our Bhuj desk actively advocates to minimize fees.',
        ],
      },
    ],
  },
  {
    key: 'refund-policy',
    title: 'Refund Policy',
    lastUpdated: 'November 2026',
    summary: 'Processing timelines and bank/international remittance procedures for approved travel refunds.',
    sections: [
      {
        heading: '1. Refund Timelines',
        body: [
          'Approved refunds for cancelled bookings are processed within 10 to 14 working days after receiving confirmed refund settlement from the respective hotels, airlines, or overseas ground partners.',
        ],
      },
      {
        heading: '2. Mode of Refund & Currency Variations',
        body: [
          'Refunds are credited back to the original payment source (international wire transfer, card, or Indian bank account). For cross-border refunds, prevailing bank exchange rates and intermediary wire charges apply as levied by banking institutions.',
        ],
      },
      {
        heading: '3. Unused Services',
        body: [
          'No partial refunds can be issued for unused hotel nights, skipped sightseeing excursions, or missed transfers after a journey has commenced, except where formally waived by the service supplier.',
        ],
      },
    ],
  },
  {
    key: 'payment-terms',
    title: 'Payment Terms',
    lastUpdated: 'November 2026',
    summary: 'Clear staged payment milestones and international remittance options designed for NRI and global families.',
    sections: [
      {
        heading: '1. Milestone Schedule',
        body: [
          'Initial Booking Deposit: 30% of the land package value (plus 100% of instant-issue airfares or Rann Utsav Tent City reservation charges) to lock rooms and private vehicles.',
          'Balance Payment: Remaining 70% payable 21 days prior to trip commencement (30 days prior for peak winter and international holidays).',
        ],
      },
      {
        heading: '2. Accepted Payment Methods',
        body: [
          'We accept SWIFT / International Wire Transfers (GBP, USD, AUD, CAD, EUR), Wise / Remitly bank transfers, Indian NEFT/RTGS/UPI transfers, and major international debit/credit cards (applicable payment gateway charges disclosed transparently upfront).',
        ],
      },
      {
        heading: '3. Tax Compliance (GST / TCS)',
        body: [
          'All Indian invoices include applicable Goods & Services Tax (GST). International package remittances by Indian tax residents follow prevailing Reserve Bank of India & TCS guidelines where applicable.',
        ],
      },
    ],
  },
  {
    key: 'disclaimer',
    title: 'Disclaimer',
    lastUpdated: 'November 2026',
    summary: 'Important notice regarding third-party suppliers, weather/force majeure events, and editorial travel photography.',
    sections: [
      {
        heading: '1. Role as Travel Arranger',
        body: [
          'Cara Tours & Travels acts as an independent curator and facilitator between travelers and independent airlines, hotels, cruise operators, Tent City authorities, and transport providers. While we rigorously vet every partner, we are not liable for delays, weather disruptions, airline schedule changes, or force majeure events beyond our direct operational control.',
        ],
      },
      {
        heading: '2. Travel Insurance Recommendation',
        body: [
          'We strongly recommend that all NRI and international travelers purchase comprehensive travel and medical insurance in their country of residence prior to departure, covering trip interruption, baggage, high-altitude travel (Ladakh/Chardham), and emergency medical evacuation.',
        ],
      },
      {
        heading: '3. Itinerary Accuracy',
        body: [
          'Sample itineraries and downloadable PDFs provide representative day-by-day routing. Exact monument timings, full-moon dates, safari slots, and flight connections are finalized in your confirmed bespoke travel dossier.',
        ],
      },
    ],
  },
];
