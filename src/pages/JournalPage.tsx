import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { ARCHITECTURAL_EASE, TextMaskReveal } from '../components/ArchitecturalMotion';
import { ClosingMonolith } from '../components/ClosingMonolith';
import { JOURNAL_ESSAYS, type JournalEssay } from '../data/journalData';
import type { PageRoute } from '../utils/router';

interface JournalPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenInquiry: () => void;
}

export function JournalPage({ onNavigate, onOpenInquiry }: JournalPageProps) {
  const [hoveredEssay, setHoveredEssay] = useState<JournalEssay | null>(null);
  const [activeEssay, setActiveEssay] = useState<JournalEssay | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const readerScrollRef = useRef<HTMLDivElement>(null);

  // Cursor-tracked editorial plate preview
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const previewX = useSpring(rawX, { stiffness: 200, damping: 24, mass: 0.6 });
  const previewY = useSpring(rawY, { stiffness: 200, damping: 24, mass: 0.6 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    rawX.set(Math.min(event.clientX + 28, window.innerWidth - 330));
    rawY.set(Math.max(88, Math.min(event.clientY - 110, window.innerHeight - 230)));
  };

  const handleRowMouseEnter = (
    essay: JournalEssay,
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    const targetX = Math.min(event.clientX + 28, window.innerWidth - 330);
    const targetY = Math.max(88, Math.min(event.clientY - 110, window.innerHeight - 230));
    if (!hoveredEssay) {
      previewX.jump(targetX);
      previewY.jump(targetY);
      rawX.jump(targetX);
      rawY.jump(targetY);
    } else {
      rawX.set(targetX);
      rawY.set(targetY);
    }
    setHoveredEssay(essay);
  };

  useEffect(() => {
    if (!activeEssay) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEssay(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeEssay]);

  useEffect(() => {
    setReadProgress(0);
    if (readerScrollRef.current) {
      readerScrollRef.current.scrollTop = 0;
    }
  }, [activeEssay?.id]);

  const handleReaderScroll = () => {
    const el = readerScrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    setReadProgress(max > 0 ? Math.min(1, el.scrollTop / max) : 1);
  };

  const openNextEssay = () => {
    if (!activeEssay) return;
    const idx = JOURNAL_ESSAYS.findIndex((e) => e.id === activeEssay.id);
    setActiveEssay(JOURNAL_ESSAYS[(idx + 1) % JOURNAL_ESSAYS.length]);
  };

  return (
    <div className="min-h-screen w-full bg-[#090A0B] text-[#F7F7F5]">
      {/* Opening Journal Masthead */}
      <section className="relative flex min-h-[60vh] w-full flex-col justify-end overflow-hidden border-b border-white/10 pt-28 pb-14">
        <img
          src={JOURNAL_ESSAYS[0].image}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22 grayscale contrast-120"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0B] via-[#090A0B]/70 to-[#090A0B]/88" />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-14">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Essays &amp; Field Notes · 2025 — 2026
          </p>
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <TextMaskReveal immediate>
              <h1 className="font-serif text-[clamp(3.6rem,9.2vw,8.4rem)] font-normal leading-[0.88] tracking-[-0.035em] text-[#F7F7F5]">
                Journal<span className="italic text-[#E4DFD3]">.</span>
              </h1>
            </TextMaskReveal>
            <p className="max-w-[44ch] text-sm leading-[1.7] text-[#C8CECB] md:text-base">
              Dispatches on daylight, living patina, timber acoustics, and the ongoing
              conversation between our Copenhagen and Kyoto studios.
            </p>
          </div>
        </div>
      </section>

      {/* Full-Bleed Essay Index */}
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredEssay(null)}
        className="relative mx-auto w-full max-w-[1600px] px-6 py-16 md:px-14 md:py-24"
      >
        <div className="border-t border-white/15">
          {JOURNAL_ESSAYS.map((essay) => (
            <button
              key={essay.id}
              type="button"
              onClick={() => setActiveEssay(essay)}
              onMouseEnter={(e) => handleRowMouseEnter(essay, e)}
              data-cursor="Read"
              className="group grid w-full grid-cols-1 gap-6 border-b border-white/12 py-12 text-left transition-colors hover:border-[#9FC2BA]/60 md:grid-cols-12 md:items-center cursor-pointer"
            >
              <div className="font-mono text-[11px] tracking-[0.2em] text-[#9FC2BA] tabular-nums md:col-span-1">
                {essay.number}
              </div>

              <div className="md:col-span-7">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E9490] uppercase">
                  {essay.category} · {essay.date} · {essay.readTime}
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,4.2vw,3.8rem)] font-normal leading-[1.02] tracking-[-0.028em] text-[#F7F7F5] transition-all duration-300 group-hover:translate-x-2 group-hover:italic group-hover:text-[#E4DFD3]">
                  {essay.title}
                </h2>
                <p className="mt-4 max-w-[58ch] text-sm leading-[1.7] text-[#B7BEB9]">
                  {essay.excerpt}
                </p>
              </div>

              <div className="md:col-span-3 md:hidden">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={essay.image}
                    alt={essay.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between md:col-span-4 md:justify-end md:gap-8">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#9A9F9B] uppercase">
                  By {essay.author}
                </span>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/25 text-[#F7F7F5] transition-all duration-300 group-hover:border-[#9FC2BA] group-hover:bg-[#1B3B36]">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Desktop floating preview plate */}
        <AnimatePresence>
          {hoveredEssay && !activeEssay && (
            <motion.div
              key={hoveredEssay.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
              style={{ x: previewX, y: previewY }}
              className="pointer-events-none fixed top-0 left-0 z-30 hidden h-[210px] w-[300px] overflow-hidden shadow-2xl shadow-black/70 lg:block"
            >
              <img
                src={hoveredEssay.image}
                alt=""
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-white/15" />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Slide-Over Full-Height Essay Reader */}
      <AnimatePresence>
        {activeEssay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activeEssay.title}
            onClick={() => setActiveEssay(null)}
          >
            <motion.article
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.48, ease: ARCHITECTURAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="relative flex h-full w-full max-w-[780px] flex-col bg-[#0C0E0F] text-[#F7F7F5] shadow-2xl"
            >
              {/* Reading progress hairline */}
              <div className="absolute top-0 left-0 right-0 z-20 h-[2px] bg-white/10">
                <div
                  style={{ width: `${Math.round(readProgress * 100)}%` }}
                  className="h-full bg-[#9FC2BA] transition-[width] duration-100"
                />
              </div>

              <div className="flex items-center justify-between border-b border-white/12 px-6 py-5 md:px-10">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                  Essay {activeEssay.number} · {activeEssay.category}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveEssay(null)}
                  aria-label="Close essay reader"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                ref={readerScrollRef}
                onScroll={handleReaderScroll}
                className="flex-1 overflow-y-auto px-6 py-10 md:px-12 md:py-14"
              >
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#8E9490] uppercase">
                  {activeEssay.date} · {activeEssay.readTime} · By {activeEssay.author}
                </p>
                <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,3.8rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[#F7F7F5]">
                  {activeEssay.title}
                </h2>

                <div className="mt-8 aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={activeEssay.image}
                    alt={activeEssay.alt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <blockquote className="my-10 border-y border-white/12 py-8 font-serif text-2xl leading-[1.35] italic text-[#E4DFD3] md:text-3xl">
                  “{activeEssay.pullQuote}”
                </blockquote>

                <div className="max-w-[65ch] space-y-6 text-base leading-[1.82] text-[#D4D9D5]">
                  {activeEssay.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-14 flex items-center justify-between border-t border-white/12 pt-8">
                  <button
                    type="button"
                    onClick={openNextEssay}
                    className="group inline-flex items-center gap-3 font-serif text-2xl italic text-[#F7F7F5] transition-colors hover:text-[#9FC2BA] cursor-pointer"
                  >
                    <span>Next Essay</span>
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveEssay(null);
                      onOpenInquiry();
                    }}
                    className="font-mono text-[10px] tracking-[0.18em] text-[#9FC2BA] uppercase hover:text-[#F7F7F5] cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>

      <ClosingMonolith
        onOpenInquiry={onOpenInquiry}
        onNavigate={onNavigate}
        nextPage={{
          route: { page: 'spaces' },
          kicker: 'Return to Exhibition',
          label: 'Selected Spaces',
        }}
      />
    </div>
  );
}
