import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, LegalDocKey } from '../data/legal';

interface LegalModalProps {
  activeKey: LegalDocKey | null;
  onSelectKey: (key: LegalDocKey) => void;
  onClose: () => void;
}

export function LegalModal({ activeKey, onSelectKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeKey) return;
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
  }, [activeKey, onClose]);

  if (!activeKey) return null;

  const doc = LEGAL_DOCUMENTS.find((d) => d.key === activeKey) ?? LEGAL_DOCUMENTS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0C1824]/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-lg md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center bg-[#FAF7F2] pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#D6CBB8]" />
        </div>

        {/* Left / Top Navigation for all 8 Legal Pages */}
        <aside className="border-b border-[#E6DDD0] bg-[#FAF7F2] px-4 py-3.5 md:w-64 md:shrink-0 md:border-b-0 md:border-r md:p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#B85D3B]">Legal &amp; Traveler Trust</p>
              <p className="mt-0.5 font-editorial text-base font-semibold text-[#122334]">
                Cara Tours &amp; Travels
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal policy"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#E6DDD0] bg-white text-[#122334] md:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav
            aria-label="Legal policies"
            className="no-scrollbar -mx-1 mt-3.5 flex gap-1.5 overflow-x-auto px-1 pb-0.5 md:mx-0 md:mt-4 md:flex-col md:overflow-visible md:px-0 md:pb-0"
          >
            {LEGAL_DOCUMENTS.map((item) => {
              const selected = item.key === doc.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectKey(item.key)}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-2 text-left text-xs font-medium transition-colors whitespace-nowrap shrink-0 md:min-h-[36px] md:rounded md:whitespace-normal ${
                    selected
                      ? 'bg-[#122334] text-white'
                      : 'border border-[#E6DDD0] bg-white text-[#334155] hover:text-[#122334] md:border-transparent md:bg-transparent md:hover:bg-white'
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Right Document Body */}
        <div className="flex flex-1 flex-col overflow-hidden">
          <div className="flex items-start justify-between gap-4 border-b border-[#E6DDD0] px-5 py-4 sm:px-6 sm:py-5">
            <div>
              <p className="text-xs text-[#64748B]">Last updated: {doc.lastUpdated}</p>
              <h2
                id="legal-modal-title"
                className="mt-1 font-editorial text-xl font-semibold text-[#122334] sm:text-2xl"
              >
                {doc.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal policy"
              className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded border border-[#E6DDD0] text-[#122334] hover:border-[#122334] md:flex"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="pb-safe overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
            <p className="text-sm leading-relaxed text-[#475569]">{doc.summary}</p>

            <div className="mt-6 space-y-6">
              {doc.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-editorial text-lg font-semibold text-[#122334]">
                    {section.heading}
                  </h3>
                  <div className="mt-2 space-y-2.5">
                    {section.body.map((paragraph, idx) => (
                      <p key={idx} className="text-sm leading-relaxed text-[#334155]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
