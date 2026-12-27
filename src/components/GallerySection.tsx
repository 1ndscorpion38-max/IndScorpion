import { ArrowUpRight } from 'lucide-react';
import type { GalleryItem } from '../data/galleryData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  items: GalleryItem[];
  onSelectFrame: (index: number) => void;
}

export function GallerySection({ items, onSelectFrame }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="scroll-mt-16 mx-auto max-w-6xl border-t border-[#E4E4E7] px-6 py-16 lg:px-8 lg:py-24"
    >
      <div>
        <p className="text-sm font-medium text-[#C2410C]">Image Archive</p>
        <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#0A0A0C]">
          Atom Engine Gallery
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#52525B]">
          Select any frame to open the fullscreen viewer and explore Atom Engine
          screens in sequence: Home, Engine, History, Periodic Table, and SciData.
        </p>
      </div>

      <div
        className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12"
        data-testid="gallery-grid"
      >
        {items.map((item, idx) => {
          const spanClass = idx <= 1 ? 'md:col-span-6' : 'md:col-span-4';

          return (
            <figure key={item.id} className={`${spanClass} flex flex-col`}>
              <button
                type="button"
                onClick={() => onSelectFrame(idx)}
                aria-label={`Open ${item.title} in fullscreen viewer`}
                className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] text-left transition-transform duration-200 ease-out hover:-translate-y-0.5 hover:border-[#A1A1AA] cursor-pointer"
              >
                <SafeImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 border border-[#E4E4E7] text-[#0A0A0C] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ArrowUpRight className="w-4 h-4 text-[#C2410C]" aria-hidden="true" />
                </div>
                <figcaption className="sr-only">{item.title}</figcaption>
              </button>

              <div className="mt-3 px-1">
                <h3 className="truncate font-display text-base font-semibold text-[#0A0A0C]">
                  {item.title}
                </h3>
              </div>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
