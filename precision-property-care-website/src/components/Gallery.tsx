import { SmartImage } from './SmartImage';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'clean-interiors',
    title: 'Fresh, Orderly Living Spaces',
    category: 'Clean Interiors',
    src: '/src/assets/images/service_cleaning_1796994289208.jpg',
    alt: 'Bright modern British kitchen and dining area with clean timber floors and stone worktops',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'garden-care',
    title: 'Trimmed Lawns & Borders',
    category: 'Garden Care',
    src: '/src/assets/images/service_gardening_1796994289911.jpg',
    alt: 'Well-tended residential English back garden with striped lawn and clipped hedges',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'home-maintenance',
    title: 'Interior Joinery & Detail',
    category: 'Home Maintenance',
    src: '/src/assets/images/service_handyman_1796994286932.jpg',
    alt: 'Interior timber door hardware and craftsman spirit level on an oak sill',
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'home-improvement',
    title: 'Exterior Brickwork & Upkeep',
    category: 'Home Improvement',
    src: '/src/assets/images/service_maintenance_1796994289940.jpg',
    alt: 'Crisp residential brick exterior, painted window frames, guttering, and timber side gate',
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-[#EFF1F3] py-20 sm:py-24 border-b border-[#202A35]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#202A35]/10">
          <div>
            <p className="text-xs sm:text-sm font-medium text-[#202A35]/65 mb-3">
              Illustrative Residential Scenes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202A35] text-balance">
              Property Care Inspiration
            </h2>
          </div>

          <p className="text-sm text-[#202A35]/70 max-w-md leading-relaxed">
            Illustrative photography showing clean interiors, home maintenance,
            garden care, and exterior upkeep. These visuals are for inspiration
            only and do not depict completed company projects.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`${item.spanClass} group relative rounded-xl overflow-hidden bg-white border border-[#202A35]/10`}
            >
              <div className={`${item.aspectClass} w-full overflow-hidden bg-[#FAF9F6]`}>
                <SmartImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#202A35]/85 via-[#202A35]/40 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#E98B42]">
                  {item.category}
                </p>
                <figcaption className="mt-1 font-display text-lg sm:text-xl font-semibold text-white">
                  {item.title}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
