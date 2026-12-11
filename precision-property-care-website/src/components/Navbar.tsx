import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/business';

interface NavbarProps {
  onRequestEnquiry: () => void;
}

export function Navbar({ onRequestEnquiry }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleEnquiryClick = () => {
    setMobileOpen(false);
    onRequestEnquiry();
  };

  return (
    <>
      {/* Static top contact bar (scrolls normally so sticky mobile header stays minimal) */}
      <div className="bg-[#202A35] text-[#FAF9F6] text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-[#FAF9F6]/90 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#E98B42] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.shortLocation}</span>
            </span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#FAF9F6]/90 hover:text-[#E98B42] transition-colors whitespace-nowrap tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B42]"
            >
              <Phone className="w-3.5 h-3.5 text-[#E98B42] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={BUSINESS_INFO.emailHref}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#FAF9F6]/90 hover:text-[#E98B42] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B42]"
            >
              <Mail className="w-3.5 h-3.5 text-[#E98B42] shrink-0" aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
          </div>
          <p className="hidden lg:block text-[#FAF9F6]/70 whitespace-nowrap">
            Unofficial Website Concept · Demonstration Only
          </p>
        </div>
      </div>

      {/* Sticky 3-zone primary navigation bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#202A35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#202A35] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B42]"
          >
            {BUSINESS_INFO.name}
          </a>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#202A35]/80"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="py-1 border-b border-transparent hover:border-[#E98B42] hover:text-[#202A35] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E98B42]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action on desktop + menu button on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleEnquiryClick}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#202A35] bg-[#E98B42] hover:bg-[#D67A33] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202A35]"
            >
              Request an Enquiry
            </button>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#202A35] hover:bg-[#EFF1F3] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E98B42]"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden bg-white border-t border-[#202A35]/10 px-4 pt-3 pb-6 space-y-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#202A35]/8">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleLinkClick}
                  className="py-3.5 text-base font-medium text-[#202A35] hover:text-[#D67A33] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="pt-2 space-y-3">
              <button
                type="button"
                onClick={handleEnquiryClick}
                className="w-full py-3 px-5 text-sm font-semibold text-[#202A35] bg-[#E98B42] hover:bg-[#D67A33] rounded-lg transition-colors cursor-pointer"
              >
                Request an Enquiry
              </button>

              <div className="pt-2 border-t border-[#202A35]/10 space-y-2 text-xs text-[#202A35]/75">
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="flex items-center gap-2 py-1 hover:text-[#202A35]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#E98B42] shrink-0" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <p className="text-[#202A35]/60">{BUSINESS_INFO.disclaimer}</p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
