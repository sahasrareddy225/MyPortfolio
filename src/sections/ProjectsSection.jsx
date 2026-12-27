import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, Github } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import { SectionHeader } from '../components/SectionHeader';
import { ProjectVisual } from '../components/ProjectVisual';

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKeys.includes(activeCategory));

  return (
    <section
      id="projects"
      className="relative border-t border-[#E5EAF2] bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            index="04"
            eyebrow="Featured Projects"
            title="Selected engineering work"
            description="Microservices architecture, full-stack platforms, deep learning fraud detection, and AI-powered requirement analysis."
          />

          {/* Blue-accented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="relative flex flex-wrap gap-1 rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#102D59]/75 hover:text-[#2563EB]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 z-0 rounded-xl bg-gradient-to-r from-[#102D59] to-[#2563EB] shadow-[0_6px_14px_-6px_rgba(37,99,235,0.6)]"
                    />
                  )}
                  <span className="relative z-10">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="card-blue-surface group flex h-full flex-col overflow-hidden rounded-[24px]"
              >
                {/* Distinctive Project Banner */}
                <ProjectVisual project={project} />

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#2563EB]">
                      {project.category}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#93C5FD]">
                      /{project.number}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-extrabold leading-snug text-[#102D59]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {project.description}
                  </p>

                  {/* Contributions */}
                  <div className="mt-5">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#102D59]">
                      Key Contributions
                    </p>
                    <ul className="mt-2.5 space-y-2">
                      {project.contributions.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#475569]"
                        >
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DBEAFE] text-[#2563EB]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack */}
                  <div className="mt-6 flex flex-wrap gap-1.5 pb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#DBEAFE] bg-[#F8FAFC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#102D59]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-[#E5EAF2] pt-5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#102D59] to-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_18px_-8px_rgba(37,99,235,0.6)] transition-all duration-200 hover:shadow-[0_12px_22px_-8px_rgba(16,45,89,0.55)]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#BFDBFE] bg-[#EFF6FF]/60 px-3.5 py-2 text-xs font-medium text-[#64748B]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live demo pending</span>
                      </span>
                    )}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#BFDBFE] bg-white px-4 py-2 text-xs font-semibold text-[#102D59] transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[#BFDBFE] bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#64748B]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repo link configurable</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
