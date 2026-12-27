interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="contact"
      className="scroll-mt-16 mx-auto max-w-6xl border-t border-[#26262E] px-6 py-12 lg:px-8 lg:py-16"
    >
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-xl font-bold tracking-tight text-[#F4F4F5]">
            Ind Scorpion
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#A1A1AA]">
            Atom Engine visual portfolio showcase. Static gallery presentation only —
            no live engine runtime or private source files are hosted here.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 text-sm text-[#A1A1AA]"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('top');
            }}
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            Back to Top
          </a>
          <a
            href="#gallery"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('gallery');
            }}
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            Gallery
          </a>
          <a
            href="#overview"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('overview');
            }}
            className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
          >
            Overview
          </a>
        </nav>
      </div>

      <div className="mt-10 flex flex-col gap-2 border-t border-[#26262E]/70 pt-6 text-xs text-[#71717A] sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {new Date().getFullYear()} Ind Scorpion. All rights reserved.</p>
        <p>Visual Portfolio · Atom Engine</p>
      </div>
    </footer>
  );
}
