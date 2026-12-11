import { Wrench, Droplets, Leaf, Building2, ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/business';
import { SmartImage } from './SmartImage';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['iconName'] }) {
  switch (name) {
    case 'wrench':
      return <Wrench className="w-5 h-5 text-[#202A35]" aria-hidden="true" />;
    case 'droplets':
      return <Droplets className="w-5 h-5 text-[#202A35]" aria-hidden="true" />;
    case 'leaf':
      return <Leaf className="w-5 h-5 text-[#202A35]" aria-hidden="true" />;
    case 'building':
      return <Building2 className="w-5 h-5 text-[#202A35]" aria-hidden="true" />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="bg-white py-20 sm:py-24 border-b border-[#202A35]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#202A35]/10">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#202A35]/65 mb-3">
              Publicly Listed Service Areas
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#202A35] text-balance">
              Practical Services for Your Property
            </h2>
          </div>
          <p className="text-sm text-[#202A35]/70 max-w-md leading-relaxed">
            These categories reflect the publicly listed offerings for Precision
            Property Care. Specific tasks, scope, and availability must be
            confirmed directly by the business.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-[#FAF9F6] rounded-xl border border-[#202A35]/10 overflow-hidden flex flex-col transition-colors duration-200 hover:border-[#202A35]/25"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFF1F3]">
                <SmartImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-semibold text-[#202A35]/55 tabular-nums">
                      {service.number}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#EFF1F3] flex items-center justify-center">
                      <ServiceIcon name={service.iconName} />
                    </div>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#202A35] tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-base text-[#202A35]/75 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#202A35]/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202A35] hover:text-[#D67A33] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B42]"
                  >
                    <span>Explore service</span>
                    <ArrowUpRight className="w-4 h-4 text-[#E98B42]" aria-hidden="true" />
                  </button>
                  <span className="text-xs text-[#202A35]/55">
                    Enquire to confirm scope
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
