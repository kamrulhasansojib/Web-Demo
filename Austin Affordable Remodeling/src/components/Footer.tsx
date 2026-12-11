import { BUSINESS_INFO, NAV_LINKS } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="bg-[#141311] text-[#EAE2D6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Business Identity & Public Contact */}
          <div className="md:col-span-5">
            <p className="font-display text-xl font-semibold text-white mb-2">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-sm text-[#EAE2D6]/75 mb-4">{BUSINESS_INFO.location}</p>
            <div className="flex flex-col gap-1.5 text-sm">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#C5A365] hover:text-white transition-colors w-fit tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={BUSINESS_INFO.emailHref}
                className="text-[#C5A365] hover:text-white transition-colors w-fit"
              >
                {BUSINESS_INFO.email}
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wider text-white/60 mb-3">
              Navigation
            </p>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#EAE2D6]/85 hover:text-[#C5A365] transition-colors w-fit"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Unofficial Concept Disclaimer */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-white/60 mb-3">
              Concept Disclaimer
            </p>
            <p className="text-xs sm:text-sm text-[#EAE2D6]/75 leading-relaxed">
              {BUSINESS_INFO.demoNotice} This design presentation does not imply
              endorsement, sponsorship, or authorization by Austin Affordable Remodeling.
            </p>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#EAE2D6]/60">
          <p>
            &copy; {new Date().getFullYear()} Website Design Concept for{' '}
            {BUSINESS_INFO.name}.
          </p>
          <p>Public directory categories: {BUSINESS_INFO.listedCategories.join(' · ')}</p>
        </div>
      </div>
    </footer>
  );
}
