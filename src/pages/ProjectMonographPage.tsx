import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react';
import { ARCHITECTURAL_EASE, TextMaskReveal } from '../components/ArchitecturalMotion';
import { ClosingMonolith } from '../components/ClosingMonolith';
import { SpatialPreviewModal } from '../components/SpatialPreviewModal';
import { HERO_IMAGE, MATERIAL_FLATLAY_IMAGE, PROJECTS } from '../data/studioData';
import type { PageRoute } from '../utils/router';
import { formatArea, getAdjacentProjectIndex, type ProjectItem } from '../utils/studioLogic';

interface ProjectMonographPageProps {
  projectId: string;
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
  onModalOpenChange?: (open: boolean) => void;
}

function getHeroVisual(project: ProjectItem): { src: string; monochrome: boolean } {
  if (project.image) {
    return { src: project.image, monochrome: false };
  }
  return {
    src: project.id === 'bredgade-house' ? HERO_IMAGE.src : MATERIAL_FLATLAY_IMAGE.src,
    monochrome: true,
  };
}

export function ProjectMonographPage({
  projectId,
  onNavigate,
  onOpenInquiry,
  onModalOpenChange,
}: ProjectMonographPageProps) {
  const currentIndex = PROJECTS.findIndex((p) => p.id === projectId);
  const resolvedIndex = currentIndex >= 0 ? currentIndex : 0;
  const project = PROJECTS[resolvedIndex];
  const nextIndex = getAdjacentProjectIndex(resolvedIndex, PROJECTS.length, 'next');
  const nextProject = PROJECTS[nextIndex];
  const visual = getHeroVisual(project);
  const nextVisual = getHeroVisual(nextProject);

  const [activeSwatch, setActiveSwatch] = useState<number>(0);
  const [spatialOpen, setSpatialOpen] = useState<boolean>(false);

  useEffect(() => {
    setSpatialOpen(false);
  }, [projectId]);

  useEffect(() => {
    onModalOpenChange?.(spatialOpen);
    return () => {
      onModalOpenChange?.(false);
    };
  }, [spatialOpen, onModalOpenChange]);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.14]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const headingY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);

  return (
    <div className="min-h-screen w-full bg-[#090A0B] text-[#F7F7F5]">
      {/* Full-bleed Monograph Hero Stage */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden"
      >
        <motion.div
          style={{ scale: bgScale, y: bgY }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <img
            src={visual.src}
            alt={project.alt}
            referrerPolicy="no-referrer"
            className={`h-full w-full object-cover ${
              visual.monochrome ? 'grayscale contrast-120 brightness-[0.68]' : 'brightness-[0.82]'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/22 to-[#090A0B]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#090A0B]/70 via-[#090A0B]/20 to-transparent" />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pt-24 md:px-14">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'spaces' })}
            className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#E4DFD3] uppercase transition-colors hover:text-[#9FC2BA] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Spaces</span>
          </button>
        </div>

        <motion.div
          style={{ y: headingY }}
          className="relative z-10 mx-auto w-full max-w-[1600px] px-6 pb-14 md:px-14 md:pb-20 will-change-transform"
        >
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase tabular-nums">
            Monograph {String(resolvedIndex + 1).padStart(2, '0')} · {project.category} ·{' '}
            {project.year}
          </p>
          <TextMaskReveal immediate className="mt-4">
            <h1 className="max-w-[16ch] font-serif text-[clamp(3.2rem,8.4vw,7.8rem)] font-normal leading-[0.9] tracking-[-0.035em] text-[#F7F7F5]">
              {project.title}
            </h1>
          </TextMaskReveal>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-[54ch] text-base leading-[1.68] text-[#DEDED8] md:text-lg">
              {project.summary}
            </p>
            <button
              type="button"
              onClick={() => setSpatialOpen(true)}
              data-cursor="Explore"
              className="group inline-flex shrink-0 items-center gap-3 border border-white/35 bg-[#090A0B]/70 px-5 py-3 font-mono text-[10px] tracking-[0.2em] text-[#F7F7F5] uppercase transition-colors duration-300 hover:border-[#9FC2BA] hover:bg-[#1B3B36] cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#9FC2BA] transition-transform duration-500 group-hover:rotate-45" />
              <span>360° Spatial Preview</span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Architectural Specification Strip */}
      <section className="w-full border-y border-white/12 bg-[#090A0B]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-8 px-6 py-10 md:grid-cols-5 md:px-14">
          {[
            { label: 'Location', value: project.location },
            { label: 'Year', value: String(project.year) },
            { label: 'Floor Area', value: formatArea(project.areaSqm) },
            { label: 'Lead Architect', value: project.leadArchitect },
            { label: 'Timeline', value: `${project.durationMonths} months` },
          ].map((spec) => (
            <div key={spec.label}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#7E8480] uppercase">
                {spec.label}
              </p>
              <p className="mt-2 font-serif text-xl text-[#F7F7F5] tabular-nums">
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial Narrative & Architectural Thesis */}
      <section className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 py-24 md:grid-cols-12 md:px-14 md:py-32">
        <div className="md:col-span-4">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Architectural Thesis
          </p>
          <p className="mt-5 font-serif text-3xl leading-[1.18] italic text-[#E4DFD3]">
            Every reveal calibrated to natural daylight, weight, and quiet patina.
          </p>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="font-serif text-[clamp(1.4rem,2.3vw,2.05rem)] leading-[1.45] text-[#F1F1EC]">
            {project.narrative}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-white/12 pt-8">
            <button
              type="button"
              onClick={() => setSpatialOpen(true)}
              data-cursor="Explore"
              className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#F7F7F5] uppercase transition-colors hover:text-[#9FC2BA] cursor-pointer"
            >
              <Compass className="h-4 w-4 text-[#9FC2BA]" />
              <span>Inspect in 3D Depth</span>
            </button>
            <button
              type="button"
              onClick={onOpenInquiry}
              data-cursor="Inquire"
              className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#9FC2BA] uppercase transition-colors hover:text-[#F7F7F5] cursor-pointer"
            >
              <span>Commission a similar space</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Full-Width Interactive Material Palette Bands */}
      <section className="w-full border-t border-white/12 bg-[#0C0E0F] py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-14">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
              Specified Materiality
            </p>
            <p className="font-serif text-2xl italic text-[#E4DFD3]">
              Hover or select a band to inspect provenance
            </p>
          </div>

          <div className="flex flex-col gap-3 md:h-[340px] md:flex-row">
            {project.materials.map((mat, idx) => {
              const isActive = activeSwatch === idx;
              return (
                <motion.button
                  key={mat.name}
                  type="button"
                  layout
                  onMouseEnter={() => setActiveSwatch(idx)}
                  onClick={() => setActiveSwatch(idx)}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  style={{ backgroundColor: mat.hex }}
                  className={`relative flex min-h-[140px] flex-col justify-between overflow-hidden p-7 text-left cursor-pointer ${
                    isActive ? 'md:flex-[2.2]' : 'md:flex-1'
                  }`}
                >
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
                  <span className="relative z-10 font-mono text-[10px] tracking-[0.2em] text-white/85 uppercase tabular-nums">
                    0{idx + 1} · {mat.hex}
                  </span>
                  <div className="relative z-10">
                    <h2 className="font-serif text-2xl leading-tight text-white md:text-3xl">
                      {mat.name}
                    </h2>
                    <p
                      className={`mt-2 font-mono text-[10px] tracking-[0.16em] text-white/80 uppercase transition-opacity duration-300 ${
                        isActive ? 'opacity-100' : 'opacity-70'
                      }`}
                    >
                      Origin: {mat.origin}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Monumental Next Monograph Portal */}
      <button
        type="button"
        onClick={() => onNavigate({ page: 'project', projectId: nextProject.id })}
        data-cursor="Next"
        className="group relative flex min-h-[58vh] w-full flex-col justify-end overflow-hidden border-t border-white/12 text-left cursor-pointer"
      >
        <img
          src={nextVisual.src}
          alt=""
          className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 ${
            nextVisual.monochrome ? 'grayscale contrast-120 brightness-45' : 'brightness-50'
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/35 to-[#090A0B]/70" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 py-16 md:px-14">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Next Monograph · {String(nextIndex + 1).padStart(2, '0')}
          </p>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
            <span className="font-serif text-[clamp(2.8rem,7vw,6.4rem)] font-normal leading-[0.92] tracking-[-0.03em] text-[#F7F7F5] transition-colors group-hover:italic group-hover:text-[#E4DFD3]">
              {nextProject.title}
            </span>
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/30 text-[#F7F7F5] transition-all duration-300 group-hover:scale-105 group-hover:border-[#9FC2BA] group-hover:bg-[#1B3B36]">
              <ArrowUpRight className="h-6 w-6" />
            </span>
          </div>
        </div>
      </button>

      <ClosingMonolith onOpenInquiry={onOpenInquiry} onNavigate={onNavigate} />

      <SpatialPreviewModal
        open={spatialOpen}
        projectId={project.id}
        projectLocation={project.location}
        onClose={() => setSpatialOpen(false)}
      />
    </div>
  );
}
