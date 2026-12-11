import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryItem,
} from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedItem) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1 && filteredItems.length > 1) {
          setSelectedItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (event.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1 && filteredItems.length > 1) {
          setSelectedItem(
            filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, filteredItems]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (!selectedItem || filteredItems.length <= 1) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === selectedItem.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredItems.length
        : (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F2ECE3] border-b border-[#DFD6C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Clear Inspiration Notice */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8E6E35] mb-3">
              Design Inspiration
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1D1B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Inspiration for Your Next Home Project
            </h2>
          </div>

          <p className="text-sm text-[#5B5750] max-w-md leading-relaxed">
            Curated remodeling aesthetics for design inspiration only. These images showcase
            general residential styles and are not represented as completed projects by Austin
            Affordable Remodeling.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Design Inspiration Categories"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EAE2D6] border border-[#DFD6C8] rounded-sm mb-10"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  isActive
                    ? 'bg-[#1E1D1B] text-white'
                    : 'text-[#5B5750] hover:text-[#1E1D1B] hover:bg-[#FAF8F4]/70'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="bg-white border border-[#DFD6C8] rounded-sm overflow-hidden group flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`Inspect ${item.title} design inspiration`}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE2D6] cursor-pointer text-left block"
              >
                <SafeImage
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover editorial-image-zoom"
                  fallbackLabel={item.title}
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 bg-[#1E1D1B]/80 text-white rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-5 sm:p-6 flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-xs text-[#5B5750]">
                  <span className="font-medium text-[#8E6E35]">{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.aspectNote}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1E1D1B]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5B5750]">{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 bg-[#141311]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FAF8F4] border border-[#DFD6C8] rounded-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#DFD6C8] bg-white">
              <div>
                <p className="text-xs font-medium text-[#8E6E35]">
                  Design Inspiration · {selectedItem.category}
                </p>
                <h3
                  id="gallery-modal-title"
                  className="font-display text-lg sm:text-xl font-semibold text-[#1E1D1B]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="w-10 h-10 inline-flex items-center justify-center text-[#1E1D1B] hover:bg-[#EAE2D6] rounded-sm transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[65vh] w-full bg-[#1E1D1B] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                className="w-full h-full object-cover"
                fallbackLabel={selectedItem.title}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => handleStep('prev')}
                    aria-label="Previous inspiration image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#1E1D1B]/80 hover:bg-[#1E1D1B] text-white rounded-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep('next')}
                    aria-label="Next inspiration image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center bg-[#1E1D1B]/80 hover:bg-[#1E1D1B] text-white rounded-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-[#F2ECE3] border-t border-[#DFD6C8] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5B5750]">
              <span>{selectedItem.subtitle}</span>
              <span>Concept inspiration photo — not a completed company project</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
