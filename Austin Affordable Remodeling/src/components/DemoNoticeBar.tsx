import { BUSINESS_INFO } from '../data/siteContent';

export function DemoNoticeBar() {
  return (
    <div
      role="note"
      aria-label="Website Concept Notice"
      className="bg-[#1E1D1B] text-[#EAE2D6] border-b border-white/10 px-4 py-2 text-center"
    >
      <p className="text-xs tracking-wide font-normal leading-relaxed max-w-6xl mx-auto">
        {BUSINESS_INFO.demoNotice}
      </p>
    </div>
  );
}
