import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { ResumeButton } from './ResumeButton';

export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);

      const scrollPos = window.scrollY + 130;
      let current = 'home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
        current = 'contact';
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (event, id) => {
    event.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveId(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#DBEAFE] bg-white/90 shadow-[0_8px_30px_-20px_rgba(16,45,89,0.28)] backdrop-blur-xl'
          : 'border-b border-[#E5EAF2]/60 bg-[#F8FAFC]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Mark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          aria-label="Go to top — Singireddy Sahasra Reddy"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#102D59] via-[#1D4ED8] to-[#4776E6] font-display text-sm font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(16,45,89,0.55)] ring-1 ring-[#93C5FD]/40 transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-[15px] font-extrabold leading-none tracking-tight text-[#102D59]">
              Sahasra<span className="text-[#2563EB]">.</span>
            </span>
            <span className="mt-0.5 hidden font-mono text-[10px] font-medium text-[#64748B] sm:block">
              dev portfolio
            </span>
          </div>
        </a>

        {/* Desktop Nav Pill */}
        <nav
          aria-label="Primary navigation"
          className="relative hidden items-center gap-0.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF]/75 p-1 shadow-[inset_0_1px_2px_rgba(16,45,89,0.03)] lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'text-[#102D59]'
                    : 'text-[#475569] hover:text-[#2563EB]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 z-0 rounded-full border border-[#BFDBFE] bg-white shadow-[0_2px_8px_rgba(16,45,89,0.08)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop Action */}
        <div className="hidden items-center lg:flex">
          <ResumeButton size="sm" variant="primary" label="Resume" />
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#102D59] transition-colors hover:bg-[#DBEAFE] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#DBEAFE] bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] text-[#2563EB] ring-1 ring-[#DBEAFE]'
                        : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#102D59]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <div className="mt-2 border-t border-[#E5EAF2] pt-3">
                <ResumeButton variant="primary" className="w-full" />
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
