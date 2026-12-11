import { Mail, MapPin, Phone } from 'lucide-react';

export function AnnouncementBar() {
  return (
    <div className="bg-[#102A43] text-white/90 border-b border-white/10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-white/90 whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 text-[#13A89E] shrink-0" aria-hidden="true" />
            <span>South Florida, USA</span>
          </span>
          <a
            href="mailto:demurecleaningservicesfl@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-[#13A89E] transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] rounded-sm"
          >
            <Mail className="w-3.5 h-3.5 text-[#13A89E] shrink-0" aria-hidden="true" />
            <span>demurecleaningservicesfl@gmail.com</span>
          </a>
          <a
            href="tel:+19548343380"
            className="inline-flex items-center gap-1.5 hover:text-[#13A89E] transition-colors duration-150 whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#13A89E] rounded-sm"
          >
            <Phone className="w-3.5 h-3.5 text-[#13A89E] shrink-0" aria-hidden="true" />
            <span>+1 954-834-3380</span>
          </a>
        </div>

        <p className="text-[11px] text-white/70 whitespace-nowrap">
          Unofficial Website Concept — Created for Design Demonstration
        </p>
      </div>
    </div>
  );
}
