import { Award, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { Reveal } from '../components/Reveal';

const ACHIEVEMENT_ICONS = {
  Trophy,
  Award,
  Users,
};

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="bg-navy-blueprint relative overflow-hidden py-20 text-white sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="Achievements & Volunteering"
          title="Recognition, programs & leadership"
          description="Highlights from competitive hackathons, cohort-based programs, and technical community leadership."
          variant="dark"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.icon] || Award;
            const isRoyal = item.tone === 'royal';

            return (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="card-glass-navy group flex h-full flex-col rounded-[24px] p-6 hover:-translate-y-1 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 ${
                        isRoyal
                          ? 'bg-[#2563EB] text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.7)]'
                          : 'bg-white/15 text-[#93C5FD] ring-1 ring-[#93C5FD]/30'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[#93C5FD]/30 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold text-[#DBEAFE]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#93C5FD]">
                    {item.event}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#DBEAFE]/85">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
