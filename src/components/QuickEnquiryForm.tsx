import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface QuickEnquiryFormProps {
  prefillDestination?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

const COUNTRIES = [
  { label: 'United Kingdom (UK)', code: '+44' },
  { label: 'United States (USA)', code: '+1' },
  { label: 'Australia', code: '+61' },
  { label: 'Canada', code: '+1' },
  { label: 'Italy', code: '+39' },
  { label: 'Africa (Kenya / East & South Africa)', code: '+254' },
  { label: 'India', code: '+91' },
  { label: 'Other International', code: '+' },
];

export function QuickEnquiryForm({
  prefillDestination = '',
  compact = false,
}: QuickEnquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [country, setCountry] = useState('United Kingdom (UK)');
  const [countryCode, setCountryCode] = useState('+44');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destinations, setDestinations] = useState(prefillDestination);
  const [travelDates, setTravelDates] = useState('');
  const [adults, setAdults] = useState('2');
  const [kids, setKids] = useState('0');
  const [seniors, setSeniors] = useState('0');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (prefillDestination) {
      setDestinations(prefillDestination);
    }
  }, [prefillDestination]);

  const handleCountryChange = (selectedLabel: string) => {
    setCountry(selectedLabel);
    const match = COUNTRIES.find((c) => c.label === selectedLabel);
    if (match) {
      setCountryCode(match.code);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().length < 6) {
      setError('Please enter your WhatsApp or phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          country,
          phone: `${countryCode} ${phone.trim()}`,
          email: email.trim(),
          destinations: destinations.trim() || 'Bespoke Holiday Consultation',
          travelDates: travelDates.trim() || 'Flexible',
          adults: Number(adults) || 2,
          kids: Number(kids) || 0,
          seniors: Number(seniors) || 0,
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as {
        referenceId?: string;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || 'Unable to submit enquiry. Please try again.');
        return;
      }

      setSubmittedRef(data.referenceId || 'CARA-CONFIRMED');
    } catch {
      setError('Connection issue while sending your enquiry. You can reach us instantly on WhatsApp below.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    const whatsappSummary = `Hello Cara Tours & Travels! I just submitted enquiry ${submittedRef}.\nName: ${fullName}\nCountry: ${country}\nDestinations: ${destinations || 'Custom Holiday'}\nTravel Dates: ${travelDates || 'Flexible'}\nGroup: ${adults} Adults, ${kids} Kids, ${seniors} Seniors\nNotes: ${notes || 'Looking forward to your recommendations.'}`;

    return (
      <div className="rounded-lg border border-[#C59B43]/40 bg-[#FAF7F2] p-6 text-center sm:p-8">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#122334]" aria-hidden="true" />
        <p className="mt-3 text-xs font-semibold text-[#B85D3B]">
          Enquiry Received · Reference {submittedRef}
        </p>
        <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#122334]">
          Thank You, {fullName}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#475569]">
          Our Bhuj travel specialists have received your custom holiday request and will prepare a
          thoughtful itinerary response within 4 business hours.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(whatsappSummary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded bg-[#122334] px-5 py-3 text-xs font-semibold text-white hover:bg-[#1B334B]"
          >
            <MessageCircle className="h-4 w-4 text-[#D8B465]" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setNotes('');
            }}
            className="cursor-pointer rounded border border-[#122334]/25 bg-white px-5 py-3 text-xs font-semibold text-[#122334] hover:border-[#C59B43]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? 'space-y-4' : 'space-y-5'} noValidate>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`eq-name-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
            Full Name *
          </label>
          <input
            id={`eq-name-${compact ? 'm' : 'p'}`}
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Rajesh Patel"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] placeholder:text-[#94A3B8] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor={`eq-country-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
            Country of Residence *
          </label>
          <select
            id={`eq-country-${compact ? 'm' : 'p'}`}
            value={country}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
          >
            {COUNTRIES.map((c) => (
              <option key={c.label} value={c.label}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`eq-phone-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
            WhatsApp / Phone (with Country Code) *
          </label>
          <div className="mt-1.5 flex">
            <input
              type="text"
              inputMode="tel"
              aria-label="Country dialing code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className="min-h-[44px] w-16 rounded-l-lg border border-r-0 border-[#D6CBB8] bg-[#FAF7F2] px-2 py-2.5 text-center text-base font-semibold tabular-nums text-[#122334] focus:border-[#C59B43] focus:outline-none sm:rounded-l sm:text-sm"
            />
            <input
              id={`eq-phone-${compact ? 'm' : 'p'}`}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="7700 900123"
              className="min-h-[44px] w-full rounded-r-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base tabular-nums text-[#122334] placeholder:text-[#94A3B8] focus:border-[#C59B43] focus:outline-none sm:rounded-r sm:text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor={`eq-email-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
            Email Address *
          </label>
          <input
            id={`eq-email-${compact ? 'm' : 'p'}`}
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] placeholder:text-[#94A3B8] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`eq-dest-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
            Preferred Destinations
          </label>
          <input
            id={`eq-dest-${compact ? 'm' : 'p'}`}
            type="text"
            value={destinations}
            onChange={(e) => setDestinations(e.target.value)}
            placeholder="e.g. Kutch Rann Utsav, Rajasthan, Kerala"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] placeholder:text-[#94A3B8] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor={`eq-dates-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
            Preferred Travel Dates / Month
          </label>
          <input
            id={`eq-dates-${compact ? 'm' : 'p'}`}
            type="text"
            value={travelDates}
            onChange={(e) => setTravelDates(e.target.value)}
            placeholder="e.g. Dec 2026 (10 Days) or Flexible"
            className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] placeholder:text-[#94A3B8] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
          />
        </div>
      </div>

      {/* Group Size: Adults / Kids / Seniors */}
      <div>
        <span className="block text-xs font-semibold text-[#122334]">Group Composition</span>
        <div className="mt-1.5 grid grid-cols-3 gap-2.5 sm:gap-3">
          <div>
            <label htmlFor={`eq-adults-${compact ? 'm' : 'p'}`} className="block text-[11px] text-[#64748B]">
              Adults (13+)
            </label>
            <input
              id={`eq-adults-${compact ? 'm' : 'p'}`}
              type="number"
              inputMode="numeric"
              min={1}
              max={40}
              value={adults}
              onChange={(e) => setAdults(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3 py-2 text-base tabular-nums text-[#122334] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor={`eq-kids-${compact ? 'm' : 'p'}`} className="block text-[11px] text-[#64748B]">
              Kids (0–12)
            </label>
            <input
              id={`eq-kids-${compact ? 'm' : 'p'}`}
              type="number"
              inputMode="numeric"
              min={0}
              max={20}
              value={kids}
              onChange={(e) => setKids(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3 py-2 text-base tabular-nums text-[#122334] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor={`eq-seniors-${compact ? 'm' : 'p'}`} className="block text-[11px] text-[#64748B]">
              Seniors (60+)
            </label>
            <input
              id={`eq-seniors-${compact ? 'm' : 'p'}`}
              type="number"
              inputMode="numeric"
              min={0}
              max={20}
              value={seniors}
              onChange={(e) => setSeniors(e.target.value)}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D6CBB8] bg-white px-3 py-2 text-base tabular-nums text-[#122334] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
            />
          </div>
        </div>
      </div>

      <div>
        <label htmlFor={`eq-notes-${compact ? 'm' : 'p'}`} className="block text-xs font-semibold text-[#122334]">
          Custom Notes (Hotel Tier, Jain/Veg Meals, Force Urbania, Mobility Care)
        </label>
        <textarea
          id={`eq-notes-${compact ? 'm' : 'p'}`}
          rows={compact ? 3 : 4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your travel pace, preferred hotel comfort, Jain/vegetarian needs, or airport arrival city..."
          className="mt-1.5 w-full rounded-lg border border-[#D6CBB8] bg-white px-3.5 py-2.5 text-base text-[#122334] placeholder:text-[#94A3B8] focus:border-[#C59B43] focus:outline-none sm:rounded sm:text-sm"
        />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800 sm:rounded">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B85D3B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#9E4B2D] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap sm:w-auto sm:rounded"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{submitting ? 'Sending Request...' : 'Request Bespoke Itinerary'}</span>
        </button>

        <p className="text-center text-xs text-[#64748B] sm:text-left">
          No obligation · Transparent multi-currency quote
        </p>
      </div>
    </form>
  );
}
