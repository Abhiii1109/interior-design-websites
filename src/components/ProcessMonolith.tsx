import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  HERO_IMAGE,
  MATERIAL_FLATLAY_IMAGE,
  PROCESS_STAGES,
  PROJECTS,
} from '../data/studioData';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

const STAGE_BACKDROPS = [
  { src: PROJECTS[2].image ?? HERO_IMAGE.src, alt: 'Daylight calibration in gallery space' },
  { src: MATERIAL_FLATLAY_IMAGE.src, alt: 'Curated tactile stone and wood specimens' },
  { src: PROJECTS[3].image ?? HERO_IMAGE.src, alt: 'Precision architectural stone joinery' },
  { src: PROJECTS[1].image ?? HERO_IMAGE.src, alt: 'Completed architectural hospitality sanctuary' },
];

function PrecisionBlueprintOverlay({ index }: { index: number }) {
  const draw = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: (delay: number) => ({
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 1.0, delay, ease: ARCHITECTURAL_EASE },
        opacity: { duration: 0.28, delay },
      },
    }),
  };

  return (
    <motion.svg
      key={index}
      viewBox="0 0 640 480"
      className="h-full w-full"
      fill="none"
      initial="hidden"
      animate="visible"
      aria-hidden="true"
    >
      {/* Subtle perimeter registration grid */}
      <g stroke="rgba(159,194,186,0.18)" strokeWidth="0.75">
        <line x1="40" y1="240" x2="600" y2="240" strokeDasharray="3 6" />
        <line x1="320" y1="40" x2="320" y2="440" strokeDasharray="3 6" />
        <rect x="44" y="44" width="552" height="392" strokeOpacity="0.45" />
      </g>

      {index === 0 && (
        <g stroke="#9FC2BA" strokeWidth="1.5">
          <motion.circle cx="320" cy="240" r="142" variants={draw} custom={0} />
          <motion.path d="M128 320 Q320 68 512 320" stroke="#F7F7F5" variants={draw} custom={0.14} />
          <motion.line x1="418" y1="128" x2="218" y2="332" strokeDasharray="6 5" variants={draw} custom={0.28} />
          <motion.circle cx="418" cy="128" r="10" fill="#9FC2BA" variants={draw} custom={0.36} />
          <motion.circle cx="418" cy="128" r="22" strokeOpacity="0.4" variants={draw} custom={0.42} />
        </g>
      )}

      {index === 1 && (
        <g stroke="#F7F7F5" strokeWidth="1.4">
          <motion.rect x="112" y="102" width="196" height="264" variants={draw} custom={0} />
          <motion.rect x="220" y="148" width="196" height="218" stroke="#9FC2BA" variants={draw} custom={0.15} />
          <motion.rect x="330" y="194" width="196" height="172" variants={draw} custom={0.28} />
          <motion.line x1="112" y1="392" x2="526" y2="392" stroke="#9FC2BA" strokeOpacity="0.7" variants={draw} custom={0.4} />
        </g>
      )}

      {index === 2 && (
        <g stroke="#9FC2BA" strokeWidth="1.4">
          <motion.rect x="104" y="112" width="432" height="256" stroke="#F7F7F5" variants={draw} custom={0} />
          <motion.line x1="104" y1="196" x2="536" y2="196" variants={draw} custom={0.16} />
          <motion.line x1="248" y1="112" x2="248" y2="368" variants={draw} custom={0.26} />
          <motion.line x1="392" y1="112" x2="392" y2="368" variants={draw} custom={0.36} />
          <motion.path d="M248 196 A74 74 0 0 1 322 270" stroke="#F7F7F5" variants={draw} custom={0.48} />
        </g>
      )}

      {index === 3 && (
        <g stroke="#9FC2BA" strokeWidth="1.5">
          <motion.path d="M200 358 L440 358" stroke="#F7F7F5" variants={draw} custom={0} />
          <motion.path
            d="M256 358 C228 286, 236 184, 290 142 L350 142 C404 184, 412 286, 384 358"
            variants={draw}
            custom={0.14}
          />
          <motion.ellipse cx="320" cy="142" rx="30" ry="9" stroke="#F7F7F5" variants={draw} custom={0.3} />
          <motion.circle cx="320" cy="242" r="134" strokeOpacity="0.35" strokeDasharray="5 6" variants={draw} custom={0.38} />
        </g>
      )}

      <text
        x="68"
        y="74"
        fill="#9FC2BA"
        fontSize="11"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="0.14em"
      >
        {`PLATE 0${index + 1} · ${PROCESS_STAGES[index].duration.toUpperCase()}`}
      </text>
      <text
        x="572"
        y="416"
        fill="#E4DFD3"
        fontSize="10"
        fontFamily="IBM Plex Mono, monospace"
        textAnchor="end"
        letterSpacing="0.12em"
      >
        SCALE 1:20 · SOLVANG
      </text>
    </motion.svg>
  );
}

export function ProcessMonolith() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stage = PROCESS_STAGES[activeIndex];
  const backdrop = STAGE_BACKDROPS[activeIndex];

  return (
    <section
      id="process"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#0C0E0F] py-20 text-[#F7F7F5] lg:min-h-screen lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
              04 · Choreography of Craft
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.2rem,4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.025em]">
              How a room <span className="italic text-[#E4DFD3]">comes into being</span>
            </h2>
          </div>
          <p className="max-w-[38ch] text-sm leading-relaxed text-[#9C9E98]">
            Eight private commissions annually, stewarded personally from quarry visit to final evening lighting.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive dark chapter list */}
          <div className="lg:col-span-6">
            <div className="divide-y divide-white/10 border-b border-white/10">
              {PROCESS_STAGES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`group flex w-full items-baseline justify-between gap-6 py-5 text-left transition-all cursor-pointer ${
                      isActive ? 'text-[#F7F7F5]' : 'text-[#6F736E] hover:text-[#D8D9D3]'
                    }`}
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-mono text-xs tabular-nums text-[#9FC2BA]">
                        {item.number}
                      </span>
                      <span
                        className={`font-serif text-3xl font-normal tracking-tight transition-transform duration-300 md:text-4xl ${
                          isActive ? 'translate-x-2 italic text-[#F7F7F5]' : ''
                        }`}
                      >
                        {item.title}
                      </span>
                    </div>
                    <span className="hidden shrink-0 font-mono text-[11px] tabular-nums sm:inline">
                      {item.duration}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 min-h-[126px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                >
                  <p className="text-[15px] leading-[1.72] text-[#D8D9D3]">{stage.summary}</p>
                  <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {stage.deliverables.map((del) => (
                      <li key={del} className="flex items-baseline gap-2.5 text-xs text-[#C8CECB]">
                        <span
                          aria-hidden="true"
                          className="h-px w-3 shrink-0 -translate-y-[3px] bg-[#9FC2BA]"
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Atmospheric dark photography plate layered with glowing self-drawing architectural blueprint */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/12 bg-[#090A0B] lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.img
                key={backdrop.src}
                src={backdrop.src}
                alt={backdrop.alt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 0.36, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.65, ease: ARCHITECTURAL_EASE }}
                className="h-full w-full object-cover grayscale contrast-125"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(9,10,11,0.18)_0%,rgba(9,10,11,0.78)_100%)]"
            />
            <div className="absolute inset-0">
              <PrecisionBlueprintOverlay index={activeIndex} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
