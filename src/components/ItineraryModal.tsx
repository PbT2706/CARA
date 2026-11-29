import { useEffect } from 'react';
import { X, Printer, Download, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { HolidayPackage } from '../data/destinations';
import { CurrencyCode, formatPriceFromInr } from '../data/currencies';
import { buildWhatsAppUrl, OFFICE_EMAIL, OFFICE_PHONE_DISPLAY } from '../utils/whatsapp';

interface ItineraryModalProps {
  pkg: HolidayPackage | null;
  currency: CurrencyCode;
  autoPrint?: boolean;
  onClose: () => void;
  onEnquire: (destinationName: string) => void;
}

function buildPrintableHtmlDocument(pkg: HolidayPackage, formattedPrice: string, currency: CurrencyCode): string {
  const daysHtml = pkg.itinerary
    .map(
      (d) => `
      <div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #E6DDD0;">
        <div style="font-size:12px;font-weight:700;color:#B85D3B;">Day ${d.day}</div>
        <div style="font-family:Georgia,serif;font-size:16px;font-weight:600;color:#122334;margin-top:2px;">${d.title}</div>
        <p style="font-size:13px;line-height:1.6;color:#334155;margin:4px 0 0;">${d.details}</p>
      </div>`
    )
    .join('');

  const inclusionsHtml = pkg.inclusions
    .map((inc) => `<li style="margin-bottom:6px;font-size:13px;color:#334155;">${inc}</li>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${pkg.name} — Sample Itinerary | Cara Tours & Travels</title>
</head>
<body style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:#FAF7F2;color:#122334;margin:0;padding:32px;">
  <div style="max-width:780px;margin:0 auto;background:#FFFFFF;border:1px solid #E6DDD0;padding:36px;">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #C59B43;padding-bottom:18px;margin-bottom:24px;">
      <div>
        <div style="font-family:Georgia,serif;font-size:24px;font-weight:700;color:#122334;">Cara Tours &amp; Travels</div>
        <div style="font-size:12px;color:#B85D3B;margin-top:2px;">Crafting Extraordinary Journeys · Est. 2016 in Bhuj, Kutch, Gujarat</div>
      </div>
      <div style="text-align:right;font-size:12px;color:#475569;">
        <div>WhatsApp: ${OFFICE_PHONE_DISPLAY}</div>
        <div>Email: ${OFFICE_EMAIL}</div>
      </div>
    </div>

    <div style="font-size:12px;color:#64748B;margin-bottom:4px;">${pkg.locationLabel}</div>
    <h1 style="font-family:Georgia,serif;font-size:30px;margin:0 0 8px;color:#122334;">${pkg.name}</h1>
    <p style="font-size:14px;color:#334155;margin:0 0 20px;">${pkg.tagline}</p>

    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;background:#FAF7F2;border:1px solid #E6DDD0;padding:14px;margin-bottom:24px;">
      <div><div style="font-size:11px;color:#64748B;">Duration</div><div style="font-size:14px;font-weight:600;">${pkg.durationDays} Days / ${pkg.durationNights} Nights</div></div>
      <div><div style="font-size:11px;color:#64748B;">Indicative Quote (${currency})</div><div style="font-size:14px;font-weight:700;color:#B85D3B;">From ${formattedPrice} / person</div></div>
      <div><div style="font-size:11px;color:#64748B;">Best Season</div><div style="font-size:14px;font-weight:600;">${pkg.bestSeason}</div></div>
    </div>

    <div style="background:#FAF7F2;padding:12px 16px;margin-bottom:24px;font-size:13px;color:#122334;">
      <strong>NRI &amp; International Pacing Note:</strong> ${pkg.pacingNote}
    </div>

    <h2 style="font-family:Georgia,serif;font-size:20px;margin:0 0 14px;color:#122334;">Day-by-Day Sample Itinerary</h2>
    ${daysHtml}

    <h2 style="font-family:Georgia,serif;font-size:20px;margin:24px 0 10px;color:#122334;">Included Highlights</h2>
    <ul style="padding-left:18px;margin:0 0 24px;">${inclusionsHtml}</ul>

    <div style="border-top:1px solid #E6DDD0;padding-top:16px;font-size:11px;color:#64748B;">
      This is a 100% customisable sample itinerary prepared by Cara Tours &amp; Travels, Station Road, Bhuj, Kutch, Gujarat, India. Final hotel categories, vehicle class (Innova Hycross / Force Urbania), and dietary requests are tailored to your group.
    </div>
  </div>
</body>
</html>`;
}

export function ItineraryModal({
  pkg,
  currency,
  autoPrint = false,
  onClose,
  onEnquire,
}: ItineraryModalProps) {
  useEffect(() => {
    if (!pkg) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pkg, onClose]);

  useEffect(() => {
    if (pkg && autoPrint) {
      const timer = window.setTimeout(() => {
        window.print();
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [pkg, autoPrint]);

  if (!pkg) return null;

  const formattedPrice = formatPriceFromInr(pkg.basePriceInr, currency);

  const handleDownloadBrochure = () => {
    const html = buildPrintableHtmlDocument(pkg, formattedPrice, currency);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Cara-Tours-${pkg.id}-Sample-Itinerary.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0C1824]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="itinerary-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="no-print flex justify-center bg-[#FAF7F2] pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#D6CBB8]" />
        </div>

        {/* Modal Action Header (hidden when printing) */}
        <div className="no-print border-b border-[#E6DDD0] bg-[#FAF7F2] px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-[#B85D3B]">
                Sample Customisable Dossier · {pkg.region === 'domestic' ? 'India' : 'International'}
              </p>
              <p className="hidden text-xs text-[#64748B] sm:block">
                Print to PDF or save an offline copy to share with family
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="hidden cursor-pointer items-center gap-1.5 rounded bg-[#122334] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1B334B] sm:inline-flex whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5 text-[#D8B465]" />
                <span>Download Sample Itinerary (PDF)</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadBrochure}
                title="Download standalone HTML brochure"
                className="hidden cursor-pointer items-center gap-1.5 rounded border border-[#122334]/20 bg-white px-3 py-2 text-xs font-semibold text-[#122334] transition-colors hover:border-[#C59B43] sm:inline-flex whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-[#B85D3B]" />
                <span>Save Copy</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close itinerary"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[#E6DDD0] bg-white text-[#122334] hover:border-[#122334] sm:h-9 sm:w-9 sm:rounded"
              >
                <X className="h-5 w-5 sm:h-4 sm:w-4" />
              </button>
            </div>
          </div>

          {/* Mobile-only clean 2-button PDF & Brochure Download Strip */}
          <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#122334] px-3 text-xs font-semibold text-white"
            >
              <Printer className="h-4 w-4 text-[#D8B465]" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadBrochure}
              className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#122334]/20 bg-white px-3 text-xs font-semibold text-[#122334]"
            >
              <Download className="h-4 w-4 text-[#B85D3B]" />
              <span>Save Brochure</span>
            </button>
          </div>
        </div>

        {/* Scrollable Printable Itinerary Content */}
        <div id="printable-itinerary" className="overflow-y-auto px-5 py-5 sm:p-8">
          {/* Letterhead */}
          <div className="flex flex-col justify-between gap-3 border-b-2 border-[#C59B43] pb-4 sm:flex-row sm:items-end sm:pb-5">
            <div>
              <p className="font-editorial text-xl font-semibold text-[#122334]">
                Cara Tours &amp; Travels
              </p>
              <p className="text-xs text-[#B85D3B]">
                Crafting Extraordinary Journeys · Est. 2016 in Bhuj, Kutch, Gujarat
              </p>
            </div>
            <div className="text-xs text-[#475569] sm:text-right">
              <p className="tabular-nums">WhatsApp: {OFFICE_PHONE_DISPLAY}</p>
              <p>{OFFICE_EMAIL}</p>
            </div>
          </div>

          <div className="mt-5 sm:mt-6">
            <p className="text-xs font-medium text-[#64748B]">{pkg.locationLabel}</p>
            <h2
              id="itinerary-modal-title"
              className="mt-1 font-editorial text-2xl font-semibold text-[#122334] sm:text-3xl"
            >
              {pkg.name}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{pkg.tagline}</p>
          </div>

          {/* Summary Bar */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 rounded-xl border border-[#E6DDD0] bg-[#FAF7F2] p-4 sm:mt-6 sm:grid-cols-3 sm:gap-4 sm:rounded-lg">
            <div>
              <p className="text-[11px] font-medium text-[#64748B]">Suggested Duration</p>
              <p className="mt-0.5 text-sm font-semibold tabular-nums text-[#122334]">
                {pkg.durationDays} Days / {pkg.durationNights} Nights
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#64748B]">
                Indicative Starting Price ({currency})
              </p>
              <p className="mt-0.5 text-base font-bold tabular-nums text-[#B85D3B]">
                From {formattedPrice}{' '}
                <span className="text-xs font-normal text-[#64748B]">/ person</span>
              </p>
            </div>
            <div>
              <p className="text-[11px] font-medium text-[#64748B]">Best Season to Travel</p>
              <p className="mt-0.5 text-sm font-semibold text-[#122334]">{pkg.bestSeason}</p>
            </div>
          </div>

          <p className="mt-4 rounded-lg border border-[#E6DDD0] bg-white px-4 py-3 text-xs leading-relaxed text-[#334155] sm:rounded">
            <span className="font-semibold text-[#122334]">NRI &amp; International Care: </span>
            {pkg.pacingNote}
          </p>

          {/* Day-by-Day Schedule */}
          <div className="mt-6 sm:mt-7">
            <h3 className="font-editorial text-xl font-semibold text-[#122334]">
              Day-by-Day Sample Itinerary
            </h3>
            <ol className="mt-4 divide-y divide-[#E6DDD0] border-t border-[#E6DDD0]">
              {pkg.itinerary.map((step) => (
                <li key={step.day} className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4">
                  <div className="sm:col-span-2">
                    <span className="text-xs font-semibold tabular-nums text-[#B85D3B]">
                      Day {String(step.day).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h4 className="font-editorial text-base font-semibold text-[#122334]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#475569]">{step.details}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Highlights & Inclusions */}
          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E6DDD0] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="font-editorial text-lg font-semibold text-[#122334]">
                Experience Highlights
              </h3>
              <ul className="mt-3 space-y-2">
                {pkg.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C59B43]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-editorial text-lg font-semibold text-[#122334]">
                What&apos;s Included
              </h3>
              <ul className="mt-3 space-y-2">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-[#334155]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#122334]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Modal Footer CTA (hidden on print) */}
        <div className="no-print pb-safe flex flex-col-reverse gap-2.5 border-t border-[#E6DDD0] bg-[#FAF7F2] px-4 pt-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <a
            href={buildWhatsAppUrl(
              `Hello Cara Tours & Travels, I viewed the ${pkg.name} (${pkg.durationDays} Days) itinerary on your website and would like to customise it for my group.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 text-xs font-semibold text-[#122334] hover:text-[#B85D3B]"
          >
            <MessageCircle className="h-4 w-4 text-[#B85D3B]" />
            <span>Discuss {pkg.name} on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => {
              const name = pkg.name;
              onClose();
              onEnquire(name);
            }}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#B85D3B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9E4B2D] sm:min-h-[40px] sm:w-auto sm:rounded sm:text-xs whitespace-nowrap"
          >
            <span>Customise &amp; Request Quote</span>
            <ArrowRight className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
