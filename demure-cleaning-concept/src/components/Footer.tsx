import { Mail, MapPin, Phone } from 'lucide-react';

const FOOTER_NAV = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-choose-us' },
  { label: 'About', href: '#about' },
  { label: 'Cleaning Inspiration', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#102A43] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-display text-xl font-bold tracking-tight text-white inline-block mb-4"
            >
              Demure Cleaning Services
            </a>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm mb-5">
              Commercial cleaning services presentation for South Florida, USA. Built as an
              independent design concept showcasing modern corporate cleaning presentation.
            </p>
            <p className="inline-flex items-center gap-2 text-sm text-white/85">
              <MapPin className="w-4 h-4 text-[#13A89E] shrink-0" aria-hidden="true" />
              <span>South Florida, USA</span>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-[#5EEAD4] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] rounded-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <a
                href="mailto:demurecleaningservicesfl@gmail.com"
                className="flex items-center gap-2.5 hover:text-[#5EEAD4] transition-colors duration-150 break-all"
              >
                <Mail className="w-4 h-4 text-[#13A89E] shrink-0" aria-hidden="true" />
                <span>demurecleaningservicesfl@gmail.com</span>
              </a>

              <a
                href="tel:+19548343380"
                className="flex items-center gap-2.5 hover:text-[#5EEAD4] transition-colors duration-150 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#13A89E] shrink-0" aria-hidden="true" />
                <span>+1 954-834-3380</span>
              </a>
            </div>
          </div>
        </div>

        {/* Unofficial Concept Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/70">
          <p className="font-medium text-white/90">
            Unofficial Website Concept — Created for Design Demonstration. Not an official business
            website.
          </p>
          <p className="whitespace-nowrap">South Florida, USA · Commercial Cleaning</p>
        </div>
      </div>
    </footer>
  );
}
