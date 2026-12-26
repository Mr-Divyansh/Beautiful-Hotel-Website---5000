import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../config/hotel';
import { HotelImage } from './HotelImage';
import { Reveal } from './Reveal';

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 lg:py-32 bg-[#FFFFFF]"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#183D35] mb-4">
              Photo Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.01em] text-[#183D35] mb-3"
            >
              A Glimpse of Hotel Gulmarg.
            </h2>
            <p className="text-sm leading-relaxed text-[#242824]/70">
              Temporary illustrative hospitality imagery is displayed below and
              can be replaced effortlessly with original photographs from Hotel
              Gulmarg.
            </p>
          </div>

          {/* Interactive category filter controls */}
          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#F8F6F0] border border-[#E9E1D3]"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#183D35] text-[#F8F6F0]'
                      : 'text-[#242824]/75 hover:text-[#183D35] hover:bg-[#E9E1D3]/60'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View larger photo: ${item.title}`}
                className="group block w-full text-left rounded-xl overflow-hidden bg-[#F8F6F0] border border-[#E9E1D3] focus-visible:outline-2 focus-visible:outline-[#183D35] cursor-pointer"
              >
                <HotelImage
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="px-5 py-4 flex items-center justify-between gap-4 border-t border-[#E9E1D3]">
                  <span className="font-serif text-lg font-medium text-[#183D35] truncate">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#242824]/55 whitespace-nowrap shrink-0">
                    {item.category}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Animated Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#112D27]/92 backdrop-blur-sm animate-lightbox-bg"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#F8F6F0]/12 hover:bg-[#F8F6F0]/22 text-[#F8F6F0] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + visibleItems.length) %
                      visibleItems.length
                  );
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F8F6F0]/12 hover:bg-[#F8F6F0]/25 text-[#F8F6F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next photograph"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                }}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F8F6F0]/12 hover:bg-[#F8F6F0]/25 text-[#F8F6F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full animate-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-xl overflow-hidden bg-[#183D35] shadow-2xl border border-white/10">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[72vh] object-contain bg-[#112D27]"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[#F8F6F0] px-1">
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-medium">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E9E1D3]/80 mt-0.5">
                  {activePhoto.description}
                </p>
              </div>
              <span className="text-xs text-[#E9E1D3]/75 tabular-nums whitespace-nowrap">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
