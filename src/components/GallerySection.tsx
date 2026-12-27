import { ArrowUpRight } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from '../data/galleryData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  activeCategory: GalleryCategory;
  items: GalleryItem[];
  onCategoryChange: (category: GalleryCategory) => void;
  onSelectFrame: (index: number) => void;
}

export function GallerySection({
  activeCategory,
  items,
  onCategoryChange,
  onSelectFrame,
}: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="scroll-mt-16 mx-auto max-w-6xl border-t border-[#26262E] px-6 py-16 lg:px-8 lg:py-24"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-[#FF5A1F]">Image Archive</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F4F4F5]">
            Atom Engine Gallery
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
            Select any frame to open the fullscreen viewer and explore Atom Engine
            screens in sequence: Home, Engine, History, Periodic Table, and SciData.
          </p>
        </div>

        {/* Interactive filter bar (functional buttons) */}
        <div
          role="tablist"
          aria-label="Filter Atom Engine screenshots by category"
          className="flex flex-wrap items-center gap-1 rounded-xl border border-[#26262E] bg-[#111115] p-1"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category.id)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FF5A1F] text-[#08080A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#1A1A20]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Count readout */}
      <div className="mt-8 flex items-center justify-between text-xs text-[#A1A1AA]">
        <span className="font-mono tabular-nums" data-testid="gallery-count">
          Showing {items.length} {items.length === 1 ? 'frame' : 'frames'}
        </span>
        <span className="hidden sm:inline">Click any tile for fullscreen view</span>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-[#26262E] bg-[#111115] px-6 py-20 text-center">
          <p className="font-display text-lg font-semibold text-[#F4F4F5]">
            No frames match this category
          </p>
          <p className="mt-2 text-sm text-[#A1A1AA]">
            Reset the filter to view the complete Atom Engine screenshot archive.
          </p>
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className="mt-6 min-h-[44px] rounded-lg bg-[#FF5A1F] px-5 py-2 text-sm font-semibold text-[#08080A] hover:bg-[#FF713D] transition-colors cursor-pointer"
          >
            Show All Frames
          </button>
        </div>
      ) : (
        <div
          className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12"
          data-testid="gallery-grid"
        >
          {items.map((item, idx) => {
            // Bento layout rhythm when displaying all frames
            const isAllView = activeCategory === 'all';
            const spanClass = isAllView
              ? idx <= 1
                ? 'md:col-span-6'
                : 'md:col-span-4'
              : items.length === 1
              ? 'md:col-span-10 md:col-start-2'
              : 'md:col-span-6';

            return (
              <figure key={item.id} className={`${spanClass} flex flex-col`}>
                <button
                  type="button"
                  onClick={() => onSelectFrame(idx)}
                  aria-label={`Open ${item.title} in fullscreen viewer`}
                  className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#26262E] bg-[#0D0D11] text-left transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#52525B] cursor-pointer"
                >
                  <SafeImage
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/85 border border-[#26262E] text-[#F4F4F5] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <ArrowUpRight className="w-4 h-4 text-[#FF5A1F]" aria-hidden="true" />
                  </div>
                  <figcaption className="sr-only">{item.title}</figcaption>
                </button>

                <div className="mt-3 flex items-baseline justify-between gap-4 px-1">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base font-semibold text-[#F4F4F5]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#A1A1AA]">
                      {item.categoryLabel}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      {item.captureType}
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="font-mono tabular-nums">{item.year}</span>
                    </p>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#71717A] shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              </figure>
            );
          })}
        </div>
      )}
    </section>
  );
}
