import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';
import type { PageRoute } from '../utils/router';
import { MagneticButton } from './ArchitecturalMotion';

interface ClosingMonolithProps {
  onOpenInquiry: () => void;
  onNavigate: (route: PageRoute) => void;
  nextPage?: { route: PageRoute; label: string; kicker: string };
}

export function ClosingMonolith({
  onOpenInquiry,
  onNavigate,
  nextPage,
}: ClosingMonolithProps) {
  const stageRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end end'],
  });

  const topLineX = useTransform(scrollYProgress, [0, 0.8], ['-10%', '0%']);
  const bottomLineX = useTransform(scrollYProgress, [0, 0.8], ['10%', '0%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, 1.0]);

  return (
    <section
      id="closing"
      ref={stageRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#090A0B] text-[#F7F7F5]"
    >
      {/* Dimmed atmospheric architectural background */}
      <motion.div
        aria-hidden="true"
        style={{ scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={HERO_IMAGE.src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-26 grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0B] via-[#090A0B]/70 to-[#090A0B]" />
      </motion.div>

      {/* Optional Next-Page Portal Band */}
      {nextPage ? (
        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] items-center justify-between gap-6 border-b border-white/10 px-6 pt-20 pb-8 md:px-14 md:pt-24">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            {nextPage.kicker}
          </p>
          <button
            type="button"
            onClick={() => onNavigate(nextPage.route)}
            data-cursor="Enter"
            className="group inline-flex items-center gap-3 font-serif text-2xl italic text-[#F7F7F5] transition-colors hover:text-[#9FC2BA] cursor-pointer md:text-3xl"
          >
            <span>{nextPage.label}</span>
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      ) : (
        <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col justify-between gap-4 px-6 pt-20 md:flex-row md:items-start md:px-14 md:pt-24">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Copenhagen · Kyoto · Est. 2012
          </p>
          <p className="max-w-[52ch] text-sm leading-[1.7] text-[#C8CECB] md:text-right">
            SØLV unites twelve architects, lighting designers, and cabinetmakers crafting
            quiet residences, hotels, and pavilions built to age gracefully across decades.
          </p>
        </div>
      )}

      {/* Monumental Center Closing Call-to-Action */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-[1600px] flex-col items-center justify-center px-6 py-10 text-center md:px-14">
        <h2 className="flex w-full flex-col items-center font-serif text-[clamp(3.6rem,9.6vw,9.4rem)] font-normal leading-[0.9] tracking-[-0.035em] text-[#F7F7F5]">
          <motion.span style={{ x: topLineX }} className="block will-change-transform">
            Let&apos;s shape
          </motion.span>
          <motion.span
            style={{ x: bottomLineX }}
            className="block italic text-[#E4DFD3] will-change-transform"
          >
            your space.
          </motion.span>
        </h2>

        <div className="mt-10">
          <MagneticButton
            type="button"
            onClick={onOpenInquiry}
            ariaLabel="Open private consultation drawer"
            className="group relative flex h-32 w-32 items-center justify-center rounded-full border border-[#9FC2BA]/55 bg-[#1B3B36]/85 text-xs font-medium tracking-[0.18em] text-[#F7F7F5] uppercase backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#F7F7F5] hover:bg-[#1B3B36] cursor-pointer md:h-36 md:w-36"
          >
            <span data-cursor="Inquire">Inquire</span>
          </MagneticButton>
        </div>
      </div>

      {/* Whisper-clean minimal closing footer bar */}
      <footer className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-start justify-between gap-6 border-t border-white/12 px-6 py-7 text-xs text-[#9C9E98] md:flex-row md:items-center md:px-14">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ page: 'home' });
          }}
          className="font-serif text-xl font-medium tracking-[0.14em] text-[#F7F7F5] transition-colors hover:text-[#9FC2BA]"
        >
          SØLV
        </a>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
          {(
            [
              { route: { page: 'spaces' }, label: 'Spaces' },
              { route: { page: 'materials' }, label: 'Materials' },
              { route: { page: 'studio' }, label: 'Studio' },
              { route: { page: 'journal' }, label: 'Journal' },
            ] as { route: PageRoute; label: string }[]
          ).map((item) => (
            <a
              key={item.label}
              href={`#/${item.route.page}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.route);
              }}
              className="transition-colors hover:text-[#F7F7F5]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="mailto:hello@solv.studio"
            className="font-mono text-[11px] text-[#9FC2BA] transition-colors hover:text-[#F7F7F5]"
          >
            hello@solv.studio
          </a>
        </nav>

        <p className="text-[#7E807A]">© {new Date().getFullYear()} SØLV</p>
      </footer>
    </section>
  );
}
