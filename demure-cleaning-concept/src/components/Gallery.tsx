import { useEffect, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { MediaImage } from './MediaImage';
import { Reveal } from './Reveal';

type GalleryCategory = 'all' | 'offices' | 'meeting' | 'reception' | 'commercial';

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  caption: string;
  image: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'office-interiors',
    title: 'Modern Office Interiors',
    category: 'offices',
    categoryLabel: 'Office Interiors',
    caption: 'Clean glass partitions, aligned workstations, and bright daytime presentation.',
    image: '/src/assets/images/service_commercial_office_1796993013625.jpg',
    alt: 'Modern corporate office interior with spotless desks and glass partitions',
  },
  {
    id: 'meeting-rooms',
    title: 'Clean Meeting Rooms',
    category: 'meeting',
    categoryLabel: 'Meeting Rooms',
    caption: 'Ordered boardroom tables and clear glazing ready for client discussions.',
    image: '/src/assets/images/gallery_meeting_room_1796993015992.jpg',
    alt: 'Spotless modern glass-walled conference room with oak table',
  },
  {
    id: 'reception-areas',
    title: 'Reception Areas',
    category: 'reception',
    categoryLabel: 'Reception Areas',
    caption: 'Welcoming front-desk stone and seating areas designed for calm first impressions.',
    image: '/src/assets/images/gallery_reception_area_1796993015653.jpg',
    alt: 'Upscale commercial lobby and reception desk with spotless stone flooring',
  },
  {
    id: 'commercial-spaces',
    title: 'Commercial Spaces',
    category: 'commercial',
    categoryLabel: 'Commercial Spaces',
    caption: 'High-traffic stone corridors and architectural entryways maintained for clarity.',
    image: '/src/assets/images/service_floor_care_1796993013590.jpg',
    alt: 'Clean modern commercial corridor with polished travertine and terrazzo floor',
  },
];

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'offices', label: 'Office Interiors' },
  { id: 'meeting', label: 'Meeting Rooms' },
  { id: 'reception', label: 'Reception Areas' },
  { id: 'commercial', label: 'Commercial Spaces' },
];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeFilter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white border-y border-[#E8EEF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#13A89E] mb-2">
                Visual Reference Gallery · Concept Inspiration Only
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43] text-balance">
                Cleaning Inspiration
              </h2>
              <p className="mt-3 text-base text-[#334E68] leading-relaxed">
                Curated architectural scenes of modern office interiors, meeting rooms, reception
                areas, and commercial spaces. These visual references illustrate workplace aesthetics
                and do not represent completed company projects.
              </p>
            </div>

            {/* Interactive category filter controls */}
            <div
              role="tablist"
              aria-label="Filter inspiration gallery by space type"
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F4F8FA] border border-[#E8EEF2] rounded-xl shrink-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] ${
                      isActive
                        ? 'bg-[#102A43] text-white shadow-sm'
                        : 'text-[#334E68] hover:text-[#102A43] hover:bg-white/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visibleItems.map((item, idx) => (
            <Reveal key={item.id} delay={0.05 * (idx + 1)}>
              <article className="group bg-[#F4F8FA] rounded-2xl border border-[#E8EEF2] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="relative block w-full aspect-[4/3] overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
                >
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#102A43]/0 group-hover:bg-[#102A43]/20 transition-colors duration-200"
                  />
                  <span className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-white/90 text-[#102A43] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-sm">
                    <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <div className="p-6">
                  <p className="text-xs font-medium text-[#13A89E] mb-1">
                    {item.categoryLabel} · Visual Inspiration
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#102A43] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#334E68] leading-relaxed">{item.caption}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox inspection dialog */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 bg-[#102A43]/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-[#E8EEF2]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8EEF2]">
              <div>
                <p className="text-xs font-medium text-[#13A89E]">
                  {selectedItem.categoryLabel} · Visual Reference Only
                </p>
                <h3
                  id="gallery-lightbox-title"
                  className="font-display text-lg font-bold text-[#102A43]"
                >
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close image preview"
                className="w-10 h-10 rounded-lg bg-[#F4F8FA] hover:bg-[#E8EEF2] text-[#102A43] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-[16/10] bg-[#102A43]">
              <MediaImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                loading="eager"
                fallbackLabel={selectedItem.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-6 py-4 bg-[#F4F8FA] border-t border-[#E8EEF2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <p className="text-sm text-[#334E68]">{selectedItem.caption}</p>
              <p className="text-xs text-[#334E68]/80 whitespace-nowrap shrink-0">
                Design Concept Reference
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
