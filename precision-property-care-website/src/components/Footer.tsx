import { MapPin, Phone, Mail } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';

export function Footer() {
  return (
    <footer className="bg-[#202A35] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/12">
          {/* Brand summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#home"
              className="font-display text-xl font-semibold text-white tracking-tight inline-block"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-sm text-[#FAF9F6]/75 leading-relaxed max-w-sm">
              {BUSINESS_INFO.category} serving homeowners and property owners in{' '}
              {BUSINESS_INFO.location}.
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-[#FAF9F6]/70">
              <MapPin className="w-3.5 h-3.5 text-[#E98B42] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.location}</span>
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/55 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#FAF9F6]/80 hover:text-[#E98B42] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FAF9F6]/55 mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#FAF9F6]/85 hover:text-[#E98B42] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#E98B42] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 text-[#FAF9F6]/85 hover:text-[#E98B42] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#E98B42] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Unofficial concept notice */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF9F6]/65">
          <p className="font-medium text-[#FAF9F6]/85">
            {BUSINESS_INFO.disclaimer}
          </p>
          <p>
            Publicly listed details shown for demonstration · {BUSINESS_INFO.shortLocation}
          </p>
        </div>
      </div>
    </footer>
  );
}
