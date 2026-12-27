import { BadgeCheck, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative overflow-hidden border-b border-[#DBEAFE] bg-[#EFF6FF] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blue-dots opacity-35"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="Certifications"
          title="Industry credentials & continuous learning"
          description="Verified certifications spanning enterprise Java, cloud fundamentals, MongoDB development, automation, and English proficiency."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 0.05}>
              <article className="card-blue-elevated group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] p-6 hover:-translate-y-1">
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-[#102D59] via-[#2563EB] to-[#93C5FD]"
                />

                <div className="pt-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#102D59] to-[#2563EB] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                      <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#102D59]">
                      {cert.code}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[17px] font-bold leading-snug text-[#102D59]">
                    {cert.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-[#64748B]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF2] pt-4">
                  {cert.year ? (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563EB]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.year}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      Certified
                    </span>
                  )}

                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#102D59] transition-colors hover:text-[#2563EB]"
                    >
                      <span>View Credential</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-[11px] font-medium text-[#94A3B8]">
                      Credential slot ready
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
