import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MATERIAL_FLATLAY_IMAGE, MATERIAL_SAMPLES } from '../data/studioData';

export function SpatialCraftShowcase() {
  const [activeId, setActiveId] = useState(MATERIAL_SAMPLES[1].id);
  const active = MATERIAL_SAMPLES.find((m) => m.id === activeId) ?? MATERIAL_SAMPLES[0];

  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  // Expanding center material portal mirroring the hero's cinematic physical reveal
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.72],
    ['inset(22% 30% 22% 30% round 2px)', 'inset(0% 0% 0% 0% round 0px)']
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.85], [1.24, 1.0]);

  // Dual-axis giant kinetic typography gliding smoothly across opposing directions
  const rowOneX = useTransform(scrollYProgress, [0, 1], ['8%', '-28%']);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ['-24%', '12%']);
  const rowsOpacity = useTransform(scrollYProgress, [0.45, 0.78], [1, 0]);

  // Revealed specimen title fades in once macro flatlay fills entire screen
  const captionOpacity = useTransform(scrollYProgress, [0.64, 0.86], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.64, 0.9], [28, 0]);

  return (
    <section
      id="materials"
      ref={stageRef}
      aria-label="Material library spatial showcase"
      className="relative h-[220vh] bg-[#090A0B] text-[#F7F7F5]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* Expanding Full-Bleed Macro Material Cinema Portal */}
        <motion.div
          style={{ clipPath }}
          className="absolute inset-0 z-10 will-change-[clip-path]"
        >
          <motion.img
            src={MATERIAL_FLATLAY_IMAGE.src}
            alt={MATERIAL_FLATLAY_IMAGE.alt}
            referrerPolicy="no-referrer"
            style={{ scale: imgScale }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
          <motion.div
            aria-hidden="true"
            animate={{ backgroundColor: active.swatchHex }}
            transition={{ duration: 0.65 }}
            className="absolute inset-0 opacity-28 mix-blend-multiply"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/52 via-black/15 to-black/80"
          />
        </motion.div>

        {/* Monumental Dual-Axis Kinetic Typography Behind & Across the Portal */}
        <motion.div
          aria-hidden="true"
          style={{ opacity: rowsOpacity }}
          className="pointer-events-none relative z-20 flex w-full flex-col justify-between gap-28 overflow-hidden md:gap-40"
        >
          <motion.p
            style={{ x: rowOneX }}
            className="whitespace-nowrap font-serif text-[clamp(3.5rem,9vw,8.6rem)] font-normal leading-none tracking-[-0.03em] text-[#F7F7F5] drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] will-change-transform"
          >
            Travertine <span className="italic text-[#9FC2BA]">—</span> Smoked Walnut{' '}
            <span className="italic text-[#9FC2BA]">—</span> Travertine
          </motion.p>
          <motion.p
            style={{ x: rowTwoX }}
            className="whitespace-nowrap font-serif text-[clamp(3.5rem,9vw,8.6rem)] font-normal italic leading-none tracking-[-0.03em] text-[#E4DFD3] drop-shadow-[0_6px_30px_rgba(0,0,0,0.45)] will-change-transform"
          >
            Verde Alpi <span className="not-italic text-[#9FC2BA]">—</span> Raw Bouclé{' '}
            <span className="not-italic text-[#9FC2BA]">—</span> Aged Brass
          </motion.p>
        </motion.div>

        {/* Revealed Full-Bleed Specimen Selector Bar pinned cleanly at bottom */}
        <motion.div
          style={{ opacity: captionOpacity, y: captionY }}
          className="absolute inset-x-0 bottom-0 z-30 mx-auto max-w-[1600px] px-6 pb-8 md:px-14 md:pb-12"
        >
          <div className="flex flex-col items-start justify-between gap-6 border-t border-white/25 pt-6 lg:flex-row lg:items-end">
            <div className="max-w-[54ch]">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                {active.category} · {active.origin}
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[#F7F7F5] md:text-5xl">
                {active.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#E4E4DF]">
                {active.note}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Inspect material finishes"
              className="flex flex-wrap items-center gap-5"
            >
              {MATERIAL_SAMPLES.map((sample) => {
                const isActive = sample.id === active.id;
                return (
                  <button
                    key={sample.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(sample.id)}
                    data-cursor="Select"
                    className={`flex items-center gap-2.5 pb-1.5 text-xs tracking-wide transition-all whitespace-nowrap cursor-pointer border-b ${
                      isActive
                        ? 'border-[#9FC2BA] text-[#F7F7F5]'
                        : 'border-transparent text-[#C8CECB]/75 hover:text-[#F7F7F5]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: sample.swatchHex }}
                      className="h-3 w-3 rounded-full border border-white/40"
                    />
                    <span>{sample.name.split(' ').slice(-1)[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
