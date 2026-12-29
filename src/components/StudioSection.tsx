import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  HERO_IMAGE,
  MARQUEE_ITEMS,
  PRINCIPALS,
  PROJECTS,
  STUDIO_METRICS,
  TESTIMONIALS,
} from '../data/studioData';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

const PRINCIPAL_PLATES = [
  {
    src: PROJECTS[2].image ?? HERO_IMAGE.src,
    alt: 'Fondazione Brera Pavilion gallery daylight architecture',
    caption: 'Copenhagen Studio · Cultural Architecture',
  },
  {
    src: PROJECTS[3].image ?? HERO_IMAGE.src,
    alt: 'Seefeld Courtyard Villa stone and oak interior',
    caption: 'Copenhagen Studio · Private Residences',
  },
  {
    src: PROJECTS[0].image ?? HERO_IMAGE.src,
    alt: 'Higashiyama Sky Residence slatted oak penthouse',
    caption: 'Kyoto Studio · Hospitality & Joinery',
  },
];

export function StudioSection() {
  const repeatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  const [activePrincipal, setActivePrincipal] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const metricsRef = useRef<HTMLDivElement>(null);
  const metricsInView = useInView(metricsRef, { once: true, amount: 'some' });

  const currentQuote = TESTIMONIALS[quoteIdx];
  const activePlate = PRINCIPAL_PLATES[activePrincipal] ?? PRINCIPAL_PLATES[0];

  const handleNextQuote = () =>
    setQuoteIdx((current) => (current + 1) % TESTIMONIALS.length);
  const handlePrevQuote = () =>
    setQuoteIdx((current) => (current - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section
      id="studio"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#090A0B] text-[#F7F7F5]"
    >
      {/* Quiet architectural marquee ribbon */}
      <div className="marquee-wrapper overflow-hidden border-b border-white/10 bg-[#0C0E0F] py-5">
        <div className="flex w-max animate-atelier-marquee items-center gap-12">
          {repeatedItems.map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-12 whitespace-nowrap">
              <span className="font-serif text-xl italic text-[#E4DFD3]/80 md:text-2xl">
                {item}
              </span>
              <span aria-hidden="true" className="text-xs text-[#9FC2BA]">
                ·
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-10 md:py-28">
        {/* Oversized Editorial Metrics Band */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 gap-8 border-b border-white/10 pb-16 md:grid-cols-4 md:gap-10"
        >
          {STUDIO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={metricsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: ARCHITECTURAL_EASE }}
            >
              <p className="font-serif text-[clamp(3.2rem,5.4vw,5.2rem)] font-normal leading-none tracking-[-0.03em] text-[#F7F7F5] lining-nums proportional-nums">
                {metric.value.padStart(2, '0')}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#9C9E98]">{metric.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Principals Architectural Ledger + Cross-Fading Discipline Plate */}
        <div className="mt-20 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
              05 · Leadership &amp; Partners
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.025em]">
              Architects <span className="italic text-[#E4DFD3]">&amp; makers</span>
            </h2>

            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {PRINCIPALS.map((person, index) => {
                const isActive = index === activePrincipal;
                return (
                  <div key={person.name}>
                    <button
                      type="button"
                      onClick={() => setActivePrincipal(index)}
                      onMouseEnter={() => setActivePrincipal(index)}
                      aria-expanded={isActive}
                      className={`group flex w-full items-baseline justify-between gap-4 py-6 text-left transition-colors cursor-pointer ${
                        isActive ? 'text-[#F7F7F5]' : 'text-[#787B75] hover:text-[#E4E4DF]'
                      }`}
                    >
                      <div className="flex items-baseline gap-6">
                        <span className="font-mono text-xs text-[#9FC2BA] tabular-nums">
                          0{index + 1}
                        </span>
                        <div>
                          <h3
                            className={`font-serif text-3xl font-normal tracking-tight transition-transform duration-300 md:text-4xl ${
                              isActive ? 'translate-x-1.5 italic text-[#F7F7F5]' : ''
                            }`}
                          >
                            {person.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#9C9E98]">
                            {person.role} · {person.city}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[#9C9E98] tabular-nums">
                        {person.tenure}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pb-6 pl-10 pr-4">
                            <p className="max-w-[56ch] text-[15px] leading-[1.72] text-[#D8D9D3]">
                              {person.bio}
                            </p>
                            <p className="mt-3 font-mono text-[11px] text-[#9FC2BA]">
                              {person.specialty}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/12 bg-[#121415]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePlate.src}
                  src={activePlate.src}
                  alt={activePlate.alt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 0.85, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: ARCHITECTURAL_EASE }}
                  className="h-full w-full object-cover grayscale contrast-110"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#090A0B]/88 via-transparent to-transparent"
              />
              <p className="absolute bottom-5 left-5 font-mono text-[10px] tracking-[0.16em] text-[#E4DFD3] uppercase">
                {activePlate.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Spotlight Client Voice Carousel */}
        <div className="mt-24 border-t border-white/10 pt-16">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
              Client Perspectives · {String(quoteIdx + 1).padStart(2, '0')} /{' '}
              {String(TESTIMONIALS.length).padStart(2, '0')}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevQuote}
                aria-label="Previous client perspective"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] hover:bg-[#1B3B36] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextQuote}
                aria-label="Next client perspective"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] hover:bg-[#1B3B36] cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentQuote.author}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
                className="max-w-[960px]"
              >
                <p className="font-serif text-[clamp(1.6rem,3vw,2.6rem)] font-normal italic leading-[1.32] text-[#F7F7F5]">
                  “{currentQuote.quote}”
                </p>
                <footer className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#F7F7F5]">{currentQuote.author}</p>
                    <p className="mt-0.5 text-xs text-[#9C9E98]">
                      {currentQuote.role} · {currentQuote.project}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-[#9FC2BA] tabular-nums">
                    {currentQuote.outcome}
                  </p>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
