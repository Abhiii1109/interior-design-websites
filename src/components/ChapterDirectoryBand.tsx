import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';
import type { PageRoute } from '../utils/router';

interface ChapterDirectoryBandProps {
  onNavigate: (route: PageRoute) => void;
}

const CHAPTERS: { number: string; title: string; subtitle: string; route: PageRoute }[] = [
  {
    number: '01',
    title: 'Spaces',
    subtitle: 'Six residential, hospitality & cultural monographs',
    route: { page: 'spaces' },
  },
  {
    number: '02',
    title: 'Materials',
    subtitle: 'Roman travertine, verde alpi, smoked walnut & raw brass',
    route: { page: 'materials' },
  },
  {
    number: '03',
    title: 'Studio',
    subtitle: 'Copenhagen & Kyoto practice, process & leadership',
    route: { page: 'studio' },
  },
  {
    number: '04',
    title: 'Journal',
    subtitle: 'Essays on northern daylight, patina & acoustic calm',
    route: { page: 'journal' },
  },
];

export function ChapterDirectoryBand({ onNavigate }: ChapterDirectoryBandProps) {
  return (
    <section
      aria-label="Explore studio chapters"
      className="relative w-full border-t border-white/10 bg-[#090A0B] py-24 text-[#F7F7F5] md:py-32"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-14">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#9FC2BA] uppercase">
            Explore SØLV
          </p>
          <p className="font-serif text-xl italic text-[#C8CECB]">
            Four dedicated chapters
          </p>
        </div>

        <div className="border-t border-white/15">
          {CHAPTERS.map((chapter, idx) => (
            <motion.button
              key={chapter.number}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: ARCHITECTURAL_EASE }}
              onClick={() => onNavigate(chapter.route)}
              data-cursor="Enter"
              className="group grid w-full grid-cols-12 items-baseline gap-4 border-b border-white/12 py-8 text-left transition-colors duration-300 hover:border-[#9FC2BA]/65 md:py-10 cursor-pointer"
            >
              <span className="col-span-2 font-mono text-[11px] tracking-[0.2em] text-[#9FC2BA] tabular-nums md:col-span-1">
                {chapter.number}
              </span>
              <span className="col-span-8 font-serif text-[clamp(2.4rem,5.4vw,4.8rem)] font-normal leading-none tracking-[-0.03em] text-[#F7F7F5] transition-all duration-300 group-hover:translate-x-3 group-hover:italic group-hover:text-[#E4DFD3] md:col-span-5">
                {chapter.title}
              </span>
              <span className="hidden text-sm text-[#9A9F9B] md:col-span-5 md:block">
                {chapter.subtitle}
              </span>
              <span className="col-span-2 flex justify-end text-[#9FC2BA] md:col-span-1">
                <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
