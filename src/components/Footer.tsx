import type { NavTarget } from './Header';

interface FooterProps {
  onNavigate: (target: NavTarget) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mx-auto w-full max-w-6xl border-t border-[#E4E4E7] px-6 py-12 lg:px-8 lg:py-16">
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
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-[#E4E4E7] pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Ind Scorpion. All rights reserved.</p>
        <p>Visual Portfolio · Atom Engine</p>
      </div>
    </footer>
  );
}
