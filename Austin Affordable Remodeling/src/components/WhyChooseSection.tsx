import { WHY_CHOOSE_PILLARS } from '../data/siteContent';

export function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#1E1D1B] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Concept Positioning */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#C5A365] mb-3">
              Proposed Website Messaging
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-5"
              style={{ textWrap: 'balance' }}
            >
              A Clear, Confidence-Building Presentation
            </h2>
            <p className="text-sm sm:text-base text-[#EAE2D6]/85 leading-relaxed">
              The themes outlined here represent proposed website messaging created for
              this design demonstration, illustrating how a homeowner-friendly remodeling
              site can structure its value pillars once reviewed and approved by the
              business.
            </p>
          </div>

          {/* Right Column: Structured Editorial Pillars */}
          <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-8"
              >
                <span className="font-display text-2xl font-semibold text-[#C5A365] tabular-nums shrink-0">
                  {pillar.number}.
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#EAE2D6]/80 leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
