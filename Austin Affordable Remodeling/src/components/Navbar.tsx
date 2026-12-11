import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO, NAV_LINKS } from '../data/siteContent';

interface NavbarProps {
  onRequestEstimateClick: () => void;
}

export function Navbar({ onRequestEstimateClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const handleEstimateClick = () => {
    setMobileMenuOpen(false);
    onRequestEstimateClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#DFD6C8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#1E1D1B] whitespace-nowrap shrink-0 hover:text-[#8E6E35] transition-colors"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5B5750]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1E1D1B] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#8E6E35] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleEstimateClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide text-white bg-[#1E1D1B] hover:bg-[#8E6E35] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Request an Estimate
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#1E1D1B] hover:bg-[#EAE2D6]/60 rounded-sm transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#DFD6C8] bg-[#FAF8F4] px-4 py-5"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="px-3 py-3 text-base font-medium text-[#1E1D1B] hover:bg-[#F2ECE3] rounded-sm transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-[#DFD6C8]">
              <button
                type="button"
                onClick={handleEstimateClick}
                className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#1E1D1B] hover:bg-[#8E6E35] rounded-sm transition-colors cursor-pointer min-h-[44px]"
              >
                Request an Estimate
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
