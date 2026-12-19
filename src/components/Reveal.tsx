import { ReactNode, useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: ReactNode;
  /** Seconds to delay the entrance — use for staggering siblings. */
  delay?: number;
  className?: string;
}

/**
 * Lightweight scroll-reveal (no animation library). Content is revealed by an
 * IntersectionObserver, with a hard safety timeout and reduced-motion/no-observer
 * fallbacks that force it visible — so content can NEVER get stuck hidden.
 */
export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }

    // Safety net: reveal no matter what within 1.2s (covers any observer miss).
    const failSafe = window.setTimeout(() => setShown(true), 1200);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          observer.disconnect();
          window.clearTimeout(failSafe);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      window.clearTimeout(failSafe);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'reveal-shown' : 'reveal-hidden'} ${className}`}
      style={shown && delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </div>
  );
}
