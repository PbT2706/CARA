import { MapPin, Clock, Phone, Mail, MessageCircle } from 'lucide-react';
import { QuickEnquiryForm } from './QuickEnquiryForm';
import { BhujOfficeMap } from './BhujOfficeMap';
import { Reveal } from './Reveal';
import {
  buildWhatsAppUrl,
  OFFICE_ADDRESS,
  OFFICE_EMAIL,
  OFFICE_HOURS,
  OFFICE_HOURS_CLOSED,
  OFFICE_PHONE_CONTACT,
  OFFICE_PHONE_DISPLAY,
  WHATSAPP_NUMBERS,
} from '../utils/whatsapp';

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-[#E6DDD0] bg-[#FAF7F2] py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#B85D3B]">
            Start Planning · Bhuj Head Office &amp; Global Concierge
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold leading-tight text-[#122334] sm:text-4xl">
            Let&apos;s Design Your Custom Holiday Together
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">
            Share your preferred destinations and travel dates below. Our advisors in Bhuj reply
            personally with a clear, custom-paced proposal and transparent pricing in your currency.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-10 lg:grid-cols-12">
          {/* Left Column: Embedded Quick Enquiry Form */}
          <div className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm sm:rounded-lg sm:p-8 lg:col-span-7">
            <h3 className="font-editorial text-2xl font-semibold text-[#122334]">
              Quick Trip Enquiry
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              Ideal for NRI families, overseas couples, senior tours &amp; Rann Utsav bookings.
            </p>
            <div className="mt-6">
              <QuickEnquiryForm />
            </div>
          </div>

          {/* Right Column: Office Details + Working Hours + Interactive Google Map */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="rounded-xl border border-[#E6DDD0] bg-white p-5 shadow-sm sm:rounded-lg sm:p-6">
              <h3 className="font-editorial text-xl font-semibold text-[#122334]">
                Cara Tours &amp; Travels — Bhuj Office
              </h3>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B]">Headquarters</dt>
                    <dd className="mt-0.5 text-[#122334]">
                      {OFFICE_ADDRESS}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B]">
                      Office Hours
                    </dt>
                    <dd className="mt-0.5 text-[#122334]">
                      {OFFICE_HOURS}
                      <span className="block">{OFFICE_HOURS_CLOSED}</span>
                    </dd>
                    <dd className="mt-0.5 text-xs text-[#64748B]">
                      In your time: UK 4:30 AM–12:30 PM (GMT), USA East 11:30 PM–7:30 AM (EST),
                      Australia East 2:30–10:30 PM (AEST).
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B]">Phone</dt>
                    <dd className="mt-0.5 text-[#122334]">{OFFICE_PHONE_CONTACT}</dd>
                    <dd className="font-medium tabular-nums text-[#122334]">
                      <a
                        href={`tel:${OFFICE_PHONE_DISPLAY.replace(/\s+/g, '')}`}
                        className="inline-flex min-h-[36px] items-center hover:text-[#B85D3B]"
                      >
                        {OFFICE_PHONE_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B]">
                      WhatsApp for enquiries
                    </dt>
                    <dd className="mt-0.5 grid grid-cols-2 gap-x-5 font-medium tabular-nums text-[#122334]">
                      {WHATSAPP_NUMBERS.map((number) => (
                        <a
                          key={number}
                          href={buildWhatsAppUrl(undefined, number)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[36px] items-center whitespace-nowrap hover:text-[#B85D3B]"
                        >
                          {number}
                        </a>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B85D3B]" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B]">Email Desk</dt>
                    <dd className="mt-0.5 font-medium text-[#122334]">
                      <a
                        href={`mailto:${OFFICE_EMAIL}`}
                        className="inline-flex min-h-[36px] items-center break-all hover:text-[#B85D3B]"
                      >
                        {OFFICE_EMAIL}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#122334] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B334B] whitespace-nowrap sm:min-h-[44px] sm:rounded sm:py-2.5 sm:text-xs"
                >
                  <MessageCircle className="h-4 w-4 text-[#D8B465]" />
                  <span>Message on WhatsApp</span>
                </a>
                <a
                  href={`mailto:${OFFICE_EMAIL}?subject=${encodeURIComponent('Custom Holiday Enquiry — Cara Tours & Travels')}`}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[#122334]/25 bg-[#FAF7F2] px-4 py-3 text-sm font-semibold text-[#122334] transition-colors hover:border-[#C59B43] whitespace-nowrap sm:min-h-[44px] sm:rounded sm:py-2.5 sm:text-xs"
                >
                  <Mail className="h-4 w-4 text-[#B85D3B]" />
                  <span>Send Direct Email</span>
                </a>
              </div>
            </div>

            {/* Embedded Interactive Google Map pinned to Bhuj, Kutch, Gujarat */}
            <BhujOfficeMap />
          </div>
        </div>
      </div>
    </section>
  );
}
