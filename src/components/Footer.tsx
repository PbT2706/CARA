import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { LEGAL_DOCUMENTS, LegalDocKey } from '../data/legal';
import { INSTAGRAM_POSTS } from '../data/socialProof';
import {
  buildWhatsAppUrl,
  FACEBOOK_NAME,
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  OFFICE_ADDRESS,
  OFFICE_EMAIL,
  OFFICE_PHONE_DISPLAY,
  WHATSAPP_NUMBERS,
} from '../utils/whatsapp';
import { PackageRegion } from '../data/destinations';

interface FooterProps {
  onOpenLegal: (key: LegalDocKey) => void;
  onOpenPhotoCredits: () => void;
  onNavigateRegion: (region: PackageRegion) => void;
  onOpenEnquiry: (prefillDestination?: string) => void;
}

export function Footer({
  onOpenLegal,
  onOpenPhotoCredits,
  onNavigateRegion,
  onOpenEnquiry,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setFeedback('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json()) as { message?: string; error?: string };
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Could not complete subscription. Please try again.');
        return;
      }
      setStatus('success');
      setFeedback(data.message || 'Subscribed to seasonal dispatches.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Connection issue. Please try again shortly.');
    }
  };

  return (
    <div className="border-t border-[#E6DDD0]">
      {/* Instagram Preview Strip */}
      <section className="bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold text-[#B85D3B]">
                Follow Our Journeys · Instagram &amp; Facebook
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#122334] sm:text-3xl">
                @{INSTAGRAM_HANDLE}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#122334]/20 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#122334] transition-colors hover:border-[#C59B43]"
              >
                <Instagram className="h-4 w-4 text-[#B85D3B]" />
                <span>Instagram · @{INSTAGRAM_HANDLE}</span>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-[#122334]/20 bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#122334] transition-colors hover:border-[#C59B43]"
              >
                <Facebook className="h-4 w-4 text-[#122334]" />
                <span>Facebook · {FACEBOOK_NAME}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_POSTS.map((post) => (
              <a
                key={post.id}
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-lg bg-[#122334]"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0C1824]/85 via-[#0C1824]/25 to-transparent p-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <p className="text-[10px] font-semibold text-[#D8B465]">{post.location}</p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#FAF7F2]">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-Footer Newsletter Bar */}
      <section className="border-t border-[#E6DDD0] bg-[#F2ECE1] py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-[#B85D3B]">Seasonal Travel Dispatches</p>
            <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#122334]">
              Rann Utsav Full-Moon Alerts &amp; NRI India Holiday Guides
            </h2>
            <p className="mt-1.5 text-sm text-[#475569]">
              Receive early Tent City booking windows, winter family travel guides, and curated
              international escapes—sent thoughtfully, never spam.
            </p>
          </div>

          <div className="w-full max-w-md">
            {status === 'success' ? (
              <div className="flex items-center gap-2.5 rounded-lg border border-[#C59B43]/50 bg-white px-4 py-3.5 text-sm font-medium text-[#122334]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B85D3B]" />
                <span>{feedback}</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5 sm:flex-row" noValidate>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address for seasonal travel alerts
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="min-h-[48px] w-full flex-1 rounded-lg border border-[#D6CBB8] bg-white px-4 py-3 text-base text-[#122334] placeholder:text-[#64748B] focus:border-[#C59B43] focus:outline-none sm:min-h-[44px] sm:rounded sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#122334] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B334B] disabled:opacity-60 whitespace-nowrap sm:min-h-[44px] sm:rounded"
                >
                  <span>{status === 'submitting' ? 'Subscribing...' : 'Subscribe'}</span>
                  <ArrowRight className="h-4 w-4 text-[#D8B465]" />
                </button>
              </form>
            )}
            {status === 'error' && feedback && (
              <p role="alert" className="mt-2 text-xs font-medium text-red-700">
                {feedback}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Main Editorial Footer — pb-20 on mobile clears the thumb action bar */}
      <footer className="bg-[#0C1824] pb-20 text-[#FAF7F2] md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Summary */}
            <div className="lg:col-span-4">
              <p className="font-editorial text-2xl font-semibold text-[#FAF7F2]">
                Cara Tours &amp; Travels
              </p>
              <p className="mt-1 text-xs font-medium text-[#D8B465]">
                Crafting Extraordinary Journeys.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF7F2]/75">
                Founded in 2016 in Bhuj, Kutch, Gujarat. Designing personal, comfortable, and
                memorable Indian &amp; international holidays for NRI families and discerning global
                travelers from the UK, USA, Australia, Canada, Italy, Africa, and beyond.
              </p>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Cara_Tours_and_Travels"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#FAF7F2]/20 text-[#FAF7F2]/85 transition-colors hover:border-[#D8B465] hover:text-[#D8B465] sm:h-10 sm:w-10 sm:rounded"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Cara Tours"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#FAF7F2]/20 text-[#FAF7F2]/85 transition-colors hover:border-[#D8B465] hover:text-[#D8B465] sm:h-10 sm:w-10 sm:rounded"
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Cara Tours & Travels"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#FAF7F2]/20 text-[#FAF7F2]/85 transition-colors hover:border-[#D8B465] hover:text-[#D8B465] sm:h-10 sm:w-10 sm:rounded"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* India Destinations */}
            <div className="lg:col-span-3">
              <h3 className="font-editorial text-base font-semibold text-[#FAF7F2]">
                Signature India
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-[#FAF7F2]/75 sm:mt-4 sm:space-y-2">
                {[
                  'Gujarat & Kutch (Rann Utsav)',
                  'Rajasthan Heritage Palaces',
                  'Kerala Backwaters',
                  'Himachal Pradesh & Uttarakhand',
                  'Sikkim, Darjeeling & North East',
                  'Andaman & Lakshadweep',
                ].map((label) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onNavigateRegion('domestic')}
                      className="inline-flex min-h-[36px] cursor-pointer items-center text-left transition-colors hover:text-[#D8B465] sm:min-h-0"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* World Regions & Services */}
            <div className="lg:col-span-2">
              <h3 className="font-editorial text-base font-semibold text-[#FAF7F2]">
                World Regions
              </h3>
              <ul className="mt-3 space-y-1 text-sm text-[#FAF7F2]/75 sm:mt-4 sm:space-y-2">
                {(
                  [
                    { label: 'Asia & South East Asia', region: 'asia' },
                    { label: 'Middle East', region: 'middle-east' },
                    { label: 'Africa', region: 'africa' },
                    { label: 'Australia & New Zealand', region: 'australia-nz' },
                  ] as const
                ).map((item) => (
                  <li key={item.region}>
                    <button
                      type="button"
                      onClick={() => onNavigateRegion(item.region)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center text-left transition-colors hover:text-[#D8B465] sm:min-h-0"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <a
                    href="#fleet"
                    className="inline-flex min-h-[36px] items-center text-left text-[#D8B465] hover:underline sm:min-h-0"
                  >
                    Car Rental &amp; Luxury Vehicles
                  </a>
                </li>
              </ul>
            </div>

            {/* All 8 Legal & Trust Pages */}
            <div className="lg:col-span-3">
              <h3 className="font-editorial text-base font-semibold text-[#FAF7F2]">
                Legal &amp; Traveler Trust
              </h3>
              <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm text-[#FAF7F2]/75 sm:mt-4 sm:gap-y-2">
                {LEGAL_DOCUMENTS.map((doc) => (
                  <li key={doc.key}>
                    <button
                      type="button"
                      onClick={() => onOpenLegal(doc.key)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center text-left transition-colors hover:text-[#D8B465] sm:min-h-0"
                    >
                      {doc.title}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-[#FAF7F2]/10 pt-4 text-xs text-[#FAF7F2]/65">
                <p className="leading-relaxed">{OFFICE_ADDRESS}</p>
                <p className="mt-1.5 tabular-nums">Phone: {OFFICE_PHONE_DISPLAY}</p>
                <p className="mt-0.5 tabular-nums">WhatsApp: {WHATSAPP_NUMBERS[0]}</p>
                <p className="mt-0.5">{OFFICE_EMAIL}</p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#FAF7F2]/15 pt-6 text-xs text-[#FAF7F2]/60 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Cara Tours &amp; Travels, Bhuj (Kutch, Gujarat). All
              rights reserved.{' '}
              <button
                type="button"
                onClick={onOpenPhotoCredits}
                className="cursor-pointer py-1 underline underline-offset-2 transition-colors hover:text-[#D8B465]"
              >
                Photo credits
              </button>
            </p>
            <p>
              Instagram: @{INSTAGRAM_HANDLE} · Facebook: {FACEBOOK_NAME}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
