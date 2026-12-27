import { useCallback, useMemo, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { OverviewSection } from './components/OverviewSection';
import { GALLERY_ITEMS, type GalleryCategory } from './data/galleryData';
import { filterGalleryItems, stepLightboxIndex } from './utils/galleryLogic';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const visibleItems = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, activeCategory),
    [activeCategory]
  );

  const handleNavigate = useCallback((sectionId: string) => {
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCategoryChange = useCallback((category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(-1);
  }, []);

  const handleOpenFrame = useCallback((index: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(index);
  }, []);

  const handleOpenFeatured = useCallback(() => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setActiveCategory('all');
    setLightboxIndex(0);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(-1);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === 'function') {
      window.setTimeout(() => trigger.focus(), 0);
    }
  }, []);

  const handleStepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) => stepLightboxIndex(prev, delta, visibleItems.length));
    },
    [visibleItems.length]
  );

  return (
    <div className="min-h-screen bg-[#08080A] text-[#F4F4F5] flex flex-col">
      <Header onNavigate={handleNavigate} />

      <main className="flex-1">
        <Hero
          onExploreGallery={() => handleNavigate('gallery')}
          onViewFeatured={handleOpenFeatured}
          totalFrames={GALLERY_ITEMS.length}
        />

        <GallerySection
          activeCategory={activeCategory}
          items={visibleItems}
          onCategoryChange={handleCategoryChange}
          onSelectFrame={handleOpenFrame}
        />

        <OverviewSection />
      </main>

      <Footer onNavigate={handleNavigate} />

      {lightboxIndex >= 0 && (
        <LightboxModal
          items={visibleItems}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onStep={handleStepLightbox}
        />
      )}
    </div>
  );
}
