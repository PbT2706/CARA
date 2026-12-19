# Lead capture → Google Sheets, live reviews & analytics

This site's enquiry form and newsletter box post to the Express backend
(`/api/enquiries`, `/api/newsletter`). The backend keeps an in-memory copy and,
when configured, **forwards each lead to a Google Sheet** via a Google Apps
Script Web App. No Google service-account keys or extra npm packages required.

---

## 1. Create the Sheet

1. Create a new Google Sheet, e.g. **"Cara Leads"**.
2. Add two tabs named exactly **`Enquiries`** and **`Newsletter`**.
3. (Optional) Add a header row to each — the script writes headers automatically
   on first run if the sheet is empty.

## 2. Add the Apps Script

In the Sheet: **Extensions → Apps Script**, replace the contents with:

```javascript
// Shared secret — must match SHEETS_SHARED_TOKEN in the server .env ("" = disabled)
const TOKEN = '';

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    if (TOKEN && body.token !== TOKEN) {
      return json({ ok: false, error: 'unauthorized' });
    }

    const sheetName = body.sheet === 'Newsletter' ? 'Newsletter' : 'Enquiries';
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(sheetName) || ss.insertSheet(sheetName);

    const record = body.record || {};
    const keys = Object.keys(record);

    // Write a header row the first time the tab is used.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['receivedAt'].concat(keys));
    }

    const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const row = header.map(function (h) {
      if (h === 'receivedAt') return new Date();
      return record[h] !== undefined ? record[h] : '';
    });
    sheet.appendRow(row);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
```

## 3. Deploy as a Web App

1. **Deploy → New deployment → Web app**.
2. **Execute as:** Me. **Who has access:** Anyone.
3. Copy the **Web app URL** (ends in `/exec`).

## 4. Configure the server

In `.env`:

```
SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/XXXX/exec"
SHEETS_SHARED_TOKEN=""   # set the same value in the script's TOKEN if you want auth
```

Restart the server. Submit a test enquiry — a row should appear in the
`Enquiries` tab within a couple of seconds. If forwarding fails, the visitor
still gets a success response and the lead stays in the in-memory store; the
error is logged server-side.

> **Upgrade path:** the `forwardToSheet()` helper in `server.ts` is the single
> integration point. Swap it for a CRM webhook, Zapier/Make, or a database
> insert later without touching the form UI.

---

## 5. Live Google reviews (optional)

The homepage rating + "Recent Google Customer Reviews" use curated fallback data
until you provide Places API credentials, then switch to live data automatically
(cached 6h). To go live:

1. Google Cloud Console → enable **Places API (New)** → create an API key,
   restricted to the Places API.
2. Find your **Place ID** at https://developers.google.com/maps/documentation/places/web-service/place-id
3. In `.env`:
   ```
   GOOGLE_PLACES_API_KEY="..."
   GOOGLE_PLACE_ID="ChIJ..."
   ```

The Places API returns up to 5 reviews; the average rating and total count are
always live. If the key/Place ID is missing or the call fails, the UI falls back
to the curated reviews in `src/data/socialProof.ts` with no visible error.

---

## 6. Analytics (recommended setup)

No analytics are wired yet. Recommended, in order of effort:

### Option A — Google Analytics 4 (fastest)
1. Create a GA4 property → copy the Measurement ID (`G-XXXXXXX`).
2. Add the gtag snippet to `index.html` `<head>`.
3. Track the key conversions by firing events from the existing handlers:
   - `onOpenEnquiry` (Header/Hero/Packages) → `generate_lead` intent
   - Enquiry submit success in `QuickEnquiryForm` → `enquiry_submitted`
   - WhatsApp link clicks (`buildWhatsAppUrl`) → `whatsapp_click`
   - AI concierge open → `ai_concierge_open`

   A tiny `src/utils/analytics.ts` wrapper keeps `gtag` calls in one place:
   ```ts
   export function track(event: string, params: Record<string, unknown> = {}) {
     (window as any).gtag?.('event', event, params);
   }
   ```
   Then call `track('whatsapp_click')` etc. from the relevant onClick handlers.

### Option B — Plausible / Fathom (privacy-first, cookieless)
Single `<script>` tag; GDPR-friendly for UK/EU NRI traffic (no cookie banner).
Use `window.plausible('EnquirySubmitted')` for custom events. Recommended given
the heavy UK/Europe audience.

### Option C — Google Tag Manager
Only if marketing will manage many tags (Ads, Meta Pixel, remarketing) without
code changes. More setup overhead; overkill for a single-page site today.

**Recommendation:** GA4 (conversion reporting + Google Ads linkage) or Plausible
(privacy + simplicity). Either way, the handful of conversion events above —
enquiry submit, WhatsApp click, AI concierge open, sample-PDF download — are what
actually tell the agency which destinations and CTAs drive bookings.
