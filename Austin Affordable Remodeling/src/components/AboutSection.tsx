import { BUSINESS_INFO } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white border-b border-[#DFD6C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Balanced Architectural Image Column */}
          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-sm overflow-hidden border border-[#DFD6C8] bg-[#EAE2D6] min-h-[320px]">
              <SafeImage
                src={BUSINESS_INFO.aboutImage}
                alt="Architectural concept showing a modern residential home exterior in Austin, Texas"
                className="w-full h-full object-cover"
                fallbackLabel="Residential Architecture Concept"
              />
            </div>
          </div>

          {/* Editorial Narrative & Public Directory Summary */}
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <p className="text-xs font-semibold tracking-wider text-[#8E6E35] mb-3">
              About This Concept
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1D1B] tracking-tight mb-6"
              style={{ textWrap: 'balance' }}
            >
              Building Better Spaces for Everyday Living
            </h2>

            <p className="text-base sm:text-lg text-[#2D2B28] leading-relaxed mb-8">
              Austin Affordable Remodeling is a business name listed in an Austin-area home
              repair vendor directory. This website concept provides a modern digital
              presentation for remodeling-related services and customer enquiries.
            </p>

            {/* Clean Hairline Directory Facts (Zero fabricated metrics or claims) */}
            <dl className="border-t border-[#DFD6C8] divide-y divide-[#EAE2D6]">
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <dt className="text-xs font-semibold tracking-wide text-[#5B5750]">
                  Business Name
                </dt>
                <dd className="text-sm font-medium text-[#1E1D1B]">
                  {BUSINESS_INFO.name}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <dt className="text-xs font-semibold tracking-wide text-[#5B5750]">
                  Listed Location
                </dt>
                <dd className="text-sm font-medium text-[#1E1D1B]">
                  {BUSINESS_INFO.location}
                </dd>
              </div>
              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <dt className="text-xs font-semibold tracking-wide text-[#5B5750]">
                  Publicly Listed Categories
                </dt>
                <dd className="text-sm font-medium text-[#1E1D1B]">
                  {BUSINESS_INFO.listedCategories.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
