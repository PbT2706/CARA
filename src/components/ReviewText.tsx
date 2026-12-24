import { useState } from 'react';

/** Reviews longer than this are shortened with a "Read more" button. */
const LONG_REVIEW_CHARS = 330;

/** Shows a customer review word for word, keeping its original paragraphs. */
export function ReviewText({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > LONG_REVIEW_CHARS;

  return (
    <>
      <p
        className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-[#334155] ${
          isLong && !expanded ? 'line-clamp-6' : ''
        }`}
      >
        “{text}”
      </p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex min-h-[44px] cursor-pointer items-center text-xs font-semibold text-[#B85D3B] hover:underline"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </>
  );
}
