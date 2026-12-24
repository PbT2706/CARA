import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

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
    message: 'Thank you. Our Bhuj travel desk has received your enquiry.',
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
