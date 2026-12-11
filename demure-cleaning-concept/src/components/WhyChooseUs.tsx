import { Eye, MessageSquare, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Attention to Detail',
    icon: Eye,
    description:
      'Consistent visual polish across shared surfaces, entryways, glass partitions, and high-touch workspace areas helps offices look orderly from morning opening through evening close.',
  },
  {
    number: '02',
    title: 'A Clean and Welcoming Environment',
    icon: Sparkles,
    description:
      'Well-kept commercial spaces support everyday comfort for teams and create an immediate sense of care when clients, partners, or guests step inside.',
  },
  {
    number: '03',
    title: 'Communication That Matters',
    icon: MessageSquare,
    description:
      'Clear, straightforward coordination around scheduling preferences, building access, and workplace priorities helps commercial teams feel heard and supported.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-20 lg:py-28 bg-white border-y border-[#E8EEF2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial proposition */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs sm:text-sm font-medium text-[#13A89E] mb-3">
              Proposed Brand Messaging · Concept Positioning
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43] text-balance mb-5">
              A Professional Approach to Cleaner Spaces
            </h2>
            <p className="text-base text-[#334E68] leading-relaxed mb-6">
              The principles alongside this overview illustrate proposed brand messaging for
              Demure Cleaning Services. They reflect how a commercial cleaning provider can frame
              its standards—and are presented as concept positioning rather than verified
              guarantees.
            </p>
            <div className="p-5 rounded-xl bg-[#F4F8FA] border border-[#E8EEF2]">
              <p className="text-xs font-semibold text-[#102A43] mb-1">
                Concept Transparency Note
              </p>
              <p className="text-xs sm:text-sm text-[#334E68] leading-relaxed">
                Specific service commitments, schedules, and operational policies should always be
                confirmed directly with Demure Cleaning Services.
              </p>
            </div>
          </Reveal>

          {/* Right numbered editorial pillars */}
          <div className="lg:col-span-7 divide-y divide-[#E8EEF2] border-y border-[#E8EEF2]">
            {APPROACH_PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.number} delay={0.06 * (index + 1)}>
                  <article className="py-8 sm:py-9 flex flex-col sm:flex-row gap-5 sm:gap-7 items-start">
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-display text-sm font-bold text-[#13A89E] tabular-nums">
                        {pillar.number}.
                      </span>
                      <div className="w-11 h-11 rounded-xl bg-[#F4F8FA] border border-[#E8EEF2] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#102A43]" aria-hidden="true" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-[#102A43] mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#334E68] leading-relaxed">
                        {pillar.description}
                      </p>
                      <p className="text-xs text-[#334E68]/75 mt-3">
                        Proposed Brand Messaging · Subject to Business Confirmation
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
