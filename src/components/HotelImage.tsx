import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface HotelImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  priority?: boolean;
  fallbackLabel?: string;
}

export function HotelImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  priority = false,
  fallbackLabel = 'Hotel Gulmarg',
}: HotelImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(priority);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E9E1D3] text-[#183D35]/70 px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-7 h-7 mb-2 stroke-[1.5]" aria-hidden="true" />
        <span className="font-serif text-lg text-[#183D35]">{fallbackLabel}</span>
        <span className="text-xs text-[#242824]/65 mt-1">Image unavailable</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#E9E1D3]/60 ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={priority ? 'eager' : loading}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${imgClassName}`}
      />
    </div>
  );
}
