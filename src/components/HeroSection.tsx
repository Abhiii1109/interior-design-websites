import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE, STUDIO_METRICS } from '../data/studioData';
import {
  ARCHITECTURAL_EASE,
  CurtainReveal,
  MagneticButton,
  TextMaskReveal,
} from './ArchitecturalMotion';
import { SafeMedia } from './SafeMedia';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onBookConsultation: () => void;
}

export function HeroSection({ onExploreProjects, onBookConsultation }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative overflow-hidden bg-[#F7F7F5] pt-24 pb-16 md:pt-28 md:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Split-screen editorial hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            style={{ y: copyY }}
            className="flex flex-col justify-between lg:col-span-5 lg:py-4"
          >
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: ARCHITECTURAL_EASE }}
                className="mb-8 flex items-center gap-2 text-xs font-medium text-[#5A5A55]"
              >
                <span>Copenhagen</span>
                <span aria-hidden="true">·</span>
                <span>Kyoto</span>
                <span aria-hidden="true">·</span>
                <span>Est. 2012</span>
              </motion.p>

              <h1 className="font-serif text-[clamp(2.85rem,5.2vw,4.85rem)] font-normal leading-[1.03] tracking-[-0.025em] text-[#141413]">
                <TextMaskReveal immediate delay={0.08}>
                  <span>Spaces shaped</span>
                </TextMaskReveal>
                <TextMaskReveal immediate delay={0.18}>
                  <span>by silence,</span>
                </TextMaskReveal>
                <TextMaskReveal immediate delay={0.28}>
                  <span className="italic text-[#1B3B36]">stone &amp; daylight</span>
                </TextMaskReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.38, ease: ARCHITECTURAL_EASE }}
                className="mt-8 max-w-[44ch] text-[15px] leading-[1.7] text-[#5A5A55] md:text-base"
              >
                We design enduring private residences, intimate hospitality lounges, and cultural
                interiors grounded in natural limestone, smoked timber, and disciplined Nordic-Japanese
                proportion.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.48, ease: ARCHITECTURAL_EASE }}
              className="mt-8 flex flex-wrap items-center gap-4 pt-2 sm:mt-10 sm:gap-6 sm:pt-4"
            >
              <MagneticButton
                onClick={onExploreProjects}
                className="group inline-flex items-center gap-2.5 rounded-sm bg-[#1B3B36] px-5 py-3 text-sm font-semibold text-[#F7F7F5] transition-colors duration-200 hover:bg-[#142C28] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B36] sm:px-6 sm:py-3.5"
              >
                <span>View Selected Works</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </MagneticButton>

              <button
                type="button"
                onClick={onBookConsultation}
                className="group inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#141413] transition-colors hover:text-[#1B3B36] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B3B36]"
              >
                <span>Start a Project</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </motion.div>
          </motion.div>

          {/* Right visual carrier matching height */}
          <div className="lg:col-span-7">
            <CurtainReveal immediate delay={0.12} className="h-full min-h-[340px] sm:min-h-[440px] lg:min-h-[580px]">
              <div className="relative h-full w-full overflow-hidden rounded-sm bg-[#E6E5E1]">
                <motion.div
                  style={{ y: mediaY, scale: mediaScale }}
                  className="h-full w-full will-change-transform"
                >
                  <SafeMedia
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    priority
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-center"
                  />
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                />
                <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-[#F7F7F5]">
                  <div>
                    <p className="font-serif text-lg font-normal leading-tight">
                      North Courtyard Residence
                    </p>
                    <p className="mt-1 flex items-center gap-2 text-xs text-[#E4E4DF]">
                      <span>Frederiksberg</span>
                      <span aria-hidden="true">·</span>
                      <span>Double-height limestone &amp; walnut</span>
                    </p>
                  </div>
                  <span className="hidden font-mono text-xs text-[#E4E4DF] tabular-nums sm:inline">
                    2026
                  </span>
                </div>
              </div>
            </CurtainReveal>
          </div>
        </div>

        {/* Full-width metrics row strictly below the split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.56, ease: ARCHITECTURAL_EASE }}
          className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-[#DEDED9] pt-10 md:mt-20 md:grid-cols-4"
        >
          {STUDIO_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col gap-1.5">
              <span className="font-serif text-4xl font-normal tracking-tight text-[#141413] lining-nums proportional-nums md:text-5xl">
                {metric.value}
              </span>
              <span className="text-xs leading-relaxed text-[#5A5A55] md:text-[13px]">
                {metric.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
