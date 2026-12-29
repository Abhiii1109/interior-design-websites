import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARCHITECTURAL_EASE, TextMaskReveal } from '../components/ArchitecturalMotion';
import { ClosingMonolith } from '../components/ClosingMonolith';
import {
  HERO_IMAGE,
  MATERIAL_FLATLAY_IMAGE,
  PRINCIPALS,
  PROCESS_STAGES,
  PROJECTS,
  STUDIO_METRICS,
  TESTIMONIALS,
} from '../data/studioData';
import type { PageRoute } from '../utils/router';

interface StudioPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

const MANIFESTO_WORDS =
  'Architecture is quieter than sculpture and more permanent than fashion. We strip away visual noise until daylight, acoustic calm, and honest stone carry the entire room.'.split(
    ' '
  );

const STAGE_IMAGES = [
  HERO_IMAGE.src,
  MATERIAL_FLATLAY_IMAGE.src,
  PROJECTS[3].image ?? HERO_IMAGE.src,
  PROJECTS[0].image ?? HERO_IMAGE.src,
];

const PARTNER_IMAGES = [
  PROJECTS[2].image ?? HERO_IMAGE.src,
  PROJECTS[3].image ?? HERO_IMAGE.src,
  PROJECTS[0].image ?? HERO_IMAGE.src,
];

function IlluminatedWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.82;
  const end = start + 0.14;
  const opacity = useTransform(progress, [start, end], [0.18, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] will-change-transform">
      {word}
    </motion.span>
  );
}

