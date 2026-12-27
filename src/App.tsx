import { useCallback, useEffect, useRef, useState } from 'react';
import { DocumentationView } from './components/DocumentationView';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header, type NavTarget } from './components/Header';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { GALLERY_ITEMS } from './data/galleryData';
import { stepLightboxIndex } from './utils/galleryLogic';

function isDocumentationHash(hash: string): boolean {
  return hash === '#documentation' || hash.startsWith('#doc-section-');
}

export default function App() {
  const [activeView, setActiveView] = useState<'home' | 'documentation'>(() =>
    typeof window !== 'undefined' && isDocumentationHash(window.location.hash)
      ? 'documentation'
      : 'home'
  );
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      if (isDocumentationHash(window.location.hash)) {
        setActiveView('documentation');
        setLightboxIndex(-1);
      } else {
        setActiveView('home');
      }
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleNavigate = useCallback((target: NavTarget) => {
    setLightboxIndex(-1);

    if (target === 'documentation') {
      if (window.location.hash !== '#documentation') {
        window.history.pushState(null, '', '#documentation');
      }
      setActiveView('documentation');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const switchingFromDocs = activeView === 'documentation';
    if (target === 'top') {
      if (window.location.hash) {
        window.history.pushState(null, '', window.location.pathname);
      }
      setActiveView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target === 'contact') {
      if (window.location.hash !== '#contact') {
        window.history.pushState(null, '', '#contact');
      }
      window.requestAnimationFrame(() => {
        const el = document.getElementById('contact');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return;
    }

    // Navigating to #gallery
    if (window.location.hash !== '#gallery') {
      window.history.pushState(null, '', '#gallery');
    }
    setActiveView('home');
    const scrollToGallery = () => {
      const el = document.getElementById('gallery');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    if (switchingFromDocs) {
      window.requestAnimationFrame(() => window.requestAnimationFrame(scrollToGallery));
    } else {
      scrollToGallery();
    }
  }, [activeView]);

  const handleOpenFrame = useCallback((index: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  }, []);

  const handleOpenFeatured = useCallback(() => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(0);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(-1);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      window.setTimeout(() => trigger.focus(), 0);
    }
  }, []);

  const handleStepLightbox = useCallback((delta: number) => {
    setLightboxIndex((prev) => stepLightboxIndex(prev, delta, GALLERY_ITEMS.length));
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0A0A0C] flex flex-col">
      <Header activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'documentation' ? (
          <DocumentationView />
        ) : (
          <>
            <Hero
              onExploreGallery={() => handleNavigate('gallery')}
              onViewFeatured={handleOpenFeatured}
            />
            <GallerySection
              items={GALLERY_ITEMS}
              onSelectFrame={handleOpenFrame}
            />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {activeView === 'home' && lightboxIndex >= 0 && (
        <LightboxModal
          items={GALLERY_ITEMS}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onStep={handleStepLightbox}
        />
      )}
    </div>
  );
}
