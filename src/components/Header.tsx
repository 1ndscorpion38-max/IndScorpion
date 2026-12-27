import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { EMBLEM_IMAGE } from '../data/galleryData';
import { SafeImage } from './SafeImage';

export type NavTarget = 'top' | 'gallery' | 'documentation' | 'contact';

interface HeaderProps {
  activeView: 'home' | 'documentation';
  onNavigate: (target: NavTarget) => void;
}

const NAV_LINKS: { id: Exclude<NavTarget, 'top'>; label: string }[] = [
  { id: 'gallery', label: 'Gallery' },
  { id: 'documentation', label: 'Documentation' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (target: NavTarget) => {
    setMenuOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-[#0A0A0C] whitespace-nowrap shrink-0 hover:text-[#C2410C] transition-colors"
        >
          <SafeImage
            src={EMBLEM_IMAGE.src}
            alt=""
            fallbackTitle="Ind Scorpion"
            className="h-7 w-7 rounded-full object-contain"
          />
          <span>Ind Scorpion</span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#52525B]"
        >
          {NAV_LINKS.map((link) => {
            const isDocActive = link.id === 'documentation' && activeView === 'documentation';
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isDocActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  isDocActive
                    ? 'text-[#0A0A0C] border-[#FF5A1F]'
                    : 'border-transparent hover:text-[#0A0A0C] hover:border-[#FF5A1F]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex md:hidden items-center justify-center w-10 h-10 rounded-lg border border-[#E4E4E7] text-[#0A0A0C] hover:border-[#FF5A1F] transition-colors cursor-pointer"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="md:hidden border-t border-[#E4E4E7] bg-[#FAFAFA] px-6 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isDocActive = link.id === 'documentation' && activeView === 'documentation';
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isDocActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`flex min-h-[44px] items-center text-sm font-medium border-b border-[#E4E4E7] last:border-b-0 transition-colors ${
                    isDocActive
                      ? 'text-[#C2410C]'
                      : 'text-[#0A0A0C] hover:text-[#C2410C]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
