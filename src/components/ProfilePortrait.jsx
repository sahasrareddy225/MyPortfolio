import { useState } from 'react';
import { motion } from 'framer-motion';
import { Braces, GraduationCap, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function ProfilePortrait() {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[360px] sm:max-w-[410px]"
    >
      {/* Offset deep navy + royal blue architectural backplate */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 -right-4 h-full w-full rounded-[32px] bg-gradient-to-br from-[#102D59] via-[#1D4ED8] to-[#4776E6] shadow-[0_28px_60px_-24px_rgba(16,45,89,0.5)]"
      />
      {/* Subtle pale blue accent plane */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-3.5 -top-3.5 h-28 w-28 rounded-3xl border border-[#93C5FD]/60 bg-[#DBEAFE]/65"
      />

      {/* Primary portrait frame */}
      <div className="relative overflow-hidden rounded-[28px] border border-[#DBEAFE] bg-white p-3 shadow-[0_24px_56px_-24px_rgba(16,45,89,0.28)]">
        {/* Top chrome header strip for editorial tech identity */}
        <div className="mb-2.5 flex items-center justify-between px-1">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#102D59]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#93C5FD]" />
          </div>
          <span className="font-mono text-[10px] font-medium text-[#64748B]">
            sahasra.profile
          </span>
        </div>

        <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE] ring-1 ring-[#DBEAFE]">
          {!imageError ? (
            <img
              src={PERSONAL_INFO.profileImage}
              alt={`Portrait of ${PERSONAL_INFO.fullName}`}
              onError={() => setImageError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-between p-6 text-center">
              <div className="flex w-full items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#2563EB]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  public/images
                </span>
                <Braces className="h-4 w-4 text-[#4776E6]" aria-hidden="true" />
              </div>

              <div className="my-auto flex flex-col items-center">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] bg-gradient-to-br from-[#102D59] via-[#1D4ED8] to-[#4776E6] shadow-[0_20px_40px_-14px_rgba(16,45,89,0.5)]">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                    {PERSONAL_INFO.initials}
                  </span>
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2.5 rounded-[34px] border border-dashed border-[#2563EB]/35"
                  />
                </div>
                <p className="mt-5 font-display text-lg font-bold text-[#102D59]">
                  {PERSONAL_INFO.shortName}
                </p>
                <p className="mt-1 max-w-[230px] text-xs leading-relaxed text-[#64748B]">
                  Place your portrait at{' '}
                  <code className="rounded border border-[#BFDBFE] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#2563EB]">
                    public/images/profile.jpg
                  </code>
                </p>
              </div>

              <div className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#DBEAFE] bg-white/85 px-3 py-2 text-[11px] font-medium text-[#102D59]">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                <span>Hyderabad, India</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Academic Badge (subtle gentle float) */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0, y: [0, -5, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.36 },
          x: { duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
        }}
        className="absolute -left-5 bottom-8 hidden rounded-2xl border border-[#BFDBFE] bg-white/95 px-4 py-2.5 shadow-[0_18px_36px_-14px_rgba(16,45,89,0.28)] backdrop-blur sm:flex sm:items-center sm:gap-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#102D59] to-[#2563EB] text-white">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B]">
            CGPA · B.Tech CSE
          </p>
          <p className="font-display text-sm font-extrabold text-[#102D59]">9.93 / 10</p>
        </div>
      </motion.div>

      {/* Floating Stack Badge */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0, y: [0, 5, 0] }}
        transition={{
          opacity: { duration: 0.5, delay: 0.44 },
          x: { duration: 0.5, delay: 0.44, ease: [0.22, 1, 0.36, 1] },
          y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1.0 },
        }}
        className="absolute -right-5 top-14 hidden rounded-2xl border border-[#93C5FD]/35 bg-[#102D59] px-3.5 py-2 shadow-[0_18px_36px_-14px_rgba(16,45,89,0.45)] sm:flex sm:items-center sm:gap-2"
      >
        <span className="h-2 w-2 rounded-full bg-[#93C5FD]" aria-hidden="true" />
        <span className="font-mono text-[11px] font-medium text-white">
          Java · Spring Boot · React
        </span>
      </motion.div>
    </motion.div>
  );
}
