import { ArrowDownRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/galleryData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onExploreGallery: () => void;
  onViewFeatured: () => void;
  totalFrames: number;
}

export function Hero({ onExploreGallery, onViewFeatured, totalFrames }: HeroProps) {
  return (
    <section id="top" className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-24">
      {/* Split-screen hero: balanced height */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-sm font-medium text-[#FF5A1F] tracking-wide">
              Ind Scorpion · Visual Portfolio
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-bold leading-[1.03] tracking-tight text-[#F4F4F5]">
              Atom Engine in frames.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#A1A1AA]">
              A curated visual gallery of real Atom Engine screens — Home, Engine,
              History, Periodic Table, and SciData — presented cleanly with zero clutter.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreGallery}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#FF5A1F] px-6 py-2.5 text-sm font-semibold text-[#08080A] hover:bg-[#FF713D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Gallery</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onViewFeatured}
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#26262E] bg-[#111115] px-5 py-2.5 text-sm font-medium text-[#F4F4F5] hover:border-[#A1A1AA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Showcase Frame
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center">
          <button
            type="button"
            onClick={onViewFeatured}
            aria-label="Open Home Overview screenshot in fullscreen"
            className="group block w-full overflow-hidden rounded-2xl border border-[#26262E] bg-[#111115] text-left cursor-pointer transition-colors hover:border-[#52525B] focus-visible:outline-[#FF5A1F]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#0D0D11]">
              <SafeImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                fallbackTitle="Home Overview"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#26262E] bg-[#111115] px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-xs text-[#A1A1AA]">Featured Capture · 01 Home</p>
                <p className="truncate font-display text-sm font-semibold text-[#F4F4F5]">
                  Atom Engine Home Overview
                </p>
              </div>
              <span className="text-xs font-medium text-[#FF5A1F] whitespace-nowrap shrink-0">
                Inspect frame
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Clean unboxed full-width summary strip below the hero split */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#26262E] pt-8 sm:grid-cols-4">
        <div>
          <p className="text-xs text-[#A1A1AA]">Studio</p>
          <p className="mt-1 text-sm font-semibold text-[#F4F4F5]">Ind Scorpion</p>
        </div>
        <div>
          <p className="text-xs text-[#A1A1AA]">Subject</p>
          <p className="mt-1 text-sm font-semibold text-[#F4F4F5]">Atom Engine</p>
        </div>
        <div>
          <p className="text-xs text-[#A1A1AA]">Gallery</p>
          <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#F4F4F5]">
            {String(totalFrames).padStart(2, '0')} Selected Frames
          </p>
        </div>
        <div>
          <p className="text-xs text-[#A1A1AA]">Palette</p>
          <p className="mt-1 text-sm font-semibold text-[#F4F4F5]">
            Black · Grey · Orange
          </p>
        </div>
      </div>
    </section>
  );
}
