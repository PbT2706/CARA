import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DESTINATION_PHOTOS, EXPERIENCE_PHOTOS } from '../data/destinationPhotos';

const CREDITS = [...Object.entries(EXPERIENCE_PHOTOS), ...Object.entries(DESTINATION_PHOTOS)];

interface PhotoCreditsModalProps {
  open: boolean;
  onClose: () => void;
}

export function PhotoCreditsModal({ open, onClose }: PhotoCreditsModalProps) {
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
      aria-labelledby="photo-credits-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E6DDD0] bg-[#FAF7F2] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="photo-credits-title"
              className="font-editorial text-xl font-semibold text-[#122334] sm:text-2xl"
            >
              Photo credits
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-[#475569]">
              Thank you to the photographers who share their work. These photos are cropped and
              resized; each stays under the licence shown.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo credits"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E6DDD0] bg-white text-[#122334] hover:border-[#122334]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="pb-safe divide-y divide-[#E6DDD0] overflow-y-auto px-5 sm:px-6">
          {CREDITS.map(([id, photo]) => (
            <li key={id} className="py-3 text-sm leading-relaxed text-[#334155]">
              <a
                href={photo.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#122334] underline decoration-[#C59B43] underline-offset-2 hover:text-[#B85D3B]"
              >
                {photo.alt}
              </a>
              <span className="block break-words text-xs text-[#64748B]">
                {photo.artist} ·{' '}
                <a
                  href={photo.licenseUrl}
                  target="_blank"
                  rel="license noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#122334]"
                >
                  {photo.license}
                </a>{' '}
                · Wikimedia Commons
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
