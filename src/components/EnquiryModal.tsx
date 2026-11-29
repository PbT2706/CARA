import { useEffect } from 'react';
import { X } from 'lucide-react';
import { QuickEnquiryForm } from './QuickEnquiryForm';

interface EnquiryModalProps {
  open: boolean;
  prefillDestination?: string;
  onClose: () => void;
}

export function EnquiryModal({ open, prefillDestination, onClose }: EnquiryModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0C1824]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile bottom-sheet grab bar */}
        <div className="flex justify-center bg-[#FAF7F2] pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#D6CBB8]" />
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-[#E6DDD0] bg-[#FAF7F2] px-5 py-3.5 sm:px-6 sm:py-4">
          <div>
            <p className="text-xs font-semibold text-[#B85D3B]">
              Cara Tours &amp; Travels · Bhuj Travel Desk
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-0.5 font-editorial text-xl font-semibold text-[#122334] sm:text-2xl"
            >
              Plan Your Custom Trip
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trip planner"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E6DDD0] bg-white text-[#122334] hover:border-[#122334] sm:h-9 sm:w-9 sm:rounded"
          >
            <X className="h-5 w-5 sm:h-4 sm:w-4" />
          </button>
        </div>

        <div className="pb-safe overflow-y-auto px-5 py-5 sm:p-6">
          <QuickEnquiryForm prefillDestination={prefillDestination} compact />
        </div>
      </div>
    </div>
  );
}
