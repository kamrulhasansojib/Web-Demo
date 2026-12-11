import { ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteContent';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[580px] lg:min-h-[680px] flex items-center bg-[#1E1D1B] overflow-hidden"
    >
      {/* Background architectural home interior image */}
      <div className="absolute inset-0">
        <SafeImage
          src={BUSINESS_INFO.heroImage}
          alt="Modern spacious residential living and dining interior with oak floors and daylight windows"
          className="w-full h-full object-cover object-center"
          fallbackLabel="Modern Residential Interior Concept"
        />
        {/* Measured contrast scrim for 4.5:1+ AA legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#141311]/90 via-[#141311]/70 to-[#141311]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141311]/75 via-transparent to-[#141311]/25"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">
          {/* Quiet unboxed regional & category metadata */}
          <p className="text-xs sm:text-sm font-medium tracking-wider text-[#C5A365] mb-5">
            <span>{BUSINESS_INFO.location}</span>
            <span aria-hidden="true" className="mx-2 text-[#DFD6C8]/50">
              ·
            </span>
            <span>General Contracting</span>
            <span aria-hidden="true" className="mx-2 text-[#DFD6C8]/50">
              ·
            </span>
            <span>Roofing</span>
            <span aria-hidden="true" className="mx-2 text-[#DFD6C8]/50">
              ·
            </span>
            <span>Flooring</span>
          </p>

          <h1
            className="font-display text-white font-semibold tracking-tight leading-[1.1] mb-6"
            style={{
              fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
              textWrap: 'balance',
            }}
          >
            Transform Your Home. Improve Your Everyday Living.
          </h1>

          <p className="text-base sm:text-lg text-[#EAE2D6] leading-relaxed max-w-xl mb-9 font-normal tracking-[0.01em]">
            Explore home improvement and remodeling possibilities with a clean,
            professional approach.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#1E1D1B] bg-[#C5A365] hover:bg-[#D4B67D] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white border border-white/40 hover:border-white hover:bg-white/10 rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
