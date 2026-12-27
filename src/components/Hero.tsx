import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/galleryData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreGallery: () => void;
  onViewFeatured: () => void;
}

export function Hero({ onExploreGallery, onViewFeatured }: HeroProps) {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-sm font-medium text-[#C2410C] tracking-wide">
              Ind Scorpion · Visual Portfolio
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-[#0A0A0C]">
              Atom Engine in frames.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#52525B]">
              A curated visual gallery of real Atom Engine screens — Home, Engine,
              History, Periodic Table, and SciData.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreGallery}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF5A1F] px-6 py-2.5 text-sm font-semibold text-[#0A0A0C] hover:bg-[#FF713D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Gallery</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <button
            type="button"
            onClick={onViewFeatured}
            aria-label="Open Home Overview screenshot in fullscreen"
            className="group block w-full overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F4F4F5] text-left cursor-pointer transition-colors hover:border-[#A1A1AA] focus-visible:outline-[#FF5A1F]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F4F5]">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                fallbackTitle="Home Overview"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
            </div>
            <div className="border-t border-[#E4E4E7] bg-white px-5 py-3.5">
              <p className="truncate font-display text-sm font-semibold text-[#0A0A0C]">
                Atom Engine Home Overview
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
