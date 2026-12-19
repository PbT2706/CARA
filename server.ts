import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '1mb' }));

// ---------------------------------------------------------------------------
// Google Sheets forwarding (via a Google Apps Script Web App)
// Set SHEETS_WEBHOOK_URL to the deployed Apps Script /exec URL. Each enquiry
// or newsletter signup is appended as a row. Forwarding is best-effort and
// never blocks the visitor response — the in-memory store below is the backup.
// See docs/google-sheets-setup.md for the Apps Script and deployment steps.
// ---------------------------------------------------------------------------
async function forwardToSheet(
  sheet: 'Enquiries' | 'Newsletter',
  record: Record<string, unknown>,
): Promise<void> {
  const url = process.env.SHEETS_WEBHOOK_URL;
  if (!url) return;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sheet,
        token: process.env.SHEETS_SHARED_TOKEN || '',
        record,
      }),
      signal: controller.signal,
    });
    clearTimeout(timeout);
    if (!res.ok) {
      console.error(`Google Sheets forward failed (${sheet}): HTTP ${res.status}`);
    }
  } catch (err) {
    console.error(`Google Sheets forward error (${sheet}):`, err);
  }
}

// Initialize server-side Gemini client with required telemetry header
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const TRAVEL_ASSISTANT_SYSTEM_PROMPT = `You are the Senior Travel Concierge for Cara Tours & Travels ("Crafting Extraordinary Journeys."), an established boutique travel agency founded in 2016 in Bhuj, Kutch, Gujarat, India.

Your primary clientele are NRIs (Non-Resident Indians) and international travelers from the UK, USA, Australia, Canada, Italy, Africa, and worldwide.

Key facts about Cara Tours & Travels:
- Founded in 2016 in Bhuj, Kutch, Gujarat.
- Special Holiday Experiences: Rann Utsav – Kutch (2–5 Nights, Dhordo Tent City, White Desert, cultural performances & Gujarati hospitality), Cordelia Cruises (3–7 Nights), Char Dham Yatra (10–12+ Nights), and 12 Jyotirlinga Tour (customised duration).
- Car Rental & Luxury Vehicles: Car Rental / Car Hire (Sedan, Premium SUVs, Innova / Innova Crysta, local/outstation & airport transfers), Luxury Tempo Travellers (Maharaja 1x1 seating & group travel), Luxury Vans (Force Urbania), and Self-Drive Car Rental (Sedan, SUV, Bhuj City Rental).
- Domestic India destinations: Himachal Pradesh, Kerala, Rajasthan, Gujarat, Sikkim & Darjeeling, North East India, Uttarakhand, Andaman Islands, Lakshadweep, Maharashtra, Goa, Karnataka, Tamil Nadu, Andhra Pradesh, Madhya Pradesh, Uttar Pradesh, Odisha, Chhattisgarh, West Bengal.
- Asia & South East Asia destinations: Thailand, Singapore, Malaysia, Singapore & Malaysia, Bali (Indonesia), Vietnam, Cambodia, Laos, Philippines, Sri Lanka, Nepal, Bhutan, Maldives, Hong Kong & Macau, Japan, South Korea.
- Middle East destinations: Dubai (UAE), Abu Dhabi (UAE), Dubai & Abu Dhabi, Oman, Jordan.
- Africa destinations: Mauritius, Seychelles, South Africa, Kenya, Tanzania & Zanzibar, Egypt, Morocco, Zanzibar.
- Australia & New Zealand destinations: Australia, New Zealand, Australia & New Zealand, Fiji.
- 19 end-to-end services including Customised Private Holidays, Luxury Holidays, Senior Citizen Tours, Women's Special Tours, Pilgrimage Tours, Force Urbania & Tempo Traveller private luxury fleet, vetted 4-star/5-star/heritage palace hotels, air/train/passport assistance, and 24/7 WhatsApp concierge across GMT, EST, AEST, and IST.

Guidelines for your responses:
1. Be warm, refined, concise, and practical (under 140 words per reply). Never sound robotic or salesy.
2. When a traveler shares a destination, travel style, or group type (e.g., seniors, multi-generational family, honeymoon, women's group), recommend 2 specific tailored itinerary ideas from Cara Tours & Travels' portfolio with ideal duration, vehicle/pacing advice (e.g., Force Urbania for multi-gen families, gentle pacing for seniors), and best travel months.
3. If they haven't mentioned their destination, travel style, or group composition yet, gently ask at most 2 short clarifying questions so you can tailor the recommendation.
4. Always mention that our Bhuj travel desk can craft a 100% customised itinerary and invite them to hand off to WhatsApp or the Plan Custom Trip form when ready.`;

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

