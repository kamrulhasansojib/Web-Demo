import { ArrowRight, MapPin } from 'lucide-react';
import { MediaImage } from './MediaImage';
import { Reveal } from './Reveal';

export function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F4F8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Visual column */}
          <Reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[320px] lg:min-h-[440px] rounded-2xl overflow-hidden border border-[#E8EEF2] bg-white">
              <MediaImage
                src="/src/assets/images/about_commercial_atrium_1796993017089.jpg"
                alt="Bright contemporary corporate atrium and shared commercial workspace in South Florida daylight"
                fallbackLabel="South Florida Commercial Interior"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#102A43]/80 to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs text-white/90">
                Architectural workspace reference · Illustrative setting
              </p>
            </div>
          </Reveal>

          {/* Editorial copy & Service Area */}
          <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium text-[#13A89E] mb-3">
              About the Business · Concept Overview
            </p>

            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43] text-balance mb-5">
              Helping Businesses Present Their Best
            </h2>

            <div className="space-y-4 text-base text-[#334E68] leading-relaxed">
              <p>
                Demure Cleaning Services is a commercial cleaning business based in South Florida,
                USA. A clean, well-presented workplace shapes how clients, partners, and staff
                experience an organization the moment they walk through the door.
              </p>
              <p>
                This website concept is designed to give prospective commercial clients a clear,
                accessible way to explore commercial cleaning capabilities and reach the business
                directly by phone or email.
              </p>
            </div>

            {/* Service Area block */}
            <div className="mt-8 p-6 rounded-xl bg-white border border-[#E8EEF2]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#13A89E]/12 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#13A89E]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#334E68]">Service Area</p>
                  <p className="font-display text-lg font-bold text-[#102A43] mt-0.5">
                    South Florida, USA
                  </p>
                  <p className="text-sm text-[#334E68] mt-1">
                    Contact the business directly to confirm coverage for your commercial location.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A43] hover:text-[#13A89E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] rounded-sm"
              >
                <span>Connect with Demure Cleaning Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
