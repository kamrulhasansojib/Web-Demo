import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/siteContent';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [primaryService, flooringService, roofingService, contractingService] = SERVICES;

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#FAF8F4] border-b border-[#DFD6C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8E6E35] mb-3">
              Service Scope &amp; Directory Categories
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1D1B] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Home Improvement Services
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#5B5750] max-w-md leading-relaxed">
            An overview of remodeling and contracting service areas associated with Austin
            Affordable Remodeling&apos;s Austin-area directory listing.
          </p>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Card A: Home Remodeling (Featured 7-col card with subtle side photography) */}
          <article className="lg:col-span-7 bg-white border border-[#DFD6C8] rounded-sm overflow-hidden flex flex-col md:flex-row group">
            <div className="md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden bg-[#EAE2D6]">
              {primaryService.imageSrc && (
                <SafeImage
                  src={primaryService.imageSrc}
                  alt={primaryService.imageAlt ?? primaryService.title}
                  className="w-full h-full object-cover editorial-image-zoom"
                  fallbackLabel={primaryService.title}
                />
              )}
            </div>
            <div className="md:w-1/2 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-[#5B5750] mb-4">
                  <span className="font-semibold text-[#8E6E35] tabular-nums">
                    {primaryService.number}
                  </span>
                  <span>{primaryService.directoryNote}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#1E1D1B] mb-3">
                  {primaryService.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5B5750] leading-relaxed">
                  {primaryService.description}
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-[#EAE2D6]">
                <button
                  type="button"
                  onClick={() => onSelectService(primaryService.title)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E1D1B] hover:text-[#8E6E35] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
                >
                  <span>Inquire about Home Remodeling</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Card B: Flooring (5-col card) */}
          <article className="lg:col-span-5 bg-[#F2ECE3] border border-[#DFD6C8] rounded-sm p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-[#5B5750] mb-4">
                <span className="font-semibold text-[#8E6E35] tabular-nums">
                  {flooringService.number}
                </span>
                <span>{flooringService.directoryNote}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1E1D1B] mb-3">
                {flooringService.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5B5750] leading-relaxed">
                {flooringService.description}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#DFD6C8]">
              <button
                type="button"
                onClick={() => onSelectService(flooringService.title)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E1D1B] hover:text-[#8E6E35] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                <span>Inquire about Flooring</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card C: Roofing (5-col card) */}
          <article className="lg:col-span-5 bg-[#F2ECE3] border border-[#DFD6C8] rounded-sm p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-[#5B5750] mb-4">
                <span className="font-semibold text-[#8E6E35] tabular-nums">
                  {roofingService.number}
                </span>
                <span>{roofingService.directoryNote}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#1E1D1B] mb-3">
                {roofingService.title}
              </h3>
              <p className="text-sm sm:text-base text-[#5B5750] leading-relaxed">
                {roofingService.description}
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-[#DFD6C8]">
              <button
                type="button"
                onClick={() => onSelectService(roofingService.title)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E1D1B] hover:text-[#8E6E35] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                <span>Inquire about Roofing</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card D: General Contracting (Featured 7-col dark charcoal architectural card) */}
          <article className="lg:col-span-7 bg-[#1E1D1B] text-white border border-[#2D2B28] rounded-sm p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-[#C5A365] mb-4">
                <span className="font-semibold tabular-nums">
                  {contractingService.number}
                </span>
                <span className="text-[#EAE2D6]/80">{contractingService.directoryNote}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-3">
                {contractingService.title}
              </h3>
              <p className="text-sm sm:text-base text-[#EAE2D6] leading-relaxed max-w-xl">
                {contractingService.description}
              </p>
            </div>
            <div className="pt-6 mt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#EAE2D6]/75">
                Listed under Austin-area General Contracting
              </span>
              <button
                type="button"
                onClick={() => onSelectService(contractingService.title)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5A365] hover:text-[#DFC186] transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                <span>Inquire about General Contracting</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