// POST /api/travel-assistant — Gemini-powered concierge
app.post('/api/travel-assistant', async (req, res) => {
  try {
    const body = req.body as {
      messages?: ChatMessage[];
    };

    const messages = Array.isArray(body?.messages) ? body.messages : [];

    if (messages.length === 0) {
      res.status(400).json({ error: 'Please provide a message to start the conversation.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'The AI Travel Concierge is currently unavailable. Please connect directly with our Bhuj travel specialists on WhatsApp.',
      });
      return;
    }

    const conversationTranscript = messages
      .slice(-10)
      .map((m) => `${m.role === 'user' ? 'Traveler' : 'Cara Concierge'}: ${String(m.content).slice(0, 1000)}`)
      .join('\n');

    const prompt = `Conversation so far:\n${conversationTranscript}\n\nRespond as Cara Concierge to the latest message.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: TRAVEL_ASSISTANT_SYSTEM_PROMPT,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({
        error: 'Unable to generate a travel recommendation right now. Please try again or reach us on WhatsApp.',
      });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    console.error('Gemini travel assistant error:', err);
    const status = typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: number }).status)
      : 500;
    const message =
      status === 429
        ? 'Our AI Concierge is experiencing high demand. Please retry shortly or message our Bhuj desk on WhatsApp.'
        : 'Unable to reach the AI Travel Concierge right now. Please connect with our team via WhatsApp or the enquiry form.';
    res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
});

// In-memory store for session enquiries & newsletter signups (clean hook ready for CRM/DB integration)
const enquiriesStore: Array<Record<string, unknown>> = [];
const newsletterStore: Array<{ email: string; subscribedAt: string }> = [];

app.post('/api/enquiries', (req, res) => {
  const {
    fullName,
    country,
    phone,
    email,
    destinations,
    travelDates,
    adults,
    kids,
    seniors,
    notes,
  } = req.body ?? {};

  if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (!phone || typeof phone !== 'string' || phone.trim().length < 6) {
    res.status(400).json({ error: 'Please enter a valid WhatsApp or phone number.' });
    return;
  }

  const referenceId = `CARA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const record = {
    referenceId,
    fullName: fullName.trim(),
    country: String(country || 'United Kingdom'),
    phone: phone.trim(),
    email: email.trim(),
    destinations: String(destinations || 'Custom Holiday'),
    travelDates: String(travelDates || 'Flexible'),
    adults: Number(adults) || 2,
    kids: Number(kids) || 0,
    seniors: Number(seniors) || 0,
    notes: String(notes || '').slice(0, 2000),
    createdAt: new Date().toISOString(),
  };

  enquiriesStore.push(record);
  void forwardToSheet('Enquiries', record);
  res.status(201).json({
    success: true,
    referenceId,
    message: 'Thank you. Our Bhuj travel desk will respond within 4 business hours.',
  });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body ?? {};
  if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }

  const normalized = email.trim().toLowerCase();
  if (!newsletterStore.some((item) => item.email === normalized)) {
    const record = { email: normalized, subscribedAt: new Date().toISOString() };
    newsletterStore.push(record);
    void forwardToSheet('Newsletter', record);
  }

  res.status(201).json({
    success: true,
    message: 'You are subscribed to Cara Tours & Travels seasonal dispatches.',
  });
});

// ---------------------------------------------------------------------------
// GET /api/google-reviews — live rating + recent reviews from Google Places.
// Configure GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID to go live; without them
// the endpoint returns 503 and the client falls back to curated review data.
// Cached in-memory for 6h to stay well within Places API quota.
// ---------------------------------------------------------------------------
interface NormalizedReview {
  id: string;
  author: string;
  origin: string;
  rating: number;
  dateLabel: string;
  tripTaken: string;
  text: string;
}
interface ReviewsPayload {
  score: string;
  totalReviews: number;
  reviews: NormalizedReview[];
}

const REVIEWS_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
let reviewsCache: { data: ReviewsPayload; fetchedAt: number } | null = null;

app.get('/api/google-reviews', async (_req, res) => {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    res.status(503).json({ error: 'Live Google reviews are not configured.' });
    return;
  }

  if (reviewsCache && Date.now() - reviewsCache.fetchedAt < REVIEWS_CACHE_TTL_MS) {
    res.json(reviewsCache.data);
    return;
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews',
        },
      },
    );

    if (!response.ok) {
      console.error('Places API error:', response.status, await response.text());
      res.status(502).json({ error: 'Unable to fetch Google reviews right now.' });
      return;
    }

    const data = (await response.json()) as {
      rating?: number;
      userRatingCount?: number;
      reviews?: Array<{
        rating?: number;
        text?: { text?: string };
        originalText?: { text?: string };
        relativePublishTimeDescription?: string;
        authorAttribution?: { displayName?: string };
      }>;
    };

    const payload: ReviewsPayload = {
      score: (data.rating ?? 0).toFixed(1),
      totalReviews: data.userRatingCount ?? 0,
      reviews: (data.reviews ?? [])
        .filter((r) => (r.text?.text || r.originalText?.text))
        .map((r, idx) => ({
          id: `gpr-${idx}`,
          author: r.authorAttribution?.displayName || 'Google Traveler',
          origin: '',
          rating: r.rating ?? 5,
          dateLabel: r.relativePublishTimeDescription || '',
          tripTaken: '',
          text: (r.text?.text || r.originalText?.text || '').slice(0, 600),
        })),
    };

    reviewsCache = { data: payload, fetchedAt: Date.now() };
    res.json(payload);
  } catch (err) {
    console.error('Google reviews fetch error:', err);
    res.status(502).json({ error: 'Unable to fetch Google reviews right now.' });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'cara-tours-and-travels' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Cara Tours & Travels server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
