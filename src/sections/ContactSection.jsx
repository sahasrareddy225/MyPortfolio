import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_PROFILES } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';
import { SocialIcon } from '../components/SocialLinks';
import { ResumeButton } from '../components/ResumeButton';

export function ContactSection() {
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API may be unavailable; mailto/tel remain directly usable
    }
  };

  return (
    <section
      id="contact"
      className="bg-contact-royal relative overflow-hidden py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#93C5FD]/15 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Let's connect and build something meaningful"
          description="Open to Software Engineer Intern, SDE Intern, and collaborative software development opportunities. Reach out anytime via email, phone, or LinkedIn."
          align="center"
          variant="dark"
        />

        <Reveal delay={0.08} className="mt-12">
          <div className="rounded-[28px] border border-white/15 bg-white/[0.07] p-6 shadow-[0_30px_70px_-28px_rgba(11,31,63,0.65)] backdrop-blur-xl sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Direct Contact */}
              <div className="space-y-4 lg:col-span-7">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    Direct Contact
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-[28px]">
                    {PERSONAL_INFO.fullName}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#DBEAFE]/85">
                    {PERSONAL_INFO.availabilityText}
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-4 transition-colors hover:border-[#93C5FD]/50 hover:bg-white/[0.12]">
                  <a
                    href={PERSONAL_INFO.emailHref}
                    className="group flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#102D59]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#93C5FD]">Email</p>
                      <p className="truncate font-mono text-sm font-medium text-white group-hover:text-[#DBEAFE]">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:border-[#93C5FD] hover:bg-white/20"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-4 transition-colors hover:border-[#93C5FD]/50 hover:bg-white/[0.12]">
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="group flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[#93C5FD]">Phone</p>
                      <p className="font-mono text-sm font-medium text-white group-hover:text-[#DBEAFE]">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PERSONAL_INFO.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:border-[#93C5FD] hover:bg-white/20"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/[0.08] p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-[#93C5FD]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#93C5FD]">Location</p>
                    <p className="text-sm font-medium text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={PERSONAL_INFO.emailHref}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#102D59] shadow-[0_12px_28px_-12px_rgba(11,31,63,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EFF6FF]"
                  >
                    <Mail className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Send an Email</span>
                  </a>
                  <ResumeButton variant="glass" label="Download Resume" />
                </div>
              </div>

              {/* Right: Developer Profiles */}
              <div className="flex flex-col justify-between border-t border-white/15 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    Developer Profiles
                  </p>
                  <p className="mt-1.5 text-sm text-[#DBEAFE]/80">
                    Explore my repositories, coding profiles, and professional network.
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {SOCIAL_PROFILES.map((profile) => {
                      const isConfigured = Boolean(profile.url);

                      if (isConfigured) {
                        return (
                          <a
                            key={profile.id}
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between rounded-2xl border border-white/15 bg-white/[0.08] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#93C5FD]/60 hover:bg-white/[0.15]"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-[#DBEAFE] transition-colors group-hover:bg-white group-hover:text-[#102D59]">
                                <SocialIcon id={profile.id} className="h-4 w-4" />
                              </div>
                              <div>
                                <p className="text-sm font-bold text-white">
                                  {profile.label}
                                </p>
                                <p className="font-mono text-[11px] text-[#93C5FD]/90">
                                  {profile.handle}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight
                              className="h-4 w-4 text-[#93C5FD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                              aria-hidden="true"
                            />
                          </a>
                        );
                      }

                      return (
                        <div
                          key={profile.id}
                          aria-disabled="true"
                          className="flex items-center justify-between rounded-2xl border border-dashed border-white/20 bg-white/[0.04] px-4 py-3"
                        >
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-[#93C5FD]/60">
                              <SocialIcon id={profile.id} className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white/75">
                                {profile.label}
                              </p>
                              <p className="font-mono text-[11px] text-[#93C5FD]/60">
                                Link configurable in data
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium text-[#DBEAFE]/70">
                            Not set
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