function ProcessStageBand({ stage, index }: { stage: (typeof PROCESS_STAGES)[number]; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[82vh] w-full items-center overflow-hidden border-t border-white/10 py-24"
    >
      <img
        src={STAGE_IMAGES[index % STAGE_IMAGES.length]}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 grayscale contrast-125"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090A0B] via-[#090A0B]/82 to-[#090A0B]/68" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-12 px-6 md:grid-cols-12 md:px-14">
        <div className="md:col-span-7">
          <div className="flex items-center gap-4 font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase tabular-nums">
            <span>Phase {stage.number}</span>
            <span className="h-px w-8 bg-[#9FC2BA]/40" />
            <span>{stage.duration}</span>
          </div>
          <h3 className="mt-4 font-serif text-[clamp(2.5rem,5.2vw,4.8rem)] font-normal leading-[0.98] tracking-[-0.028em] text-[#F7F7F5]">
            {stage.title}
          </h3>
          <p className="mt-6 max-w-[54ch] text-base leading-[1.72] text-[#D4D9D5]">
            {stage.summary}
          </p>
          <ul className="mt-8 space-y-3 border-t border-white/12 pt-6">
            {stage.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-[#C3C9C4]">
                <span className="h-1 w-1 rounded-full bg-[#9FC2BA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Self-drawing architectural elevation blueprint */}
        <div className="flex items-center justify-center md:col-span-5">
          <svg
            viewBox="0 0 320 260"
            className="h-auto w-full max-w-[340px] text-[#9FC2BA]"
            fill="none"
            aria-hidden="true"
          >
            <motion.rect
              x="24"
              y="28"
              width="272"
              height="204"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.45"
              style={{ pathLength }}
            />
            {index === 0 && (
              <>
                <motion.circle
                  cx="160"
                  cy="130"
                  r="64"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
                <motion.line
                  x1="24"
                  y1="130"
                  x2="296"
                  y2="130"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeOpacity="0.6"
                  style={{ pathLength }}
                />
                <motion.line
                  x1="160"
                  y1="28"
                  x2="160"
                  y2="232"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeOpacity="0.6"
                  style={{ pathLength }}
                />
              </>
            )}
            {index === 1 && (
              <>
                <motion.rect
                  x="60"
                  y="64"
                  width="92"
                  height="132"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
                <motion.rect
                  x="168"
                  y="64"
                  width="92"
                  height="60"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
                <motion.rect
                  x="168"
                  y="136"
                  width="92"
                  height="60"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
              </>
            )}
            {index === 2 && (
              <>
                <motion.path
                  d="M24 196 L104 196 L104 92 L216 92 L216 196 L296 196"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  style={{ pathLength }}
                />
                <motion.path
                  d="M104 92 A56 56 0 0 1 216 92"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
              </>
            )}
            {index === 3 && (
              <>
                <motion.path
                  d="M60 176 L260 176 M96 176 L96 112 L224 112 L224 176"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  style={{ pathLength }}
                />
                <motion.line
                  x1="160"
                  y1="28"
                  x2="160"
                  y2="112"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
                <motion.circle
                  cx="160"
                  cy="112"
                  r="8"
                  stroke="currentColor"
                  strokeWidth="1"
                  style={{ pathLength }}
                />
              </>
            )}
          </svg>
        </div>
      </div>
    </section>
  );
}

export function StudioPage({ onNavigate, onOpenInquiry }: StudioPageProps) {
  const [activePartner, setActivePartner] = useState(0);
  const [activeQuote, setActiveQuote] = useState(0);

  const manifestoRef = useRef<HTMLElement>(null);
  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ['start end', 'end center'],
  });

  const quote = TESTIMONIALS[activeQuote];

  return (
    <div className="min-h-screen w-full bg-[#090A0B] text-[#F7F7F5]">
      {/* Opening Studio Title */}
      <section className="relative flex min-h-[76vh] w-full flex-col justify-end overflow-hidden border-b border-white/10 pt-28 pb-16">
        <img
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-32 grayscale contrast-115"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/60 to-[#090A0B]/85" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-14">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Copenhagen · Kyoto · Est. 2012
          </p>
          <TextMaskReveal immediate className="mt-4">
            <h1 className="font-serif text-[clamp(3.6rem,9.2vw,8.4rem)] font-normal leading-[0.88] tracking-[-0.035em] text-[#F7F7F5]">
              The Studio<span className="italic text-[#E4DFD3]">.</span>
            </h1>
          </TextMaskReveal>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6 border-t border-white/12 pt-8">
            {STUDIO_METRICS.map((metric) => (
              <div key={metric.label}>
                <p className="font-serif text-4xl text-[#F7F7F5] lining-nums proportional-nums md:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#9A9F9B] uppercase">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Word-by-Word Scroll-Illuminated Manifesto */}
      <section
        ref={manifestoRef}
        className="mx-auto flex min-h-[72vh] max-w-[1600px] items-center px-6 py-24 md:px-14 md:py-32"
      >
        <div className="max-w-[1160px]">
          <p className="mb-8 font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Practice Philosophy
          </p>
          <h2 className="font-serif text-[clamp(2.2rem,5vw,4.5rem)] font-normal leading-[1.12] tracking-[-0.025em] text-[#F7F7F5]">
            {MANIFESTO_WORDS.map((word, idx) => (
              <IlluminatedWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={MANIFESTO_WORDS.length}
                progress={manifestoProgress}
              />
            ))}
          </h2>
        </div>
      </section>

      {/* Four-Stage Architectural Process with Self-Drawing Blueprints */}
      {PROCESS_STAGES.map((stage, idx) => (
        <ProcessStageBand key={stage.number} stage={stage} index={idx} />
      ))}

      {/* Interactive Leadership Ledger with Cross-Fading Architectural Plate */}
      <section className="w-full border-t border-white/12 bg-[#0B0D0E] py-24 md:py-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 px-6 md:grid-cols-12 md:px-14">
          <div className="md:col-span-7">
            <p className="mb-10 font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
              Leadership
            </p>
            <div className="border-t border-white/15">
              {PRINCIPALS.map((partner, idx) => {
                const isActive = activePartner === idx;
                return (
                  <button
                    key={partner.name}
                    type="button"
                    onMouseEnter={() => setActivePartner(idx)}
                    onClick={() => setActivePartner(idx)}
                    className="group w-full border-b border-white/12 py-8 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3
                        className={`font-serif text-[clamp(2rem,3.6vw,3.3rem)] font-normal leading-none tracking-[-0.025em] transition-all duration-300 ${
                          isActive
                            ? 'translate-x-2 italic text-[#9FC2BA]'
                            : 'text-[#F7F7F5] group-hover:translate-x-1'
                        }`}
                      >
                        {partner.name}
                      </h3>
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E9490] uppercase">
                        {partner.city} · {partner.tenure}
                      </span>
                    </div>
                    <p className="mt-2 font-mono text-[10px] tracking-[0.18em] text-[#B7BEB9] uppercase">
                      {partner.role} — {partner.specialty}
                    </p>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                          className="overflow-hidden pt-4 text-sm leading-[1.7] text-[#C8CECB] max-w-[54ch]"
                        >
                          {partner.bio}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative md:col-span-5">
            <div className="sticky top-28 aspect-[4/5] w-full overflow-hidden bg-[#121415]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePartner}
                  src={PARTNER_IMAGES[activePartner % PARTNER_IMAGES.length]}
                  alt=""
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 0.85, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                  className="h-full w-full object-cover grayscale contrast-115"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between">
                <span className="font-serif text-xl italic text-[#F7F7F5]">
                  {PRINCIPALS[activePartner].name}
                </span>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                  {PRINCIPALS[activePartner].city} Studio
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Perspective Spotlight */}
      <section className="w-full border-t border-white/12 bg-[#090A0B] py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-6 md:px-14">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
              Client Perspectives
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous perspective"
                onClick={() =>
                  setActiveQuote((q) => (q - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next perspective"
                onClick={() => setActiveQuote((q) => (q + 1) % TESTIMONIALS.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={quote.author}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="mt-12 max-w-[1040px]"
            >
              <p className="font-serif text-[clamp(1.7rem,3.6vw,3.1rem)] font-normal leading-[1.24] italic text-[#F1F1EC]">
                “{quote.quote}”
              </p>
              <footer className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/12 pt-6">
                <div>
                  <span className="font-serif text-xl text-[#F7F7F5]">{quote.author}</span>
                  <span className="ml-3 font-mono text-[10px] tracking-[0.16em] text-[#9A9F9B] uppercase">
                    {quote.role}
                  </span>
                </div>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#9FC2BA] uppercase">
                  {quote.project}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
      </section>

      <ClosingMonolith
        onOpenInquiry={onOpenInquiry}
        onNavigate={onNavigate}
        nextPage={{
          route: { page: 'journal' },
          kicker: 'Next Chapter · 04',
          label: 'Architectural Journal',
        }}
      />
    </div>
  );
}
