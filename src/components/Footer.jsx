import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B1F3F] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-9 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#4776E6] font-display text-xs font-extrabold text-white ring-1 ring-[#93C5FD]/40">
              {PERSONAL_INFO.initials}
            </span>
            <p className="font-display text-sm font-bold text-white">
              {PERSONAL_INFO.fullName}
            </p>
          </div>
          <p className="mt-2 text-xs text-[#93C5FD]/80">
            © {year} {PERSONAL_INFO.fullName}. Designed &amp; built with React, Vite, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#DBEAFE]/85">
          {NAV_LINKS.slice(0, 5).map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="transition-colors hover:text-[#93C5FD]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#93C5FD]/50 hover:bg-white/20"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
