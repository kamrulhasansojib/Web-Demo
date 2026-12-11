import { ArrowRight } from 'lucide-react';

const PROCESS_STEPS = [
  {
    step: 'Step 1',
    title: 'Get in Touch',
    description:
      'Tell us what kind of property support you are looking for.',
  },
  {
    step: 'Step 2',
    title: 'Discuss Your Requirements',
    description: 'Share the details of the work you need.',
  },
  {
    step: 'Step 3',
    title: 'Discuss the Next Steps',
    description:
      'Contact the business to confirm availability and arrangements.',
  },
] as const;

export function Process() {
  return (
    <section
      id="approach"
      className="bg-white py-20 sm:py-24 border-b border-[#202A35]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#202A35]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#202A35]/65 mb-3">
              How Enquiries Work
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202A35] text-balance">
              Our Approach
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#202A35] hover:text-[#D67A33] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Start an enquiry</span>
            <ArrowRight className="w-4 h-4 text-[#E98B42]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="bg-[#FAF9F6] rounded-xl border border-[#202A35]/10 p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#202A35]/10">
                  <span className="text-xs font-semibold text-[#202A35]/60 uppercase tracking-wider tabular-nums">
                    {item.step}
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#E98B42] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl sm:text-2xl font-semibold text-[#202A35] tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-3 text-base text-[#202A35]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
