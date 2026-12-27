import type { GalleryCategory, GalleryItem } from '../data/galleryData';

export function filterGalleryItems(
  items: readonly GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'all') {
    return [...items];
  }
  return items.filter((item) => item.category === category);
}

export function stepLightboxIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return -1;
  const safeCurrent = currentIndex < 0 ? 0 : currentIndex % total;
  return (safeCurrent + delta + total) % total;
}

export function formatFrameCounter(index: number, total: number): string {
  if (total <= 0 || index < 0) return '00 / 00';
  const current = String(Math.min(index + 1, total)).padStart(2, '0');
  const max = String(total).padStart(2, '0');
  return `${current} / ${max}`;
}
