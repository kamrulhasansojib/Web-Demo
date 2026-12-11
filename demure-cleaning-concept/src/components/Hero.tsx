import { ArrowRight, Building2, MapPin, Sparkles } from 'lucide-react';
import { MediaImage } from './MediaImage';

const HERO_HIGHLIGHTS = [
  {
    icon: Building2,
    label: 'Commercial Cleaning',
    detail: 'Tailored to professional workspaces',
  },
  {
    icon: Sparkles,
    label: 'Professional Presentation',
    detail: 'Clean interiors for staff and visitors',
  },
  {
    icon: MapPin,
    label: 'South Florida',
    detail: 'Regional commercial focus',
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#102A43] text-white min-h-[600px] lg:min-h-[680px] flex flex-col justify-between"
    >
      {/* Background photograph with measured contrast scrim */}
      <div className="absolute inset-0">
        <MediaImage
          src="/src/assets/images/hero_commercial_office_1796993014389.jpg"
          alt="Spotless modern commercial office interior in South Florida with polished stone floors and glass walls"
          loading="eager"
          fallbackLabel="Modern Commercial Workspace"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#102A43]/95 via-[#102A43]/80 to-[#102A43]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#102A43]/90 via-transparent to-[#102A43]/30"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-12 lg:pb-16 flex-1 flex items-center">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#5EEAD4] mb-4">
            Commercial Cleaning Services · South Florida, USA
          </p>

          <h1
            className="font-display font-bold tracking-tight text-white text-balance leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)' }}
          >
            A Cleaner Workplace. A Better First Impression.
          </h1>

          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-8">
            Professional cleaning solutions designed to help businesses maintain cleaner, more
            welcoming work environments.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#13A89E] hover:bg-[#0E8A81] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-white/35 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Three visual highlights bar */}
      <div className="relative z-10 border-t border-white/15 bg-[#102A43]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#13A89E]/20 border border-[#13A89E]/35 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#5EEAD4]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm sm:text-base font-semibold text-white">
                      {item.label}
                    </p>
                    <p className="text-xs sm:text-sm text-white/75 mt-0.5">{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
