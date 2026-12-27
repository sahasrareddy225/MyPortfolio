import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_PROFILES } from '../data/portfolioData';
import { ProfilePortrait } from '../components/ProfilePortrait';
import { ResumeButton } from '../components/ResumeButton';
import { HeroSocialLinks } from '../components/SocialLinks';

export function HeroSection() {
  const handleProjectsClick = (event) => {
    event.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="bg-hero-blueprint relative overflow-hidden border-b border-[#DBEAFE]"
    >
      {/* Subtle architectural blue light accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-[440px] w-[440px] rounded-full bg-[#2563EB]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-[#93C5FD]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Introduction & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#BFDBFE] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#102D59] shadow-[0_4px_14px_-6px_rgba(37,99,235,0.2)] backdrop-blur"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
              </span>
              <span>{PERSONAL_INFO.roleBadge}</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-mono text-sm font-semibold uppercase tracking-[0.12em] text-[#2563EB]"
            >
              {PERSONAL_INFO.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#102D59] sm:text-5xl lg:text-[58px]"
            >
              Singireddy{' '}
              <span className="gradient-blue-text">Sahasra Reddy</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-lg font-bold leading-snug text-[#172033]/85 sm:text-xl"
            >
              {PERSONAL_INFO.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#475569] sm:text-[17px]"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                onClick={handleProjectsClick}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#102D59] via-[#1D4ED8] to-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(37,99,235,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_32px_-12px_rgba(16,45,89,0.55)]"
              >
                <span>View My Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <ResumeButton variant="secondary" label="Download Resume" />
            </motion.div>

            {/* Social profiles + location */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-4 border-t border-[#DBEAFE] pt-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <HeroSocialLinks profiles={SOCIAL_PROFILES} />

              <div className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#102D59] ring-1 ring-[#DBEAFE]">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </motion.div>
          </div>

          {/* Right column: Blue-framed profile composition */}
          <div className="lg:col-span-5">
            <ProfilePortrait />
          </div>
        </div>
      </div>
    </section>
  );
}
