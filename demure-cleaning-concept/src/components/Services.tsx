import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Droplets,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { MediaImage } from './MediaImage';
import { Reveal } from './Reveal';

interface SuggestedService {
  id: string;
  title: string;
  description: string;
  icon: typeof Briefcase;
  image?: string;
  imageAlt?: string;
  visualPattern: 'office' | 'facility' | 'floor' | 'restroom';
}

const SUGGESTED_SERVICES: SuggestedService[] = [
  {
    id: 'office-cleaning',
    title: 'Office Cleaning',
    description:
      'Routine workspace upkeep for workstations, conference rooms, break areas, and shared desks to support daily workplace readiness.',
    icon: Briefcase,
    visualPattern: 'office',
  },
  {
    id: 'facility-cleaning',
    title: 'Facility Cleaning',
    description:
      'Structured care for lobbies, corridors, common entrances, and multi-suite commercial buildings where presentation matters.',
    icon: Building2,
    visualPattern: 'facility',
  },
  {
    id: 'floor-care',
    title: 'Floor Care',
    description:
      'Careful surface maintenance designed for stone, terrazzo, tile, and commercial flooring in high-traffic business corridors.',
    icon: Layers,
    image: '/src/assets/images/service_floor_care_1796993013590.jpg',
    imageAlt: 'Spotless contemporary commercial building corridor with gleaming polished stone flooring',
    visualPattern: 'floor',
  },
  {
    id: 'restroom-cleaning',
    title: 'Restroom Cleaning',
    description:
      'Focused sanitation and fixture care for commercial restrooms to help maintain clean, comfortable facilities for staff and guests.',
    icon: Droplets,
    visualPattern: 'restroom',
  },
];

