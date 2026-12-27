import {
  Calendar,
  Code2,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  ABOUT_PILLARS,
  EDUCATION,
  PERSONAL_INFO,
} from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

const PILLAR_ICONS = {
  GraduationCap,
  Code2,
  Layers,
  Compass,
};

export function AboutSection() {
  return (
    <section id="about" className="relative bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="About & Education"
          title="Strong computer science fundamentals, built into real software"
          description="Combining consistent academic performance with practical Java, DSA, backend API, and full-stack development experience."
        />

        {/* Signature Deep Navy Snapshot Strip */}
        <Reveal delay={0.05} className="mt-10">
          <div className="bg-navy-blueprint overflow-hidden rounded-[26px] border border-[#1E40AF]/40 p-6 shadow-[0_24px_56px_-26px_rgba(16,45,89,0.5)] sm:p-8">
            <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="lg:px-6 lg:first:pl-2 lg:last:pr-2">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#93C5FD]">
                    {item.label}
                  </p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-white sm:text-[28px]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#DBEAFE]/80">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Two-column editorial narrative + Education timeline */}
        <div className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12">
          {/* Left: Narrative & Engineering Pillars */}
          <Reveal className="lg:col-span-6">
            <div className="card-blue-elevated flex h-full flex-col justify-between rounded-[26px] p-6 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                  Profile Summary
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#102D59]">
                  About Me
                </h3>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">
                  {PERSONAL_INFO.summary}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_PILLARS.map((pillar, index) => {
                  const Icon = PILLAR_ICONS[pillar.icon] || Code2;
                  const isNavy = index % 2 === 1;
                  return (
                    <div
                      key={pillar.id}
                      className="rounded-2xl border border-[#E5EAF2] bg-[#F8FAFC] p-4 transition-all duration-200 hover:border-[#93C5FD] hover:bg-[#EFF6FF]/60"
                    >
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                          isNavy
                            ? 'bg-[#102D59] text-white'
                            : 'bg-[#DBEAFE] text-[#2563EB]'
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h4 className="mt-3 font-display text-sm font-bold text-[#102D59]">
                        {pillar.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Right: Education Timeline */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="card-blue-elevated flex h-full flex-col rounded-[26px] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#102D59]">
                  Education
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#2563EB]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Academic Track
                </span>
              </div>

              <div className="relative mt-7 flex-1 space-y-6 before:absolute before:bottom-3 before:left-[11px] before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-[#102D59] before:via-[#2563EB] before:to-[#BFDBFE]">
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="relative pl-9">
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-1.5 flex h-[24px] w-[24px] items-center justify-center rounded-full border-2 bg-white shadow-sm ${
                        edu.current ? 'border-[#2563EB]' : 'border-[#93C5FD]'
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          edu.current ? 'bg-[#102D59]' : 'bg-[#4776E6]'
                        }`}
                      />
                    </span>

                    <div className="rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF]/60 to-white p-5 transition-all duration-200 hover:border-[#93C5FD] hover:shadow-[0_10px_24px_-16px_rgba(16,45,89,0.2)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#2563EB]">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {edu.duration}
                        </span>
                        {edu.current && (
                          <span className="rounded-full bg-[#102D59] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                            Currently Pursuing
                          </span>
                        )}
                      </div>

                      <h4 className="mt-3 font-display text-base font-bold leading-snug text-[#102D59]">
                        {edu.institution}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-[#475569]">
                        {edu.degree}
                      </p>

                      <div className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#64748B]">
                        <MapPin className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        <span>{edu.location}</span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {edu.scores.map((score) => (
                          <div
                            key={score.label}
                            className="inline-flex items-center gap-2 rounded-xl border border-[#BFDBFE] bg-white px-3.5 py-1.5 text-xs shadow-[0_1px_2px_rgba(16,45,89,0.04)]"
                          >
                            <span className="text-[#64748B]">{score.label}:</span>
                            <span className="font-mono font-bold text-[#102D59]">
                              {score.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
