import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TextMaskReveal } from '../components/ArchitecturalMotion';
import { ClosingMonolith } from '../components/ClosingMonolith';
import {
  MATERIAL_FLATLAY_IMAGE,
  MATERIAL_SAMPLES,
  PROJECTS,
  type MaterialSample,
} from '../data/studioData';
import type { PageRoute } from '../utils/router';

interface MaterialsPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

const CHAPTER_IMAGES = [
  MATERIAL_FLATLAY_IMAGE.src,
  PROJECTS[1].image ?? MATERIAL_FLATLAY_IMAGE.src,
  PROJECTS[0].image ?? MATERIAL_FLATLAY_IMAGE.src,
  PROJECTS[2].image ?? MATERIAL_FLATLAY_IMAGE.src,
  PROJECTS[3].image ?? MATERIAL_FLATLAY_IMAGE.src,
];

function MaterialChapter({
  sample,
  index,
  imageSrc,
}: {
  sample: MaterialSample;
  index: number;
  imageSrc: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const titleX = useTransform(
    scrollYProgress,
    [0, 1],
    index % 2 === 0 ? ['-4%', '4%'] : ['4%', '-4%']
  );
  const numeralOpacity = useTransform(scrollYProgress, [0.1, 0.45, 0.85], [0.04, 0.14, 0.04]);

  return (
    <section
      id={`mat-${sample.id}`}
      ref={ref}
      className="relative flex min-h-screen w-full items-center overflow-hidden border-t border-white/10 py-28"
    >
      {/* Parallax macro backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <img
          src={imageSrc}
          alt={sample.name}
          referrerPolicy="no-referrer"
          className="h-[118%] w-full object-cover opacity-28 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0B] via-[#090A0B]/70 to-[#090A0B]" />
      </motion.div>

      {/* Controlled ambient chromatic glow (<= 72px blur for crisp 60fps rendering) */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: sample.swatchHex }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[72px]"
      />

      {/* Monumental background chapter numeral */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: numeralOpacity }}
        className="pointer-events-none absolute right-6 bottom-6 font-serif text-[clamp(8rem,22vw,20rem)] leading-none text-[#F7F7F5] lining-nums proportional-nums md:right-14"
      >
        {String(index + 1).padStart(2, '0')}
      </motion.span>

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:px-14">
        {/* Physical Swatch Monolith */}
        <div className="md:col-span-5">
          <div
            style={{ backgroundColor: sample.swatchHex }}
            className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden shadow-2xl shadow-black/60"
          >
            <img
              src={imageSrc}
              alt=""
              className="h-full w-full object-cover mix-blend-multiply opacity-65"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] uppercase opacity-80">
                  {sample.category}
                </p>
                <p className="mt-1 font-mono text-xs tabular-nums">{sample.swatchHex}</p>
              </div>
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-80">
                {sample.origin}
              </span>
            </div>
          </div>
        </div>

        {/* Kinetic Spec & Story */}
        <div className="md:col-span-7">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Specimen {String(index + 1).padStart(2, '0')} · {sample.origin}
          </p>
          <motion.h2
            style={{ x: titleX }}
            className="mt-4 font-serif text-[clamp(3rem,6.8vw,6.2rem)] font-normal leading-[0.94] tracking-[-0.03em] text-[#F7F7F5] will-change-transform"
          >
            {sample.name}
          </motion.h2>
          <p className="mt-7 max-w-[54ch] text-base leading-[1.72] text-[#D8DDD9] md:text-lg">
            {sample.note}
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#838A85] uppercase">
                Surface Finish
              </p>
              <p className="mt-2 font-serif text-xl text-[#F7F7F5]">{sample.finish}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#838A85] uppercase">
                Recommended Pairing
              </p>
              <p className="mt-2 font-serif text-xl italic text-[#E4DFD3]">
                {sample.pairing}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MaterialsPage({ onNavigate, onOpenInquiry }: MaterialsPageProps) {
  const [activeId, setActiveId] = useState<string>(MATERIAL_SAMPLES[0].id);

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const topKineticX = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const bottomKineticX = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const jumpToMaterial = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(`mat-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen w-full bg-[#090A0B] text-[#F7F7F5]">
      {/* Monumental Opening Stage */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-28 pb-12"
      >
        <img
          src={MATERIAL_FLATLAY_IMAGE.src}
          alt={MATERIAL_FLATLAY_IMAGE.alt}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-48 brightness-[0.8]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-[#090A0B]" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-14">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Material Library · Honest Surfaces
          </p>
        </div>

        <div className="relative z-10 mx-auto my-auto w-full max-w-[1600px] overflow-hidden px-6 md:px-14">
          <TextMaskReveal immediate>
            <h1 className="pb-2 font-serif text-[clamp(3.6rem,10vw,9.6rem)] font-normal leading-[0.96] tracking-[-0.035em] text-[#F7F7F5]">
              <motion.span style={{ x: topKineticX }} className="block will-change-transform">
                Stone, Timber
              </motion.span>
              <motion.span
                style={{ x: bottomKineticX }}
                className="block italic text-[#E4DFD3] will-change-transform"
              >
                &amp; Living Metal
              </motion.span>
            </h1>
          </TextMaskReveal>
          <p className="mt-8 max-w-[50ch] text-base leading-[1.7] text-[#E0E0DA]">
            Every commission begins at full scale under site daylight. We specify raw,
            unsealed surfaces sourced directly from European quarries and Japanese forests.
          </p>
        </div>

        {/* Swatch Jump Strip */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-6 px-6 md:px-14">
          {MATERIAL_SAMPLES.map((sample, idx) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => jumpToMaterial(sample.id)}
              className={`group flex items-center gap-3 pb-1 text-left transition-colors cursor-pointer ${
                activeId === sample.id ? 'text-[#F7F7F5]' : 'text-[#A2A8A4] hover:text-[#F7F7F5]'
              }`}
            >
              <span
                style={{ backgroundColor: sample.swatchHex }}
                className="h-3.5 w-3.5 rounded-full ring-1 ring-white/30 transition-transform duration-300 group-hover:scale-125"
              />
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                0{idx + 1} {sample.name.split(' ')[1] ?? sample.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Five Full-Bleed Macro Material Chapters */}
      {MATERIAL_SAMPLES.map((sample, idx) => (
        <MaterialChapter
          key={sample.id}
          sample={sample}
          index={idx}
          imageSrc={CHAPTER_IMAGES[idx % CHAPTER_IMAGES.length]}
        />
      ))}

      <ClosingMonolith
        onOpenInquiry={onOpenInquiry}
        onNavigate={onNavigate}
        nextPage={{
          route: { page: 'studio' },
          kicker: 'Next Chapter · 03',
          label: 'The Studio & Practice',
        }}
      />
    </div>
  );
}
