import {
  Cpu,
  Database,
  Layout,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

const CATEGORY_ICONS = {
  Terminal,
  Cpu,
  Server,
  Layout,
  Database,
  Wrench,
  Sparkles,
};

const TONE_STYLES = {
  blue: {
    iconWrap: 'bg-[#DBEAFE] text-[#2563EB]',
    chip: 'border-[#E5EAF2] bg-[#F8FAFC] text-[#172033] hover:border-[#93C5FD] hover:bg-[#EFF6FF] hover:text-[#102D59]',
    bar: 'from-[#2563EB] to-[#93C5FD]',
  },
  navy: {
    iconWrap: 'bg-[#102D59] text-white',
    chip: 'border-[#E5EAF2] bg-[#F8FAFC] text-[#172033] hover:border-[#2563EB]/50 hover:bg-[#DBEAFE]/60 hover:text-[#102D59]',
    bar: 'from-[#102D59] to-[#4776E6]',
  },
  royal: {
    iconWrap: 'bg-gradient-to-br from-[#2563EB] to-[#4776E6] text-white',
    chip: 'border-[#E5EAF2] bg-[#F8FAFC] text-[#172033] hover:border-[#93C5FD] hover:bg-[#EFF6FF] hover:text-[#2563EB]',
    bar: 'from-[#1D4ED8] to-[#60A5FA]',
  },
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-[#DBEAFE] bg-[#EFF6FF] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-blue-dots opacity-40"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="02"
          eyebrow="Technical Skills"
          title="Languages, frameworks & core engineering stack"
          description="Organized across computer science fundamentals, backend systems, modern frontends, databases, tooling, and applied ML."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.icon] || Terminal;
            const styles = TONE_STYLES[category.tone] || TONE_STYLES.blue;
            const isWide = category.id === 'other';

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className={isWide ? 'sm:col-span-2 lg:col-span-3' : ''}
              >
                <div className="card-blue-elevated group relative h-full overflow-hidden rounded-[22px] p-6 hover:-translate-y-1">
                  {/* Subtle top blue accent bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-0 right-0 top-0 h-1 bg-gradient-to-r ${styles.bar}`}
                  />

                  <div className="flex items-center gap-3.5 pt-1">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-sm transition-transform duration-200 group-hover:scale-105 ${styles.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold leading-snug text-[#102D59]">
                        {category.title}
                      </h3>
                      <p className="font-mono text-[11px] font-medium text-[#64748B]">
                        {category.skills.length}{' '}
                        {category.skills.length === 1 ? 'technology' : 'technologies'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center rounded-xl border px-3 py-1.5 text-[13px] font-semibold transition-colors duration-200 ${styles.chip}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
