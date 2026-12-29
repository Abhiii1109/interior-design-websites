import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { MATERIAL_FLATLAY_IMAGE, MATERIAL_SAMPLES } from '../data/studioData';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

const MANIFESTO_LINES = [
  'We carve silence out of raw mass.',
  'Only honest stone, timber, and living light.',
];

function IlluminatedLine({
  text,
  progress,
  range,
}: {
  text: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.24, 1]);
  const y = useTransform(progress, range, [14, 0]);
  return (
    <motion.p
      style={{ opacity, y }}
      className="font-serif text-[clamp(2rem,3.9vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#F7F7F5] will-change-transform"
    >
      {text}
    </motion.p>
  );
}

export function MaterialSpatialLab() {
  const [activeId, setActiveId] = useState(MATERIAL_SAMPLES[1].id);
  const active = MATERIAL_SAMPLES.find((m) => m.id === activeId) ?? MATERIAL_SAMPLES[0];

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 85%', 'center 45%'],
  });

  // 3D pointer-tracked tilting material monolith
  const cardRef = useRef<HTMLDivElement>(null);
  const rawRx = useMotionValue(0);
  const rawRy = useMotionValue(0);
  const rx = useSpring(rawRx, { stiffness: 185, damping: 24 });
  const ry = useSpring(rawRy, { stiffness: 185, damping: 24 });
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenGradient = useTransform(
    [sheenX, sheenY],
    ([x, y]) =>
      `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.28) 0%, transparent 56%)`
  );

  const handleMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rawRy.set((px - 0.5) * 18);
    rawRx.set((0.5 - py) * 16);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleLeave = () => {
    rawRx.set(0);
    rawRy.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="relative flex items-center overflow-hidden border-t border-white/[0.08] bg-[#090A0B] py-20 text-[#F7F7F5] lg:min-h-screen lg:py-24"
    >
      {/* Ambient chromatic mineral wash reacting to selected swatch */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: active.swatchHex }}
        transition={{ duration: 0.9, ease: ARCHITECTURAL_EASE }}
        className="pointer-events-none absolute right-[-8%] top-[16%] h-[460px] w-[460px] rounded-full opacity-[0.18] blur-[80px] will-change-transform"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10">
        {/* Compact scroll-illuminated manifesto keeping 3D stage immediately framed */}
        <div className="max-w-[1180px] border-b border-white/10 pb-10">
          <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
            03 · Material Spatial Lab
          </p>
          <div className="space-y-1">
            {MANIFESTO_LINES.map((line, i) => (
              <IlluminatedLine
                key={line}
                text={line}
                progress={scrollYProgress}
                range={[i * 0.28, i * 0.28 + 0.55]}
              />
            ))}
          </div>
        </div>

        {/* Interactive 3D Material Monolith + Tactile Selector */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          <div className="perspective-stage lg:col-span-6">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
              data-cursor="Tilt"
              className="relative aspect-[16/11] w-full overflow-hidden rounded-sm border border-white/15 bg-[#121516] shadow-[0_36px_90px_rgba(0,0,0,0.68)] will-change-transform"
            >
              <img
                src={MATERIAL_FLATLAY_IMAGE.src}
                alt={MATERIAL_FLATLAY_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-88"
              />
              {/* Chromatic mineral plate tint */}
              <motion.div
                aria-hidden="true"
                animate={{ backgroundColor: active.swatchHex }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0 opacity-34 mix-blend-multiply"
              />
              {/* Specular light glint tracking pointer */}
              <motion.div
                aria-hidden="true"
                style={{ background: sheenGradient }}
                className="pointer-events-none absolute inset-0"
              />
              {/* Floating elevated specimen plaque */}
              <div
                style={{ transform: 'translateZ(38px)' }}
                className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 rounded-sm border border-white/15 bg-[#090A0B]/72 p-4 backdrop-blur-md md:inset-x-6 md:bottom-6 md:p-5"
              >
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: active.swatchHex }}
                    className="h-11 w-11 shrink-0 rounded-xs border border-white/35 shadow-lg"
                  />
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#9FC2BA] uppercase">
                      {active.category}
                    </p>
                    <p className="mt-0.5 font-serif text-2xl font-normal text-[#F7F7F5]">
                      {active.name}
                    </p>
                  </div>
                </div>
                <span className="hidden font-mono text-[11px] text-[#C8CECB] sm:inline">
                  {active.origin}
                </span>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-6">
            <div
              role="tablist"
              aria-label="Material archive selector"
              className="divide-y divide-white/10 border-y border-white/10"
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
                    onMouseEnter={() => setActiveId(sample.id)}
                    className={`group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors cursor-pointer ${
                      isActive ? 'text-[#F7F7F5]' : 'text-[#848781] hover:text-[#E4E4DF]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: sample.swatchHex }}
                        className={`h-4 w-4 shrink-0 rounded-xs border transition-transform duration-300 ${
                          isActive ? 'scale-125 border-[#F7F7F5]' : 'border-white/25'
                        }`}
                      />
                      <span className="truncate font-serif text-2xl font-normal tracking-tight">
                        {sample.name}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#8E918B]">
                      {sample.finish}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[108px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                >
                  <p className="text-[15px] leading-[1.7] text-[#D8D9D3]">{active.note}</p>
                  <p className="mt-3 font-mono text-xs text-[#9FC2BA]">
                    Paired with — <span className="text-[#F7F7F5]">{active.pairing}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
