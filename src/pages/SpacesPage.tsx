import { useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ARCHITECTURAL_EASE, TextMaskReveal } from '../components/ArchitecturalMotion';
import { ClosingMonolith } from '../components/ClosingMonolith';
import { HERO_IMAGE, MATERIAL_FLATLAY_IMAGE, PROJECTS } from '../data/studioData';
import type { PageRoute } from '../utils/router';
import {
  filterProjectsByCategory,
  formatArea,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/studioLogic';

interface SpacesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

const CATEGORIES: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'residential', label: 'Residential' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'cultural', label: 'Cultural' },
];

function getProjectPlate(project: ProjectItem): { src: string; monochrome: boolean } {
  if (project.image) {
    return { src: project.image, monochrome: false };
  }
  return {
    src: project.id === 'bredgade-house' ? HERO_IMAGE.src : MATERIAL_FLATLAY_IMAGE.src,
    monochrome: true,
  };
}

export function SpacesPage({ onNavigate, onOpenInquiry }: SpacesPageProps) {
  const [category, setCategory] = useState<'all' | ProjectCategory>('all');
  const [viewMode, setViewMode] = useState<'cinema' | 'ledger'>('cinema');
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  // Smooth spring-tracked floating image preview for Ledger mode
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRotate = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 210, damping: 24, mass: 0.6 });
  const previewY = useSpring(rawY, { stiffness: 210, damping: 24, mass: 0.6 });
  const previewRotate = useSpring(rawRotate, { stiffness: 180, damping: 22 });

  const lastMouseX = useRef(0);

  const handleLedgerMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const dx = event.clientX - lastMouseX.current;
    lastMouseX.current = event.clientX;
    rawX.set(Math.min(event.clientX + 28, window.innerWidth - 360));
    rawY.set(Math.max(88, Math.min(event.clientY - 120, window.innerHeight - 260)));
    rawRotate.set(Math.max(-6, Math.min(6, dx * 0.25)));
  };

  const handleRowMouseEnter = (
    project: ProjectItem,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const targetX = Math.min(event.clientX + 28, window.innerWidth - 360);
    const targetY = Math.max(88, Math.min(event.clientY - 120, window.innerHeight - 260));
    if (!hoveredProject) {
      previewX.jump(targetX);
      previewY.jump(targetY);
      rawX.jump(targetX);
      rawY.jump(targetY);
      rawRotate.jump(0);
    } else {
      rawX.set(targetX);
      rawY.set(targetY);
    }
    lastMouseX.current = event.clientX;
    setHoveredProject(project);
  };

  const filtered = useMemo(
    () => filterProjectsByCategory(PROJECTS, category),
    [category]
  );

  const openProject = (project: ProjectItem) => {
    onNavigate({ page: 'project', projectId: project.id });
  };

  return (
    <div className="min-h-screen w-full bg-[#090A0B] text-[#F7F7F5]">
      {/* Monumental Editorial Exhibition Header */}
      <section
        ref={heroRef}
        className="relative flex min-h-[68vh] w-full flex-col justify-end overflow-hidden border-b border-white/10 pt-28 pb-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={PROJECTS[0].image}
            alt=""
            className="h-full w-full scale-105 object-cover opacity-22 grayscale contrast-115"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/70 to-[#090A0B]/88" />
        </div>

        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-14 will-change-transform"
        >
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Selected Archive · 2024 — 2026
          </p>
          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <TextMaskReveal immediate>
              <h1 className="font-serif text-[clamp(3.8rem,9.5vw,8.6rem)] font-normal leading-[0.88] tracking-[-0.035em] text-[#F7F7F5]">
                Spaces<span className="italic text-[#E4DFD3]">.</span>
              </h1>
            </TextMaskReveal>
            <p className="max-w-[44ch] text-sm leading-[1.7] text-[#C8CECB] md:text-base">
              Six architectural commissions shaped by northern daylight, carved stone, and
              disciplined timber joinery across Europe and Japan.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Whisper-Thin Index Controls (zero boxed chrome) */}
      <div className="sticky top-16 z-30 w-full border-b border-white/10 bg-[#090A0B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center md:px-14">
          <div className="flex w-full items-center gap-4 overflow-x-auto pb-0.5 sm:w-auto sm:gap-6 sm:overflow-visible" role="tablist" aria-label="Filter spaces">
            {CATEGORIES.map((item) => {
              const active = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(item.id)}
                  className={`relative shrink-0 pb-1 text-[11px] font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer whitespace-nowrap sm:text-xs ${
                    active ? 'text-[#F7F7F5]' : 'text-[#8D928E] hover:text-[#D9DDD9]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="spaces-category-underline"
                      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                      className="absolute right-0 bottom-0 left-0 h-px bg-[#9FC2BA]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-5">
            {(['cinema', 'ledger'] as const).map((mode) => {
              const active = viewMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`relative pb-1 font-mono text-[10px] tracking-[0.18em] uppercase transition-colors cursor-pointer ${
                    active ? 'text-[#9FC2BA]' : 'text-[#7F8480] hover:text-[#F7F7F5]'
                  }`}
                >
                  {mode === 'cinema' ? 'Cinema Plates' : 'Ledger'}
                  {active && (
                    <motion.span
                      layoutId="spaces-mode-underline"
                      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                      className="absolute right-0 bottom-0 left-0 h-px bg-[#9FC2BA]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <AnimatePresence mode="wait">
        {viewMode === 'cinema' ? (
          <motion.section
            key={`cinema-${category}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            className="mx-auto w-full max-w-[1600px] px-6 py-16 md:px-14 md:py-24"
          >
            <div className="grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-12">
              {filtered.map((project, idx) => {
                const plate = getProjectPlate(project);
                const isWide = idx % 3 === 0;
                const colClass = isWide
                  ? 'md:col-span-8'
                  : idx % 3 === 1
                  ? 'md:col-span-4 md:mt-20'
                  : 'md:col-span-6 md:col-start-4';

                return (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{
                      duration: 0.72,
                      delay: (idx % 2) * 0.08,
                      ease: ARCHITECTURAL_EASE,
                    }}
                    className={`group flex flex-col ${colClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      data-cursor="Open"
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#121415] text-left cursor-pointer"
                    >
                      <img
                        src={plate.src}
                        alt={project.alt}
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                          plate.monochrome
                            ? 'grayscale contrast-125 brightness-[0.65]'
                            : 'brightness-[0.9]'
                        }`}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
                      {plate.monochrome && (
                        <span className="pointer-events-none absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.2em] text-[#E4DFD3] uppercase">
                          Archive Study
                        </span>
                      )}
                      <span className="pointer-events-none absolute top-5 right-5 font-mono text-[10px] tracking-[0.18em] text-[#F7F7F5]/80 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>

                    <div className="mt-5 flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                      <div>
                        <button
                          type="button"
                          onClick={() => openProject(project)}
                          className="font-serif text-[clamp(1.65rem,2.6vw,2.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#F7F7F5] transition-colors group-hover:text-[#9FC2BA] cursor-pointer text-left"
                        >
                          {project.title}
                        </button>
                        <p className="mt-2 font-mono text-[10px] tracking-[0.16em] text-[#9A9F9B] uppercase tabular-nums">
                          {project.location} · {project.year} · {formatArea(project.areaSqm)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        aria-label={`View monograph for ${project.title}`}
                        className="mt-2 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors duration-300 group-hover:border-[#9FC2BA] group-hover:bg-[#1B3B36] cursor-pointer"
                      >
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.section>
        ) : (
          <motion.section
            key={`ledger-${category}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
            onMouseMove={handleLedgerMouseMove}
            onMouseLeave={() => setHoveredProject(null)}
            className="relative mx-auto w-full max-w-[1600px] px-6 py-16 md:px-14 md:py-24"
          >
            <div className="border-t border-white/15">
              {filtered.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => openProject(project)}
                  onMouseEnter={(e) => handleRowMouseEnter(project, e)}
                  data-cursor="Enter"
                  className="group grid w-full grid-cols-12 items-baseline gap-4 border-b border-white/12 py-8 text-left transition-colors duration-300 hover:border-[#9FC2BA]/60 cursor-pointer"
                >
                  <span className="col-span-2 font-mono text-[11px] tracking-[0.18em] text-[#8E9490] tabular-nums md:col-span-1">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="col-span-10 font-serif text-[clamp(1.85rem,3.6vw,3.4rem)] font-normal leading-none tracking-[-0.025em] text-[#F7F7F5] transition-all duration-300 group-hover:translate-x-2 group-hover:italic group-hover:text-[#9FC2BA] md:col-span-6">
                    {project.title}
                  </span>
                  <span className="col-span-5 col-start-3 font-mono text-[10px] tracking-[0.16em] text-[#A2A8A4] uppercase md:col-span-2 md:col-start-auto">
                    {project.location}
                  </span>
                  <span className="col-span-3 font-mono text-[10px] tracking-[0.16em] text-[#A2A8A4] uppercase tabular-nums md:col-span-2">
                    {project.category} · {project.year}
                  </span>
                  <span className="col-span-2 flex justify-end text-[#9FC2BA] md:col-span-1">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </button>
              ))}
            </div>

            {/* Live cursor-tracking floating preview photo (desktop pointer devices) */}
            <AnimatePresence>
              {hoveredProject && (
                <motion.div
                  key={hoveredProject.id}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                  style={{
                    x: previewX,
                    y: previewY,
                    rotate: previewRotate,
                  }}
                  className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[240px] w-[340px] overflow-hidden shadow-2xl shadow-black/70 lg:block"
                >
                  <img
                    src={getProjectPlate(hoveredProject).src}
                    alt=""
                    className={`h-full w-full object-cover ${
                      getProjectPlate(hoveredProject).monochrome ? 'grayscale contrast-125' : ''
                    }`}
                  />
                  <div className="absolute inset-0 ring-1 ring-white/15" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        )}
      </AnimatePresence>

      <ClosingMonolith
        onOpenInquiry={onOpenInquiry}
        onNavigate={onNavigate}
        nextPage={{
          route: { page: 'materials' },
          kicker: 'Next Chapter · 02',
          label: 'Material Library',
        }}
      />
    </div>
  );
}
