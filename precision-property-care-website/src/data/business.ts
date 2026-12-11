export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: 'wrench' | 'droplets' | 'leaf' | 'building';
}

export const BUSINESS_INFO = {
  name: 'Precision Property Care',
  location: 'Prescot, England, United Kingdom',
  shortLocation: 'Prescot, UK',
  email: 'precisionpropertycare1@outlook.com',
  phone: '+44 7903 312215',
  phoneHref: 'tel:+447903312215',
  emailHref: 'mailto:precisionpropertycare1@outlook.com',
  category: 'Property Maintenance and Home Services',
  disclaimer:
    'Unofficial Website Concept — Created for Design Demonstration. Not an official business website.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Our Approach', href: '#approach' },
  { label: 'Contact', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'handyman',
    number: '01',
    title: 'Handyman Services',
    description:
      'Help with everyday property maintenance and general household tasks.',
    image: '/src/assets/images/service_handyman_1796994286932.jpg',
    imageAlt:
      'Interior residential woodwork, brass door hardware, and a wooden spirit level resting on an oak windowsill',
    iconName: 'wrench',
  },
  {
    id: 'cleaning',
    number: '02',
    title: 'Cleaning Services',
    description:
      'Cleaning support to help keep residential and property spaces fresh and presentable.',
    image: '/src/assets/images/service_cleaning_1796994289208.jpg',
    imageAlt:
      'Spotless contemporary British kitchen and dining room with clean oak floors and bright sash windows',
    iconName: 'droplets',
  },
  {
    id: 'gardening',
    number: '03',
    title: 'Gardening Services',
    description:
      'Gardening and outdoor maintenance to help keep outdoor spaces looking cared for.',
    image: '/src/assets/images/service_gardening_1796994289911.jpg',
    imageAlt:
      'Well-tended English residential garden with mown striped lawn, clipped hedges, and clean stone patio',
    iconName: 'leaf',
  },
  {
    id: 'maintenance',
    number: '04',
    title: 'Property Maintenance',
    description:
      'General property care and maintenance support for everyday needs.',
    image: '/src/assets/images/service_maintenance_1796994289940.jpg',
    imageAlt:
      'Traditional British brick exterior with clean painted timber windows, neat guttering, and side gate',
    iconName: 'building',
  },
];
