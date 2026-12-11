import { MapPin, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SmartImage } from './SmartImage';

export function About() {
  return (
    <section
      id="about"
      className="bg-[#FAF9F6] py-20 sm:py-24 border-b border-[#202A35]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual anchor */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="aspect-[3/4] max-h-[540px] w-full rounded-xl overflow-hidden border border-[#202A35]/10 bg-[#EFF1F3]">
              <SmartImage
                src="/src/assets/images/gallery_interior_care_1796994291734.jpg"
                alt="Freshly maintained residential hallway with painted wall panelling and natural oak staircase"
                fallbackTitle="Care and Attention for Every Property"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Editorial copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className="text-xs sm:text-sm font-medium text-[#202A35]/65 mb-3">
              About the Business
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202A35] text-balance leading-tight">
              Care and Attention for Every Property
            </h2>

            <div className="mt-6 space-y-5 text-base sm:text-lg text-[#202A35]/80 leading-relaxed">
              <p>
                Based in {BUSINESS_INFO.location},{' '}
                <strong className="font-semibold text-[#202A35]">
                  {BUSINESS_INFO.name}
                </strong>{' '}
                provides practical property maintenance and home services for
                homeowners and property owners looking for reliable support with
                everyday upkeep.
              </p>
              <p>
                From general handyman tasks and interior cleaning to garden care
                and routine property maintenance, the focus is on helping keep
                indoor and outdoor spaces tidy, functional, and well presented.
              </p>
              <p className="text-base text-[#202A35]/70">
                To discuss a specific task or check current availability in
                Prescot and the surrounding area, enquiries can be made directly
                by phone or email.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#202A35]/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-medium text-[#202A35]/55 mb-1">
                  Location
                </p>
                <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#202A35]">
                  <MapPin className="w-4 h-4 text-[#E98B42] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.location}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#202A35]/55 mb-1">
                  Service Focus
                </p>
                <p className="text-sm font-semibold text-[#202A35]">
                  {BUSINESS_INFO.category}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#202A35] hover:text-[#D67A33] transition-colors"
              >
                <span>View contact details</span>
                <ArrowRight className="w-4 h-4 text-[#E98B42]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
