import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SmartImage } from './SmartImage';

interface HeroProps {
  onGetInTouch: () => void;
}

export function Hero({ onGetInTouch }: HeroProps) {
  return (
    <section
      id="home"
      className="bg-[#FAF9F6] border-b border-[#202A35]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Editorial copy and primary calls to action */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#202A35]/70 mb-5">
                <span>{BUSINESS_INFO.location}</span>
                <span aria-hidden="true" className="mx-2 text-[#202A35]/35">
                  ·
                </span>
                <span>{BUSINESS_INFO.category}</span>
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#202A35] leading-[1.1] max-w-xl text-balance">
                Looking After Your Property, One Detail at a Time.
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#202A35]/75 leading-relaxed max-w-xl">
                Property maintenance and home services designed to help keep your
                space clean, cared for, and well maintained.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#202A35] bg-[#E98B42] hover:bg-[#D67A33] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A35]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onGetInTouch}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#202A35] bg-white hover:bg-[#EFF1F3] border border-[#202A35]/20 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B42]"
                >
                  Get in Touch
                </button>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-[#202A35]/10 space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#202A35]/75 font-medium">
                <span>Handyman Services</span>
                <span aria-hidden="true" className="text-[#E98B42]">
                  /
                </span>
                <span>Cleaning</span>
                <span aria-hidden="true" className="text-[#E98B42]">
                  /
                </span>
                <span>Gardening</span>
                <span aria-hidden="true" className="text-[#E98B42]">
                  /
                </span>
                <span>Property Maintenance</span>
              </div>
              <p className="text-xs text-[#202A35]/55">
                {BUSINESS_INFO.disclaimer}
              </p>
            </div>
          </div>

          {/* Right column: Balanced full-height split photograph */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] rounded-xl overflow-hidden border border-[#202A35]/10 bg-[#EFF1F3]">
              <SmartImage
                src="/src/assets/images/hero_property_care_1796994286216.jpg"
                alt="Well-maintained classic British red brick residential property with neat front garden and clean sandstone pathway"
                fallbackTitle="Residential Property Care"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
