import { useEffect, useState } from 'react';
import { X, Play, Pause, SkipForward, SkipBack, Check, ArrowRight } from 'lucide-react';
import { VideoReelItem } from '../data/socialProof';

interface VideoLightboxModalProps {
  reel: VideoReelItem | null;
  onClose: () => void;
  onPlanSimilar: (destination: string) => void;
}

export function VideoLightboxModal({
  reel,
  onClose,
  onPlanSimilar,
}: VideoLightboxModalProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setSceneIndex(0);
    setProgress(0);
    setIsPlaying(true);
  }, [reel]);

  useEffect(() => {
    if (!reel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [reel, onClose]);

  useEffect(() => {
    if (!reel || !isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSceneIndex((s) => (s + 1) % reel.scenes.length);
          return 0;
        }
        return prev + 2;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [reel, isPlaying]);

  if (!reel) return null;

  const activeScene = reel.scenes[sceneIndex] ?? reel.scenes[0];

  const handleStep = (delta: number) => {
    setSceneIndex((prev) => (prev + delta + reel.scenes.length) % reel.scenes.length);
    setProgress(0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#0C1824]/90 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Customer video reel: ${reel.title}`}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-t-2xl bg-[#122334] text-[#FAF7F2] shadow-2xl sm:rounded-lg lg:grid-cols-12 lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video player"
          className="absolute right-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0C1824]/80 text-white transition-colors hover:bg-[#B85D3B]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Interactive Reel Stage */}
        <div className="relative min-h-[340px] bg-[#0C1824] sm:min-h-[380px] lg:col-span-7 lg:min-h-[460px]">
          <img
            src={activeScene.image}
            alt={activeScene.caption}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-[4500ms] ease-linear ${
              isPlaying ? 'scale-105' : 'scale-100'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1824]/95 via-[#0C1824]/35 to-[#0C1824]/45" />

          {/* Multi-Scene Timeline Bars */}
          <div className="absolute inset-x-4 top-4 flex gap-1.5 pr-12 lg:pr-0">
            {reel.scenes.map((scene, idx) => (
              <button
                key={scene.timeLabel}
                type="button"
                aria-label={`Jump to chapter ${idx + 1}: ${scene.caption}`}
                onClick={() => {
                  setSceneIndex(idx);
                  setProgress(0);
                }}
                className="flex min-h-[24px] flex-1 cursor-pointer items-center"
              >
                <span className="h-1.5 w-full overflow-hidden rounded-full bg-white/30">
                  <span
                    className="block h-full bg-[#D8B465] transition-all duration-100"
                    style={{
                      width:
                        idx < sceneIndex ? '100%' : idx === sceneIndex ? `${progress}%` : '0%',
                    }}
                  />
                </span>
              </button>
            ))}
          </div>

          {/* Captions & 44px Playback Controls */}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p className="text-[11px] font-medium tabular-nums text-[#D8B465]">
              Chapter {sceneIndex + 1} of {reel.scenes.length} · {activeScene.timeLabel}
            </p>
            <h3 className="mt-1 font-editorial text-lg font-semibold text-white sm:text-xl">
              {activeScene.caption}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#FAF7F2]/90 sm:mt-2 sm:text-sm">
              {activeScene.subtitle}
            </p>

            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                aria-label="Previous chapter"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0C1824]/65 text-white hover:border-[#D8B465]"
              >
                <SkipBack className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause story reel' : 'Play story reel'}
                className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-[#B85D3B] px-5 text-xs font-semibold text-white hover:bg-[#9E4B2D]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                aria-label="Next chapter"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#0C1824]/65 text-white hover:border-[#D8B465]"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Traveler Story Context */}
        <div className="pb-safe flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-[#D8B465]">
              Traveler Highlight Reel · {reel.duration}
            </p>
            <h2 className="mt-1.5 font-editorial text-xl font-semibold text-[#FAF7F2] sm:mt-2 sm:text-2xl">
              {reel.title}
            </h2>
            <p className="mt-1 text-xs text-[#FAF7F2]/75 sm:text-sm">
              {reel.traveler} ({reel.origin}) · {reel.destination}
            </p>

            <div className="mt-5 border-t border-[#FAF7F2]/15 pt-4 sm:mt-6 sm:pt-5">
              <p className="text-xs font-semibold text-[#D8B465]">Trip Highlights</p>
              <ul className="mt-2.5 space-y-2 sm:mt-3 sm:space-y-2.5">
                {reel.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs text-[#FAF7F2]/85 sm:text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B465]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-t border-[#FAF7F2]/15 pt-4 sm:mt-8 sm:pt-5">
            <button
              type="button"
              onClick={() => {
                const dest = reel.destination;
                onClose();
                onPlanSimilar(dest);
              }}
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#C59B43] px-5 py-3 text-sm font-semibold text-[#122334] transition-colors hover:bg-[#D8B465] sm:rounded"
            >
              <span>Plan a Similar Journey</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
