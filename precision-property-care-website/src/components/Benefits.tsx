import { Home, Wrench, ClipboardCheck } from 'lucide-react';

const BENEFIT_ITEMS = [
  {
    number: '01',
    title: 'Keep Your Property Presentable',
    description:
      'Consistent cleaning, tidy outdoor areas, and cared-for surfaces help residential properties stay clean, welcoming, and orderly day to day.',
    icon: Home,
  },
  {
    number: '02',
    title: 'Take Care of Everyday Maintenance',
    description:
      'Staying on top of routine household tasks and small maintenance jobs helps keep rooms, fixtures, and garden areas working as they should.',
    icon: Wrench,
  },
  {
    number: '03',
    title: 'Make Home Upkeep Easier',
    description:
      'Having practical support across handyman work, cleaning, gardening, and general maintenance simplifies ongoing residential care.',
    icon: ClipboardCheck,
  },
] as const;

export function Benefits() {
  return (
    <section className="bg-[#202A35] text-[#FAF9F6] py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-12 border-b border-white/12">
          <p className="text-xs sm:text-sm font-medium text-[#E98B42] mb-3">
            Everyday Property Upkeep
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
            Why Property Owners Need Regular Care
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
          {BENEFIT_ITEMS.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.number}
                className="bg-[#283442] rounded-xl border border-white/10 p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="text-xs font-semibold text-[#FAF9F6]/60 tabular-nums">
                      {item.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#202A35] border border-white/10 flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-[#E98B42]" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white tracking-tight text-balance">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#FAF9F6]/78 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