function ArchitecturalVisual({ pattern }: { pattern: SuggestedService['visualPattern'] }) {
  return (
    <div className="relative w-full h-48 bg-[#F4F8FA] border-b border-[#E8EEF2] overflow-hidden flex items-center justify-center">
      <svg
        aria-hidden="true"
        className="w-full h-full text-[#102A43]"
        viewBox="0 0 400 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${pattern}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              stroke="#102A43"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="400" height="200" fill={`url(#grid-${pattern})`} />

        {pattern === 'office' && (
          <g stroke="#102A43" strokeWidth="1.4" strokeOpacity="0.45">
            <rect x="64" y="42" width="272" height="116" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
            <line x1="64" y1="78" x2="336" y2="78" strokeOpacity="0.2" />
            <rect x="92" y="96" width="68" height="42" rx="2" stroke="#13A89E" strokeOpacity="0.85" />
            <rect x="176" y="96" width="68" height="42" rx="2" />
            <rect x="260" y="96" width="52" height="42" rx="2" />
            <circle cx="126" cy="59" r="6" stroke="#13A89E" strokeOpacity="0.85" />
            <line x1="150" y1="59" x2="290" y2="59" strokeOpacity="0.3" />
          </g>
        )}

        {pattern === 'facility' && (
          <g stroke="#102A43" strokeWidth="1.4" strokeOpacity="0.45">
            <rect x="76" y="34" width="248" height="132" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
            <line x1="154" y1="34" x2="154" y2="166" strokeOpacity="0.25" />
            <line x1="246" y1="34" x2="246" y2="166" strokeOpacity="0.25" />
            <rect x="168" y="54" width="64" height="92" rx="2" stroke="#13A89E" strokeOpacity="0.85" />
            <line x1="94" y1="72" x2="136" y2="72" />
            <line x1="94" y1="100" x2="136" y2="100" />
            <line x1="264" y1="72" x2="306" y2="72" />
            <line x1="264" y1="100" x2="306" y2="100" />
          </g>
        )}

        {pattern === 'restroom' && (
          <g stroke="#102A43" strokeWidth="1.4" strokeOpacity="0.45">
            <rect x="82" y="38" width="236" height="124" rx="4" fill="#FFFFFF" fillOpacity="0.85" />
            <circle cx="144" cy="84" r="22" stroke="#13A89E" strokeOpacity="0.85" />
            <circle cx="200" cy="84" r="22" stroke="#13A89E" strokeOpacity="0.6" />
            <circle cx="256" cy="84" r="22" stroke="#13A89E" strokeOpacity="0.35" />
            <line x1="112" y1="132" x2="288" y2="132" strokeOpacity="0.3" />
            <line x1="144" y1="124" x2="144" y2="140" />
            <line x1="200" y1="124" x2="200" y2="140" />
            <line x1="256" y1="124" x2="256" y2="140" />
          </g>
        )}
      </svg>
      <span className="absolute bottom-3 right-3 text-[11px] font-medium text-[#334E68]/80 bg-white/90 px-2.5 py-1 rounded border border-[#E8EEF2]">
        Architectural Scope Illustration
      </span>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F4F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12 lg:mb-14">
            <p className="text-xs sm:text-sm font-medium text-[#13A89E] mb-2">
              Service Overview · South Florida, USA
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43] text-balance">
              Cleaning Solutions for Your Business
            </h2>
            <p className="mt-4 text-base text-[#334E68] leading-relaxed">
              Demure Cleaning Services is presented around its confirmed commercial cleaning focus,
              alongside suggested service categories below that require confirmation directly with
              the business.
            </p>
          </div>
        </Reveal>

        {/* Confirmed Business Category Card */}
        <Reveal delay={0.05}>
          <article className="bg-white rounded-2xl border border-[#E8EEF2] shadow-sm overflow-hidden mb-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-[360px]">
                <MediaImage
                  src="/src/assets/images/service_commercial_office_1796993013625.jpg"
                  alt="Spotless modern corporate office suite with glass partitions and clean workstations"
                  fallbackLabel="Commercial Cleaning Environments"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#13A89E]/12 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5 text-[#13A89E]" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold text-[#13A89E]">
                      Confirmed Business Category · Primary Offering
                    </p>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#102A43] mb-4">
                    Commercial Cleaning
                  </h3>

                  <p className="text-base text-[#334E68] leading-relaxed mb-6">
                    Commercial cleaning is the confirmed core category for Demure Cleaning Services
                    in South Florida. Structured cleaning support helps workplaces maintain tidy,
                    consistent, and welcoming environments for employees, clients, and visitors.
                  </p>

                  <div className="pt-5 border-t border-[#E8EEF2] text-sm text-[#334E68] space-y-2">
                    <p>
                      <span className="font-semibold text-[#102A43]">Focus:</span> Commercial
                      workplaces and business interiors
                    </p>
                    <p>
                      <span className="font-semibold text-[#102A43]">Region:</span> South Florida,
                      USA
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#102A43] hover:bg-[#1B3A57] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E]"
                  >
                    <span>Request Commercial Cleaning Info</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        {/* Suggested Service Categories Requiring Confirmation */}
        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E8EEF2]">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#102A43]">
                Suggested Commercial Service Categories
              </h3>
              <p className="text-sm text-[#334E68] mt-1.5 max-w-2xl">
                The service categories below are shown as concept proposals and require direct
                confirmation from Demure Cleaning Services regarding exact availability and scope.
              </p>
            </div>
            <p className="text-xs font-medium text-[#334E68] whitespace-nowrap shrink-0">
              Pending Business Confirmation
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SUGGESTED_SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={0.05 * (index + 1)}>
                <article className="h-full bg-white rounded-xl border border-[#E8EEF2] overflow-hidden flex flex-col hover:border-[#13A89E]/45 transition-colors duration-150">
                  {service.image ? (
                    <div className="w-full h-48 overflow-hidden border-b border-[#E8EEF2]">
                      <MediaImage
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <ArchitecturalVisual pattern={service.visualPattern} />
                  )}

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-lg bg-[#F4F8FA] border border-[#E8EEF2] flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-[#13A89E]" aria-hidden="true" />
                        </div>
                        <p className="text-xs font-medium text-[#334E68]">
                          Suggested Category · Requires Confirmation
                        </p>
                      </div>

                      <h4 className="font-display text-xl font-bold text-[#102A43] mb-2.5">
                        {service.title}
                      </h4>

                      <p className="text-sm sm:text-base text-[#334E68] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E8EEF2]">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A43] hover:text-[#13A89E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] rounded-sm"
                      >
                        <span>Confirm availability with business</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
