import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

interface HeroStageProps {
  onExploreWorks: () => void;
}

export function HeroStage({ onExploreWorks }: HeroStageProps) {
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Aperture expands from a vertical architectural portal to edge-to-edge full-bleed cinema
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.62],
    ['inset(15% 32% 15% 32% round 2px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.85], [1.22, 1.0]);
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);

  // Monumental display words glide apart horizontally like sliding shoji doors
  const leftWordX = useTransform(scrollYProgress, [0, 0.58], ['0%', '-38%']);
  const rightWordX = useTransform(scrollYProgress, [0, 0.58], ['0%', '38%']);
  const wordsOpacity = useTransform(scrollYProgress, [0.35, 0.62], [1, 0]);

  // Final revealed cinema caption fades in once aperture opens wide
  const captionOpacity = useTransform(scrollYProgress, [0.56, 0.78], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.56, 0.82], [28, 0]);

  // Elevation coordinate indicator
  const elevationHeight = useTransform(scrollYProgress, [0, 0.85], ['14%', '100%']);
  const hintOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);

  return (
    <section
      id="top"
      ref={stageRef}
      className="relative h-[220vh] bg-[#090A0B] text-[#F7F7F5]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Expanding Full-Bleed Architectural Aperture */}
        <motion.div
          style={{ clipPath }}
          data-cursor="Enter"
          onClick={onExploreWorks}
          className="absolute inset-0 z-10 cursor-pointer will-change-[clip-path]"
        >
          <motion.img
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            referrerPolicy="no-referrer"
            style={{ scale: imgScale, y: imgY }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/48 via-black/14 to-[#090A0B]/92"
          />
        </motion.div>

        {/* Subtle Architectural Grid Hairlines framing the closed portal */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden md:block"
        >
          <div className="absolute inset-y-0 left-[32%] w-px bg-white/[0.08]" />
          <div className="absolute inset-y-0 right-[32%] w-px bg-white/[0.08]" />
          <div className="absolute inset-x-0 top-[15%] h-px bg-white/[0.08]" />
          <div className="absolute inset-x-0 bottom-[15%] h-px bg-white/[0.08]" />
        </div>

        {/* Crisp kicker anchored in the upper obsidian band completely clear of the photo */}
        <motion.p
          style={{ opacity: hintOpacity }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
          className="pointer-events-none absolute top-[10.2%] left-1/2 z-20 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] tracking-[0.22em] text-[#C8CECB] uppercase md:text-[11px]"
        >
          Copenhagen · Kyoto · Architecture of Stillness
        </motion.p>

        {/* Monumental Split Display Title gliding apart as the portal expands */}
        <motion.div
          style={{ opacity: wordsOpacity }}
          className="pointer-events-none relative z-20 flex w-full max-w-[1440px] flex-col items-center justify-center px-8 md:px-20 lg:px-24"
        >
          <h1 className="flex w-full flex-col items-center justify-center gap-1 md:flex-row md:justify-between md:gap-8">
            <motion.span
              style={{ x: leftWordX }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className="font-serif text-[clamp(3.4rem,7.8vw,7.4rem)] font-normal leading-[0.88] tracking-[-0.03em] text-[#F7F7F5] will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            >
              Silence
            </motion.span>
            <motion.span
              style={{ x: rightWordX }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: ARCHITECTURAL_EASE }}
              className="font-serif text-[clamp(3.4rem,7.8vw,7.4rem)] font-normal italic leading-[0.88] tracking-[-0.03em] text-[#E6E2D8] will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]"
            >
              &amp; Stone
            </motion.span>
          </h1>
        </motion.div>

        {/* Full-bleed revealed architectural monograph overlay */}
        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className="pointer-events-none absolute inset-x-0 bottom-10 z-20 mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-6 md:bottom-14 md:flex-row md:items-end md:px-10"
        >
          <div className="max-w-[54ch]">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#9FC2BA] uppercase">
              Featured Monograph · 2026
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal leading-tight text-[#F7F7F5] md:text-6xl">
              North Courtyard Residence
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D8D8D2] md:text-[15px]">
              Double-height honed limestone hearth, fluted smoked walnut planes, and northern daylight calibrated across every season.
            </p>
          </div>

          <button
            type="button"
            onClick={onExploreWorks}
            data-cursor="Open"
            className="pointer-events-auto rounded-sm border border-white/35 bg-black/35 px-6 py-3.5 text-xs font-semibold tracking-wide text-[#F7F7F5] backdrop-blur-md transition-colors duration-200 hover:border-[#9FC2BA] hover:bg-[#1B3B36] whitespace-nowrap cursor-pointer"
          >
            Enter Exhibition
          </button>
        </motion.div>

        {/* Right vertical architectural datum rail */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-1/2 z-20 hidden h-44 -translate-y-1/2 flex-col items-center gap-3 md:flex"
        >
          <span className="font-mono text-[10px] text-[#C8CECB] tabular-nums">7.4m</span>
          <div className="relative h-full w-px bg-white/20">
            <motion.div
              style={{ height: elevationHeight }}
              className="absolute top-0 left-0 w-px bg-[#9FC2BA]"
            />
          </div>
          <span className="font-mono text-[10px] text-[#C8CECB] tabular-nums">0.0m</span>
        </div>

        {/* First-paint scroll cue */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="pointer-events-none absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 text-[#D8D8D2]"
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase">
            Scroll to enter
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.1, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#9FC2BA]" aria-hidden="true" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
