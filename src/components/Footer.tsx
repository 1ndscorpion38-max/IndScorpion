import type { NavTarget } from './Header';

interface FooterProps {
  onNavigate: (target: NavTarget) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="contact"
      className="mx-auto w-full max-w-6xl scroll-mt-20 border-t border-[#E4E4E7] px-6 py-12 lg:px-8 lg:py-16"
    >
      <div className="mb-10 border-b border-[#E4E4E7] pb-10">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#0A0A0C] sm:text-3xl">
          Interested in Atom Engine?
        </h2>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <a
            href="mailto:1nd.scorpion.38@gmail.com"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#FF5A1F] px-6 py-2.5 text-sm font-semibold text-[#0A0A0C] hover:bg-[#FF713D] transition-colors whitespace-nowrap shrink-0"
          >
            Email me
          </a>
          <span className="text-sm text-[#3F3F46] select-all">
            1nd.scorpion.38@gmail.com
          </span>
          <a
            href="https://x.com/creatorbichchhu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#52525B] underline decoration-[#E4E4E7] underline-offset-4 hover:text-[#0A0A0C] hover:decoration-[#FF5A1F] transition-colors whitespace-nowrap"
          >
            X
          </a>
        </div>
      </div>

      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-bold tracking-tight text-[#0A0A0C]">
            Ind Scorpion
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#52525B]">
            Atom Engine visual portfolio showcase.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 text-sm text-[#52525B]"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            className="hover:text-[#0A0A0C] transition-colors whitespace-nowrap"
          >
            Back to Top
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('gallery');
            }}
            className="hover:text-[#0A0A0C] transition-colors whitespace-nowrap"
          >
            Gallery
          </a>
          <a
            href="#documentation"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('documentation');
            }}
            className="hover:text-[#0A0A0C] transition-colors whitespace-nowrap"
          >
            Documentation
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact');
            }}
            className="hover:text-[#0A0A0C] transition-colors whitespace-nowrap"
          >
            Contact
          </a>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-[#E4E4E7] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Ind Scorpion. All rights reserved.</p>
        <p>Visual Portfolio · Atom Engine</p>
      </div>
    </footer>
  );
}
