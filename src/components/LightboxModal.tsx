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
      className="fixed inset-0 z-50 flex flex-col bg-white/97 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#E4E4E7] px-6 py-4">
        <span className="font-mono text-xs tabular-nums text-[#C2410C]" data-testid="lightbox-counter">
          {formatFrameCounter(activeIndex, items.length)}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen viewer"
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#F4F4F5] px-3.5 py-2 text-xs font-medium text-[#0A0A0C] hover:border-[#FF5A1F] transition-colors cursor-pointer"
        >
          <span>Close</span>
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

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
            className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/95 text-[#0A0A0C] hover:border-[#FF5A1F] hover:text-[#C2410C] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="relative flex max-h-[68vh] max-w-5xl items-center justify-center overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5]">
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
            className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#E4E4E7] bg-white/95 text-[#0A0A0C] hover:border-[#FF5A1F] hover:text-[#C2410C] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="border-t border-[#E4E4E7] bg-[#FAFAFA] px-6 py-5">
        <div className="mx-auto max-w-5xl">
          <h2
            id="lightbox-title"
            className="font-display text-xl font-semibold text-[#0A0A0C]"
          >
            {item.title}
          </h2>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#52525B]">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
}
