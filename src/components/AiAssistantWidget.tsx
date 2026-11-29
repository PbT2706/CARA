import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  MessageCircle,
  Sparkles,
  X,
  Send,
  ArrowUpRight,
  Loader2,
  Compass,
  CalendarPlus,
} from 'lucide-react';
import { CurrencyCode } from '../data/currencies';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface AiAssistantWidgetProps {
  currency: CurrencyCode;
  onOpenEnquiry: (prefillDestination?: string) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Namaste! Welcome to Cara Tours & Travels in Bhuj. Share your preferred destination, travel style (Luxury, Family, Senior-Friendly, Honeymoon), and group size—I will suggest bespoke itinerary ideas and connect you seamlessly to our human advisors on WhatsApp.',
};

const QUICK_PROMPTS = [
  'Rann Utsav & Kutch for a UK NRI family with seniors',
  '10-day Rajasthan & Kerala luxury private trip from USA',
  'Chardham Yatra with helicopter for senior parents',
  'Dubai & Maldives honeymoon or anniversary itinerary',
];

export function AiAssistantWidget({ currency, onOpenEnquiry }: AiAssistantWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  // Lock background scroll on mobile when AI concierge bottom sheet is open
  useEffect(() => {
    if (!open) return;
    const isMobile = window.innerWidth < 768;
    if (!isMobile) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/travel-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currency,
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setError(
          data.error ||
            'Our AI concierge could not reply right now. Tap WhatsApp below to chat directly with our Bhuj travel desk.'
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          content: data.reply as string,
        },
      ]);
    } catch {
      setError(
        'Unable to connect to the travel assistant. You can hand off directly to our Bhuj team on WhatsApp below.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const userSummary = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content)
    .slice(-3)
    .join(' | ');

  const handoffMessage = userSummary
    ? `Hello Cara Tours & Travels, I was chatting with your Travel Assistant about: "${userSummary}". Could a travel advisor help me with a customised itinerary (${currency})?`
    : "Hello Cara Tours & Travels, I'd like to plan a customised trip. Could you please help me with itinerary ideas and pricing?";

  return (
    <>
      {/* AI Travel Concierge Sheet — Full Bottom Sheet on Mobile, Floating Drawer on Desktop */}
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex items-end justify-center bg-[#0C1824]/60 backdrop-blur-xs md:pointer-events-none md:inset-auto md:bottom-20 md:right-6 md:block md:bg-transparent md:backdrop-blur-none"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Cara AI Travel Assistant"
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-auto flex h-[84dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-[#E6DDD0] bg-white shadow-2xl md:h-[510px] md:max-h-[75vh] md:w-[385px] md:rounded-xl"
          >
            {/* Mobile Grab Handle */}
            <div className="flex justify-center bg-[#122334] pt-2 md:hidden" aria-hidden="true">
              <span className="h-1 w-10 rounded-full bg-[#FAF7F2]/30" />
            </div>

            {/* Concierge Header */}
            <div className="flex items-center justify-between bg-[#122334] px-4 py-3.5 text-[#FAF7F2]">
              <div>
                <p className="font-editorial text-base font-semibold leading-tight">
                  Cara Travel Concierge
                </p>
                <p className="mt-0.5 text-[11px] text-[#D8B465]">
                  Instant AI trip ideas · One-click WhatsApp human desk
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close travel assistant"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#FAF7F2]/20 text-[#FAF7F2] hover:border-[#D8B465] md:h-8 md:w-8 md:rounded"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Stream */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#FAF7F2] p-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line md:rounded-lg md:text-xs ${
                      msg.role === 'user'
                        ? 'bg-[#122334] text-white'
                        : 'border border-[#E6DDD0] bg-white text-[#1E293B]'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-medium text-[#64748B]">Quick trip prompts:</p>
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendMessage(q)}
                      className="block min-h-[42px] w-full cursor-pointer rounded-lg border border-[#E6DDD0] bg-white px-3.5 py-2.5 text-left text-xs text-[#122334] transition-colors hover:border-[#C59B43]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B85D3B]" />
                  <span>Curating travel ideas for you...</span>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900"
                >
                  {error}
                </div>
              )}
            </div>

            {/* Human Handoff Strip */}
            <div className="flex items-center justify-between gap-2 border-t border-[#E6DDD0] bg-[#F2ECE1] px-4 py-2.5">
              <a
                href={buildWhatsAppUrl(handoffMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#122334] hover:text-[#B85D3B] md:text-[11px]"
              >
                <MessageCircle className="h-4 w-4 text-[#1E7E48] md:h-3.5 md:w-3.5" />
                <span>Hand off to WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenEnquiry(userSummary || undefined);
                }}
                className="min-h-[36px] cursor-pointer text-xs font-semibold text-[#B85D3B] hover:underline whitespace-nowrap md:text-[11px]"
              >
                Enquiry Form
              </button>
            </div>

            {/* Input Form — 16px on mobile prevents iOS Safari zoom */}
            <form
              onSubmit={handleSubmit}
              className="pb-safe flex items-center gap-2 border-t border-[#E6DDD0] bg-white px-3 pt-3 md:pb-3"
            >
              <label htmlFor="ai-concierge-input" className="sr-only">
                Ask our travel assistant
              </label>
              <input
                id="ai-concierge-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Destination, dates, family or senior needs..."
                className="min-h-[44px] flex-1 rounded-lg border border-[#D6CBB8] bg-[#FAF7F2] px-3.5 py-2 text-base text-[#122334] placeholder:text-[#64748B] focus:border-[#C59B43] focus:bg-white focus:outline-none md:min-h-[38px] md:rounded md:text-xs"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#B85D3B] text-white transition-colors hover:bg-[#9E4B2D] disabled:opacity-50 md:h-9 md:w-9 md:rounded"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MOBILE THUMB-ZONE BOTTOM ACTION BAR (< md) — Compact 56px height respecting 15% sticky cap */}
      <nav
        aria-label="Mobile quick actions"
        className="no-print pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E6DDD0] bg-white/95 backdrop-blur-md md:hidden"
      >
        <div className="grid h-14 grid-cols-4 items-center">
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

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="flex min-h-[48px] cursor-pointer flex-col items-center justify-center gap-0.5 text-[#122334] active:text-[#B85D3B]"
          >
            <Sparkles className="h-5 w-5 text-[#C59B43]" aria-hidden="true" />
            <span className="text-[10px] font-semibold tracking-tight">AI Guide</span>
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

      {/* DESKTOP / TABLET FLOATING ACTION TRIGGERS (md+) */}
      <div className="no-print fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 md:flex">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-[#C59B43]/50 bg-[#122334] px-4 text-xs font-semibold text-[#FAF7F2] shadow-lg transition-colors hover:bg-[#1B334B] whitespace-nowrap"
        >
          <Sparkles className="h-4 w-4 text-[#D8B465]" aria-hidden="true" />
          <span>AI Travel Concierge</span>
        </button>

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Cara Tours & Travels on WhatsApp"
          title="WhatsApp Cara Tours & Travels"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1E7E48] px-4 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#166538] whitespace-nowrap"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
