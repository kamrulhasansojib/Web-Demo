export interface NavLinkItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  directoryNote: string;
  imageSrc?: string;
  imageAlt?: string;
}

export type GalleryCategory = 'All' | 'Kitchen' | 'Bathroom' | 'Flooring' | 'Home Interiors';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  aspectNote: string;
}

export interface MessagingPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
}

export const BUSINESS_INFO = {
  name: 'Austin Affordable Remodeling',
  location: 'Austin, Texas, USA',
  phoneDisplay: '+1 512-436-0322',
  phoneHref: 'tel:+15124360322',
  email: 'businesslakeway@yahoo.com',
  emailHref: 'mailto:businesslakeway@yahoo.com',
  listedCategories: ['General Contracting', 'Roofing', 'Flooring'] as const,
  demoNotice:
    'Unofficial Website Concept — Created for Design Demonstration. Not an official business website.',
  heroImage: '/src/assets/images/hero_modern_interior_1796976778393.jpg',
  aboutImage: '/src/assets/images/gallery_exterior_renovation_1796976780587.jpg',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'home-remodeling',
    number: '01.',
    title: 'Home Remodeling',
    description:
      'Thoughtful home improvement solutions designed to refresh and improve residential spaces.',
    directoryNote: 'Residential Interior & Exterior Scope',
    imageSrc: '/src/assets/images/gallery_modern_kitchen_1796976779189.jpg',
    imageAlt: 'Concept illustration of a modern bright residential kitchen space',
  },
  {
    id: 'flooring',
    number: '02.',
    title: 'Flooring',
    description:
      'Explore flooring options that can bring a fresh look and feel to your home.',
    directoryNote: 'Publicly Listed Directory Category',
    imageSrc: '/src/assets/images/gallery_hardwood_flooring_1796976781519.jpg',
    imageAlt: 'Concept illustration of wide-plank oak and stone tile flooring',
  },
  {
    id: 'roofing',
    number: '03.',
    title: 'Roofing',
    description: 'Learn about roofing-related improvement and contracting services.',
    directoryNote: 'Publicly Listed Directory Category',
    imageSrc: '/src/assets/images/gallery_exterior_renovation_1796976780587.jpg',
    imageAlt: 'Concept illustration of residential roofing and exterior architecture',
  },
  {
    id: 'general-contracting',
    number: '04.',
    title: 'General Contracting',
    description:
      'Professional project coordination and general contracting-related services.',
    directoryNote: 'Publicly Listed Directory Category',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Kitchen',
  'Bathroom',
  'Flooring',
  'Home Interiors',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'kitchen-concept',
    title: 'Bright Open-Concept Kitchen',
    category: 'Kitchen',
    subtitle: 'Design Inspiration · Natural Stone & Warm Millwork',
    imageSrc: '/src/assets/images/gallery_modern_kitchen_1796976779189.jpg',
    imageAlt: 'Design inspiration showing an off-white modern kitchen with stone island and oak floors',
    aspectNote: 'Concept Imagery',
  },
  {
    id: 'bathroom-concept',
    title: 'Spa-Inspired Primary Bath',
    category: 'Bathroom',
    subtitle: 'Design Inspiration · Travertine & Warm Walnut',
    imageSrc: '/src/assets/images/gallery_bathroom_renovation_1796976780847.jpg',
    imageAlt: 'Design inspiration of a modern bathroom with glass shower and floating wood vanity',
    aspectNote: 'Concept Imagery',
  },
  {
    id: 'flooring-concept',
    title: 'Hardwood & Limestone Transitions',
    category: 'Flooring',
    subtitle: 'Design Inspiration · Wide-Plank Oak & Tile',
    imageSrc: '/src/assets/images/gallery_hardwood_flooring_1796976781519.jpg',
    imageAlt: 'Design inspiration featuring white oak flooring meeting honed limestone tile',
    aspectNote: 'Concept Imagery',
  },
  {
    id: 'interior-living-concept',
    title: 'Custom Living Room Millwork',
    category: 'Home Interiors',
    subtitle: 'Design Inspiration · Built-In Shelving & Lighting',
    imageSrc: '/src/assets/images/gallery_home_interior_1796976779191.jpg',
    imageAlt: 'Design inspiration of an updated living room with beige built-in cabinetry and fireplace',
    aspectNote: 'Concept Imagery',
  },
  {
    id: 'interior-greatroom-concept',
    title: 'Sunlit Living & Dining Flow',
    category: 'Home Interiors',
    subtitle: 'Design Inspiration · Natural Daylight & Plaster Walls',
    imageSrc: '/src/assets/images/hero_modern_interior_1796976778393.jpg',
    imageAlt: 'Design inspiration showing an open living and dining room with steel-framed windows',
    aspectNote: 'Concept Imagery',
  },
  {
    id: 'exterior-roofing-concept',
    title: 'Residential Exterior & Roofline',
    category: 'Home Interiors',
    subtitle: 'Design Inspiration · Limestone, Cedar & Roofing',
    imageSrc: '/src/assets/images/gallery_exterior_renovation_1796976780587.jpg',
    imageAlt: 'Design inspiration showing a residential home exterior with clean rooflines and stonework',
    aspectNote: 'Concept Imagery',
  },
];

export const WHY_CHOOSE_PILLARS: MessagingPillar[] = [
  {
    id: 'clear-communication',
    number: '01',
    title: 'Clear Communication',
    summary:
      'Proposed messaging highlighting straightforward project conversations, responsive enquiries, and transparent next steps from initial outreach.',
  },
  {
    id: 'project-focused',
    number: '02',
    title: 'Project-Focused Approach',
    summary:
      'Proposed messaging centered on structured planning, attentive scheduling, and keeping each residential space organized throughout the work.',
  },
  {
    id: 'home-improvement',
    number: '03',
    title: 'Home Improvement Solutions',
    summary:
      'Proposed messaging presenting general contracting, roofing, and flooring categories together for homeowners exploring multi-area updates.',
  },
];
