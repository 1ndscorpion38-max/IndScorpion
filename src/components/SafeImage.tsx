import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { isSafeMediaUrl } from '../utils/security';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Atom Engine Frame',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const safeSrc = isSafeMediaUrl(src) ? src : '';

  if (!safeSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#141418] text-[#A1A1AA] border border-[#26262E] p-6 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#FF5A1F] mb-2" aria-hidden="true" />
        <span className="text-sm font-medium text-[#F4F4F5]">{fallbackTitle}</span>
        <span className="text-xs text-[#A1A1AA] mt-1">Visual preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`transition-opacity duration-300 ease-out ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
