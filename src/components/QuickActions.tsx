import { CalendarPlus, Compass, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface QuickActionsProps {
  onOpenEnquiry: (prefillDestination?: string) => void;
}

export function QuickActions({ onOpenEnquiry }: QuickActionsProps) {
  return (
    <>
      {/* Mobile bottom action bar (< md) */}
      <nav
        aria-label="Mobile quick actions"
        className="no-print pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E6DDD0] bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-3 items-center">
          <a
            href="#destinations"
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[#122334] active:text-[#B85D3B]"
          >
            <Compass className="h-5 w-5 text-[#122334]" aria-hidden="true" />
            <span className="text-[10px] font-semibold tracking-tight">Trips</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="flex min-h-[48px] cursor-pointer flex-col items-center justify-center gap-0.5 text-[#B85D3B]"
          >
            <CalendarPlus className="h-5 w-5" aria-hidden="true" />
            <span className="text-[10px] font-semibold tracking-tight">Plan Trip</span>
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 text-[#1E7E48]"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span className="text-[10px] font-semibold tracking-tight">WhatsApp</span>
          </a>
        </div>
      </nav>

      {/* Floating WhatsApp button (md+) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Cara Tours & Travels on WhatsApp"
        title="WhatsApp Cara Tours & Travels"
        className="no-print fixed bottom-6 right-6 z-40 hidden h-11 items-center gap-2 rounded-full bg-[#1E7E48] px-4 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#166538] whitespace-nowrap md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
