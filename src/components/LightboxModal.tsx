import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/galleryData';
import { formatFrameCounter } from '../utils/galleryLogic';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onStep,
}: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const item = items[activeIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        onStep(1);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        onStep(-1);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasMultiple, onClose, onStep]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#08080A]/96 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Top bar inside lightbox */}
      <div className="flex items-center justify-between gap-4 border-b border-[#26262E] px-6 py-4">
        <div className="flex items-center gap-3 text-xs text-[#A1A1AA]">
          <span className="font-mono tabular-nums text-[#FF5A1F]" data-testid="lightbox-counter">
            {formatFrameCounter(activeIndex, items.length)}
          </span>
          <span aria-hidden="true">·</span>
          <span>{item.categoryLabel}</span>
          <span aria-hidden="true" className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">{item.captureType}</span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen viewer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#26262E] bg-[#111115] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] hover:border-[#FF5A1F] transition-colors cursor-pointer"
        >
          <span>Close</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Main image area */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-12"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous frame"
            className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#26262E] bg-[#111115]/90 text-[#F4F4F5] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="relative flex max-h-[68vh] max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-[#26262E] bg-[#111115]">
          <SafeImage
            key={item.id}
            src={item.imageSrc}
            alt={item.imageAlt}
            loading="eager"
            fallbackTitle={item.title}
            className="max-h-[68vh] w-auto max-w-full object-contain"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next frame"
            className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#26262E] bg-[#111115]/90 text-[#F4F4F5] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom editorial caption */}
      <div className="border-t border-[#26262E] bg-[#0D0D11] px-6 py-5">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2
              id="lightbox-title"
              className="font-display text-xl font-semibold text-[#F4F4F5]"
            >
              {item.title}
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#A1A1AA]">
              {item.description}
            </p>
          </div>
          <p className="font-mono text-xs tabular-nums text-[#71717A] shrink-0">
            Ind Scorpion · {item.year}
          </p>
        </div>
      </div>
    </div>
  );
}
