import { Briefcase, Calendar, CheckCircle2, Globe } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="relative bg-[#F8FAFC] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="Experience"
          title="Internship & collaborative engineering"
          description="Practical experience delivering web platform features inside a collaborative Git-based team workflow."
        />

        <div className="relative mt-12 space-y-6 before:absolute before:bottom-4 before:left-[17px] before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-[#102D59] before:via-[#2563EB] before:to-[#BFDBFE] sm:before:left-[21px]">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.06} className="relative pl-12 sm:pl-14">
              {/* Timeline marker */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-7 flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#102D59] to-[#2563EB] text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.5)] ring-4 ring-[#EFF6FF] sm:h-11 sm:w-11"
              >
                <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>

              <article className="card-blue-elevated overflow-hidden rounded-[26px]">
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Deep Navy Meta Panel */}
                  <div className="bg-navy-blueprint flex flex-col justify-between p-6 text-white sm:p-8 md:col-span-4">
                    <div>
                      <span className="inline-flex items-center rounded-full border border-[#93C5FD]/35 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#DBEAFE]">
                        Internship
                      </span>
                      <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-[#93C5FD]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-xs font-medium text-[#DBEAFE]">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
                        <span className="font-mono">{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Globe className="h-3.5 w-3.5 text-[#93C5FD]" aria-hidden="true" />
                        <span>{exp.workMode}</span>
                      </div>
                    </div>
                  </div>

                  {/* White Responsibilities Panel */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-8">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        Role Overview
                      </p>
                      <p className="mt-2 text-sm font-medium leading-relaxed text-[#475569] sm:text-[15px]">
                        {exp.summary}
                      </p>

                      <ul className="mt-6 space-y-3.5">
                        {exp.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[#172033] sm:text-[15px]"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB]">
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap gap-2 border-t border-[#E5EAF2] pt-5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#102D59]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
