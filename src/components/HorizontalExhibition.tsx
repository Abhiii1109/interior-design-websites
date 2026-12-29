import { useEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import {
  computeTrackIndex,
  filterProjectsByCategory,
  formatArea,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/studioLogic';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

interface HorizontalExhibitionProps {
  onSelectProject: (project: ProjectItem, filteredList: ProjectItem[]) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'residential', label: 'Residential' },
  { id: 'hospitality', label: 'Hospitality' },
  { id: 'cultural', label: 'Cultural' },
];

interface GalleryPlateProps {
  project: ProjectItem;
  index: number;
  total: number;
  unit: 'sqm' | 'sqft';
  skewX: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  onSelect: () => void;
}

function GalleryPlate({
  project,
  index,
  total,
  unit,
  skewX,
  scrollYProgress,
  onSelect,
}: GalleryPlateProps) {
  // Inner photograph glides smoothly inside its aperture frame as the runway scrolls
  const center = total > 1 ? index / (total - 1) : 0;
  const imgX = useTransform(
    scrollYProgress,
    [Math.max(0, center - 0.55), center, Math.min(1, center + 0.55)],
    ['-7%', '0%', '7%']
  );
  const frameScale = useTransform(
    scrollYProgress,
    [Math.max(0, center - 0.45), center, Math.min(1, center + 0.45)],
    [0.94, 1.0, 0.94]
  );

  return (
    <motion.article
      style={{ skewX, scale: frameScale }}
      className="w-[54vw] shrink-0 will-change-transform"
    >
      <button
        type="button"
        onClick={onSelect}
        data-cursor="Open"
        aria-label={`Open monograph for ${project.title}`}
        className="group block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#9FC2BA]"
      >
        <div className="relative h-[54vh] w-full overflow-hidden rounded-sm border border-white/10 bg-[#121415]">
          <motion.img
            src={project.image}
            alt={project.alt}
            referrerPolicy="no-referrer"
            style={{ x: imgX }}
            className="h-full w-[114%] max-w-none -ml-[7%] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/72 via-transparent to-black/22"
          />

          {/* Refined bottom monograph overlay on photograph */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase tabular-nums">
                Plate {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {project.year}
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-normal tracking-tight text-[#F7F7F5] transition-colors group-hover:text-[#9FC2BA] xl:text-4xl">
                {project.title}
              </h3>
            </div>
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-black/35 text-[#F7F7F5] backdrop-blur-md transition-all duration-300 group-hover:border-[#9FC2BA] group-hover:bg-[#1B3B36]">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3 text-xs text-[#9C9E98]">
          <p className="flex items-center gap-2">
            <span className="text-[#E4E4DF]">{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="capitalize">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{formatArea(project.areaSqm, unit)}</span>
          </p>
          <span className="font-mono text-[11px] text-[#9FC2BA]">Lead: {project.leadArchitect}</span>
        </div>
      </button>
    </motion.article>
  );
}

export function HorizontalExhibition({ onSelectProject }: HorizontalExhibitionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [activePlate, setActivePlate] = useState<number>(0);
  const [unit, setUnit] = useState<'sqm' | 'sqft'>('sqm');

  const photoProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS.filter((p) => Boolean(p.image)), category),
    [category]
  );

  const archiveProjects = useMemo(
    () => filterProjectsByCategory(PROJECTS.filter((p) => !p.image), category),
    [category]
  );

  const fullFiltered = useMemo(
    () => filterProjectsByCategory(PROJECTS, category),
    [category]
  );

  const trackCount = photoProjects.length + (archiveProjects.length > 0 ? 1 : 0);

  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress, scrollY } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 42,
    stiffness: 260,
  });
  const skewX = useTransform(smoothVelocity, [-2400, 0, 2400], [3.0, 0, -3.0]);

  const maxTranslate = trackCount > 1 ? `-${(trackCount - 1) * 51.5}vw` : '0vw';
  const rawX = useTransform(scrollYProgress, [0, 1], ['0vw', maxTranslate]);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 28, mass: 0.4 });
  const railProgressWidth = useTransform(scrollYProgress, [0, 1], ['12%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setActivePlate(computeTrackIndex(latest, trackCount));
  });

  useEffect(() => {
    setActivePlate(0);
  }, [category]);

  const activeLabel =
    activePlate < photoProjects.length
      ? photoProjects[activePlate]?.title ?? ''
      : 'Archive Ledger';

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.08] bg-[#0C0E0F] text-[#F7F7F5]"
    >
      {/* Desktop: Scroll-Pinned Dark Museum Horizontal Exhibition */}
      <div
        ref={trackRef}
        style={{ height: `${Math.max(170, trackCount * 68)}vh` }}
        className="relative hidden lg:block"
      >
        <div className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden pt-20 pb-8">
          {/* Header & Filter Controls */}
          <div className="mx-auto flex w-full max-w-[1440px] items-end justify-between gap-8 px-10">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                02 · Horizontal Exhibition
              </p>
              <h2 className="mt-1.5 font-serif text-5xl font-normal tracking-[-0.025em] text-[#F7F7F5]">
                Selected <span className="italic text-[#E4DFD3]">Monographs</span>
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <div
                role="tablist"
                aria-label="Filter exhibition projects"
                className="flex items-center gap-1 rounded-sm border border-white/10 bg-white/[0.04] p-1"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = category === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategory(option.id)}
                      className={`relative rounded-xs px-4 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive ? 'text-[#F7F7F5]' : 'text-[#9C9E98] hover:text-[#F7F7F5]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="desktopGalleryTab"
                          transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
                          className="absolute inset-0 rounded-xs bg-[#1B3B36]"
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-xs text-[#9C9E98]">
                <button
                  type="button"
                  onClick={() => setUnit('sqm')}
                  aria-pressed={unit === 'sqm'}
                  className={`cursor-pointer ${
                    unit === 'sqm'
                      ? 'font-medium text-[#F7F7F5] underline underline-offset-4'
                      : 'hover:text-[#F7F7F5]'
                  }`}
                >
                  m²
                </button>
                <span aria-hidden="true">/</span>
                <button
                  type="button"
                  onClick={() => setUnit('sqft')}
                  aria-pressed={unit === 'sqft'}
                  className={`cursor-pointer ${
                    unit === 'sqft'
                      ? 'font-medium text-[#F7F7F5] underline underline-offset-4'
                      : 'hover:text-[#F7F7F5]'
                  }`}
                >
                  sq ft
                </button>
              </div>
            </div>
          </div>

          {/* Velocity-Reactive Horizontal Plate Runway */}
          <motion.div
            style={{ x: smoothX }}
            className="flex items-center gap-12 pl-10 pr-24 will-change-transform"
          >
            {photoProjects.map((project, idx) => (
              <GalleryPlate
                key={project.id}
                project={project}
                index={idx}
                total={photoProjects.length}
                unit={unit}
                skewX={skewX}
                scrollYProgress={scrollYProgress}
                onSelect={() => onSelectProject(project, fullFiltered)}
              />
            ))}

            {/* Refined Architectural Archive Ledger aligned tightly with photo baselines */}
            {archiveProjects.length > 0 && (
              <motion.article
                style={{ skewX }}
                className="w-[46vw] shrink-0 will-change-transform"
              >
                <div className="flex h-[54vh] flex-col justify-between rounded-sm border border-white/12 bg-[#121516] p-8 xl:p-10">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                      Studio Archive · Drawings &amp; Commissions
                    </p>
                    <h3 className="mt-2 font-serif text-4xl font-normal text-[#F7F7F5]">
                      Additional <span className="italic text-[#E4DFD3]">Studies</span>
                    </h3>
                  </div>

                  <div className="divide-y divide-white/10 border-y border-white/10">
                    {archiveProjects.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        data-cursor="Open"
                        onClick={() => onSelectProject(item, fullFiltered)}
                        aria-label={`Open monograph for ${item.title}`}
                        className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors cursor-pointer hover:text-[#9FC2BA]"
                      >
                        <div>
                          <p className="font-serif text-2xl font-normal text-[#F7F7F5] transition-colors group-hover:text-[#9FC2BA]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-xs text-[#9C9E98]">
                            {item.location} · <span className="capitalize">{item.category}</span> ·{' '}
                            <span className="font-mono tabular-nums">
                              {formatArea(item.areaSqm, unit)}
                            </span>{' '}
                            · <span className="font-mono tabular-nums">{item.year}</span>
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9FC2BA] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    ))}
                  </div>

                  <p className="text-xs leading-relaxed text-[#9C9E98]">
                    Select any archive study to inspect material palettes, narrative notes, and full commission scope.
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-3 text-xs text-[#9C9E98]">
                  <span className="text-[#E4E4DF]">Archival Monographs</span>
                  <span className="font-mono text-[11px] text-[#9FC2BA]">
                    {archiveProjects.length} works indexed
                  </span>
                </div>
              </motion.article>
            )}
          </motion.div>

          {/* Bottom Interactive Plate Progress Rail */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-8 px-10">
            <span className="font-mono text-xs text-[#C8CECB] tabular-nums">
              {String(activePlate + 1).padStart(2, '0')} / {String(trackCount).padStart(2, '0')} —{' '}
              <span className="text-[#F7F7F5]">{activeLabel}</span>
            </span>
            <div className="relative h-px max-w-[420px] flex-1 bg-white/15">
              <motion.div
                style={{ width: railProgressWidth }}
                className="absolute inset-y-0 -top-[0.5px] left-0 h-[2px] bg-[#9FC2BA]"
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E918B] uppercase">
              Scroll to traverse gallery
            </span>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet vertical monograph layout */}
      <div className="px-6 py-20 lg:hidden">
        <div className="border-b border-white/10 pb-6">
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#9FC2BA] uppercase">
            02 · Exhibition
          </p>
          <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#F7F7F5]">
            Selected <span className="italic text-[#E4DFD3]">Monographs</span>
          </h2>
          <div
            role="tablist"
            aria-label="Filter exhibition projects"
            className="mt-5 flex flex-wrap gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = category === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(option.id)}
                  className={`rounded-xs px-3.5 py-2 text-xs font-medium cursor-pointer ${
                    isActive
                      ? 'bg-[#1B3B36] text-[#F7F7F5]'
                      : 'border border-white/10 bg-white/[0.04] text-[#9C9E98]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {photoProjects.map((project) => (
            <article key={project.id}>
              <button
                type="button"
                onClick={() => onSelectProject(project, fullFiltered)}
                aria-label={`Open monograph for ${project.title}`}
                className="block w-full text-left cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/10 bg-[#121415]">
                  <img
                    src={project.image}
                    alt={project.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs text-[#9C9E98]">
                      {project.location} · <span className="capitalize">{project.category}</span> ·{' '}
                      <span className="font-mono tabular-nums">{formatArea(project.areaSqm, unit)}</span>
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-normal text-[#F7F7F5]">
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#9FC2BA]" />
                </div>
              </button>
            </article>
          ))}

          {archiveProjects.length > 0 && (
            <div className="divide-y divide-white/10 border-y border-white/10 pt-2">
              {archiveProjects.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectProject(item, fullFiltered)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <div>
                    <p className="font-serif text-xl text-[#F7F7F5]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#9C9E98]">
                      {item.location} · <span className="font-mono tabular-nums">{item.year}</span>
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9FC2BA]" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
