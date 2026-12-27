import { EMBLEM_IMAGE, OVERVIEW_PILLARS } from '../data/galleryData';
import { SafeImage } from './SafeImage';

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="scroll-mt-16 mx-auto max-w-6xl border-t border-[#26262E] px-6 py-16 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        {/* Identity Logo Holder */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[#26262E] bg-[#111115] p-8 sm:p-10 aspect-square max-w-md mx-auto lg:mx-0 flex items-center justify-center">
            <SafeImage
              src={EMBLEM_IMAGE.src}
              alt={EMBLEM_IMAGE.alt}
              fallbackTitle="Ind Scorpion Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <p className="mt-4 text-xs text-[#A1A1AA] max-w-md mx-auto lg:mx-0">
            Ind Scorpion Official Logo · Black, Grey, White &amp; Orange
          </p>
        </div>

        {/* Visual direction copy & hairline list */}
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#FF5A1F]">Visual Direction</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#F4F4F5]">
            Built strictly around image clarity.
          </h2>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#A1A1AA]">
            This portfolio focuses exclusively on visual presentation — letting Atom
            Engine frames speak without unnecessary controls, runtime demos, or
            distracting UI layers.
          </p>

          <div className="mt-10 divide-y divide-[#26262E] border-t border-b border-[#26262E]">
            {OVERVIEW_PILLARS.map((pillar) => (
              <div key={pillar.index} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                <span className="font-mono text-xs tabular-nums text-[#FF5A1F] sm:col-span-1 pt-0.5">
                  {pillar.index}.
                </span>
                <div className="sm:col-span-11">
                  <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
