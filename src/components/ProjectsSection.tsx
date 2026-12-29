import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import {
  filterProjectsByCategory,
  formatArea,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/studioLogic';
import { ARCHITECTURAL_EASE, TextMaskReveal } from './ArchitecturalMotion';
import { SafeMedia } from './SafeMedia';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem, filteredList: ProjectItem[]) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'residential', label: 'Residential' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'cultural', label: 'Cultural' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [unit, setUnit] = useState<'sqm' | 'sqft'>('sqm');

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS, activeCategory),
    [activeCategory]
  );

  return (
    <section id="projects" className="bg-[#F7F7F5] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Header & interactive filter bar */}
        <div className="flex flex-col gap-8 border-b border-[#DEDED9] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-4 text-xs font-medium text-[#5A5A55]">
              02 · Selected Works
            </p>
            <h2 className="font-serif text-[clamp(2.2rem,3.8vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.02em] text-[#141413]">
              <TextMaskReveal>
                <span>Monographs of quiet space</span>
              </TextMaskReveal>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div
              role="tablist"
              aria-label="Filter projects by discipline"
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[#EFEFED] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(option.id)}
                    className={`relative rounded-xs px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B36] ${
                      isActive ? 'text-[#F7F7F5]' : 'text-[#5A5A55] hover:text-[#141413]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                        className="absolute inset-0 rounded-xs bg-[#1B3B36]"
                      />
                    )}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#5A5A55]">
              <button
                type="button"
                onClick={() => setUnit('sqm')}
                aria-pressed={unit === 'sqm'}
                className={`py-1 font-mono transition-colors cursor-pointer ${
                  unit === 'sqm'
                    ? 'font-medium text-[#141413] underline underline-offset-4'
                    : 'text-[#5A5A55] hover:text-[#141413]'
                }`}
              >
                m²
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => setUnit('sqft')}
                aria-pressed={unit === 'sqft'}
                className={`py-1 font-mono transition-colors cursor-pointer ${
                  unit === 'sqft'
                    ? 'font-medium text-[#141413] underline underline-offset-4'
                    : 'text-[#5A5A55] hover:text-[#141413]'
                }`}
              >
                sq ft
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Portfolio Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isWide =
                activeCategory === 'all' &&
                (project.featuredSpan === 'wide' || index === 0 || index === 3);

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
                  className={isWide ? 'md:col-span-7 flex' : 'md:col-span-5 flex'}
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, filteredProjects)}
                    aria-label={`Open monograph for ${project.title}`}
                    className="group flex w-full flex-col text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#1B3B36]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#E8E7E3] md:aspect-auto md:h-[400px] lg:h-[460px]">
                      <SafeMedia
                        src={project.image}
                        alt={project.alt}
                        title={project.title}
                        blueprintVariant={project.blueprintVariant}
                        className="h-full w-full"
                        imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    <div className="mt-5 flex flex-1 items-start justify-between gap-4 border-b border-[#DEDED9] pb-5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#5A5A55]">
                          <span>{project.location}</span>
                          <span aria-hidden="true">·</span>
                          <span className="capitalize">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {formatArea(project.areaSqm, unit)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{project.year}</span>
                        </div>

                        <h3 className="mt-2 font-serif text-2xl font-normal tracking-tight text-[#141413] transition-colors group-hover:text-[#1B3B36] md:text-[28px]">
                          {project.title}
                        </h3>

                        <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-[#5A5A55]">
                          {project.summary}
                        </p>
                      </div>

                      <span className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DEDED9] text-[#141413] transition-all duration-300 group-hover:border-[#1B3B36] group-hover:bg-[#1B3B36] group-hover:text-[#F7F7F5]">
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
