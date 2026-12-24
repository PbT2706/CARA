import { useEffect, useState } from 'react';
import { CardArtMotif } from '../data/destinations';

interface DestinationArtworkProps {
  title: string;
  subtitle?: string;
  image?: string;
  imageSrcSet?: string;
  imageAlt?: string;
  motif: CardArtMotif;
  palette: [string, string, string];
  className?: string;
}

export function DestinationArtwork({
  title,
  subtitle,
  image,
  imageSrcSet,
  imageAlt,
  motif,
  palette,
  className = 'aspect-[4/3]',
}: DestinationArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [c1, c2, c3] = palette;

  useEffect(() => {
    setImgFailed(false);
  }, [image]);

  if (image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#122334] ${className}`}>
        <img
          src={image}
          srcSet={imageSrcSet}
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          alt={imageAlt ?? title}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(145deg, ${c1} 0%, ${c1} 45%, ${c3} 100%)`,
      }}
      role="img"
      aria-label={`${title} editorial landscape artwork`}
    >
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`sky-${title.replace(/\W+/g, '')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="68%" stopColor={c3} stopOpacity="0.82" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.65" />
          </linearGradient>
          <radialGradient id={`sun-${title.replace(/\W+/g, '')}`} cx="72%" cy="32%" r="36%">
            <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.92" />
            <stop offset="45%" stopColor={c2} stopOpacity="0.45" />
            <stop offset="100%" stopColor={c2} stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="300" fill={`url(#sky-${title.replace(/\W+/g, '')})`} />
        <rect width="400" height="300" fill={`url(#sun-${title.replace(/\W+/g, '')})`} />

        {/* Subtle editorial horizon framing lines */}
        <line x1="24" y1="24" x2="376" y2="24" stroke="#FAF7F2" strokeOpacity="0.16" strokeWidth="1" />
        <line x1="24" y1="276" x2="376" y2="276" stroke="#FAF7F2" strokeOpacity="0.16" strokeWidth="1" />

        {/* Celestial disc */}
        <circle cx="294" cy="92" r="24" fill="#FAF7F2" fillOpacity="0.85" />
        <circle cx="294" cy="92" r="42" fill="none" stroke="#FAF7F2" strokeOpacity="0.18" strokeWidth="1" />

        {motif === 'mountains' && (
          <>
            <path d="M0 220 L85 128 L160 192 L245 108 L330 185 L400 135 L400 300 L0 300 Z" fill={c1} fillOpacity="0.55" />
            <path d="M0 245 L110 164 L205 225 L302 152 L400 220 L400 300 L0 300 Z" fill="#0C1824" fillOpacity="0.72" />
            <path d="M245 108 L266 128 L250 132 L236 124 Z" fill="#FAF7F2" fillOpacity="0.4" />
          </>
        )}

        {motif === 'desert' && (
          <>
            <path d="M0 198 Q105 170 215 198 T400 188 L400 300 L0 300 Z" fill={c2} fillOpacity="0.45" />
            <path d="M0 225 Q130 202 255 228 T400 215 L400 300 L0 300 Z" fill="#FAF7F2" fillOpacity="0.22" />
            <path d="M90 212 L106 186 L122 212 Z M132 212 L146 190 L160 212 Z" fill="#FAF7F2" fillOpacity="0.72" />
            <path d="M0 250 Q160 238 400 248 L400 300 L0 300 Z" fill="#0C1824" fillOpacity="0.65" />
          </>
        )}

        {(motif === 'palace' || motif === 'heritage') && (
          <>
            <path d="M55 220 L55 172 L95 172 L95 152 Q115 130 135 152 L135 172 L175 172 L175 144 Q200 118 225 144 L225 172 L265 172 L265 156 Q285 138 305 156 L305 172 L345 172 L345 220 Z" fill="#0C1824" fillOpacity="0.68" />
            <rect x="0" y="218" width="400" height="82" fill="#0C1824" fillOpacity="0.76" />
            <line x1="65" y1="234" x2="335" y2="234" stroke={c2} strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="100" y1="246" x2="295" y2="246" stroke={c2} strokeOpacity="0.28" strokeWidth="1" />
          </>
        )}

        {motif === 'temple' && (
          <>
            <path d="M168 220 L184 128 L200 112 L216 128 L232 220 Z" fill="#0C1824" fillOpacity="0.72" />
            <path d="M108 220 L122 162 L136 220 Z M264 220 L278 162 L292 220 Z" fill="#0C1824" fillOpacity="0.56" />
            <path d="M0 218 L400 218 L400 300 L0 300 Z" fill="#0C1824" fillOpacity="0.78" />
            <line x1="176" y1="158" x2="224" y2="158" stroke={c2} strokeOpacity="0.6" strokeWidth="1.2" />
            <line x1="172" y1="184" x2="228" y2="184" stroke={c2} strokeOpacity="0.6" strokeWidth="1.2" />
          </>
        )}

        {(motif === 'coast' || motif === 'island' || motif === 'backwaters') && (
          <>
            <path d="M0 198 Q100 184 205 198 T400 190 L400 300 L0 300 Z" fill={c1} fillOpacity="0.58" />
            <path d="M0 214 L400 214 L400 300 L0 300 Z" fill="#0C1824" fillOpacity="0.72" />
            <path d="M62 214 Q74 172 92 150" stroke="#0C1824" strokeWidth="3.5" fill="none" />
            <path d="M92 150 Q72 142 56 154 M92 150 Q114 140 128 156 M92 150 Q96 130 116 134" stroke="#0C1824" strokeWidth="2.5" fill="none" />
            <line x1="230" y1="232" x2="345" y2="232" stroke="#FAF7F2" strokeOpacity="0.38" strokeWidth="1.5" />
            <line x1="252" y1="244" x2="328" y2="244" stroke="#FAF7F2" strokeOpacity="0.22" strokeWidth="1" />
          </>
        )}

        {motif === 'skyline' && (
          <>
            <path d="M40 224 L40 165 L72 165 L72 224 M85 224 L85 142 L116 142 L116 224 M135 224 L152 98 L169 224 M186 224 L186 150 L224 150 L224 224 M242 224 L242 132 L274 132 L274 224 M296 224 L296 168 L340 168 L340 224" fill="#0C1824" fillOpacity="0.72" />
            <rect x="0" y="222" width="400" height="78" fill="#0C1824" fillOpacity="0.82" />
            <line x1="40" y1="240" x2="360" y2="240" stroke={c2} strokeOpacity="0.4" strokeWidth="1.2" />
          </>
        )}

        {motif === 'safari' && (
          <>
            <path d="M0 210 Q140 194 270 208 T400 198 L400 300 L0 300 Z" fill="#0C1824" fillOpacity="0.72" />
            {/* Acacia silhouette */}
            <path d="M112 214 L112 168 M112 178 L88 164 M112 176 L138 164" stroke="#0C1824" strokeWidth="3" fill="none" />
            <ellipse cx="112" cy="160" rx="44" ry="9" fill="#0C1824" fillOpacity="0.86" />
          </>
        )}
      </svg>

      {/* Quiet bottom editorial imprint */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C1824]/85 via-[#0C1824]/30 to-transparent px-4 pb-3 pt-10">
        {subtitle && (
          <p className="truncate text-[11px] font-medium tracking-wide text-[#FAF7F2]/80">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
