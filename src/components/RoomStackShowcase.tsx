import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { formatArea, type ProjectItem } from '../utils/studioLogic';

interface RoomStackShowcaseProps {
  onSelectProject: (project: ProjectItem, list: ProjectItem[]) => void;
}

interface StackingRoomSlideProps {
  project: ProjectItem;
  index: number;
  total: number;
  onSelect: () => void;
}

function StackingRoomSlide({
  project,
  index,
  total,
  onSelect,
}: StackingRoomSlideProps) {
  const slideRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: slideRef,
    offset: ['start end', 'end start'],
  });

  // When this slab enters, photo gently un-zooms; as the next slab rolls over it, it recedes in depth
  const imgScale = useTransform(scrollYProgress, [0, 0.45, 1], [1.14, 1.0, 1.06]);
  const cardScale = useTransform(scrollYProgress, [0.55, 1], [1, 0.9]);
  const dimOpacity = useTransform(scrollYProgress, [0.55, 1], [0, 0.58]);
  const titleY = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [64, 0, -40]);
  const numY = useTransform(scrollYProgress, [0.15, 0.55, 0.9], [90, 0, -60]);

  // Subtle live cursor perspective drift inside the full-bleed room
  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 90, damping: 24 });
  const my = useSpring(rawMy, { stiffness: 90, damping: 24 });

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rawMx.set(px * -18);
    rawMy.set(py * -14);
  };

  const handleMouseLeave = () => {
    rawMx.set(0);
    rawMy.set(0);
  };

  return (
    <div
      ref={slideRef}
      style={{ zIndex: index + 1 }}
      className="sticky top-0 h-screen w-full overflow-hidden bg-[#090A0B]"
    >
      <motion.div
        style={{ scale: cardScale }}
        className="relative h-full w-full origin-top will-change-transform"
      >
        <button
          type="button"
          onClick={onSelect}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-cursor="Explore"
          aria-label={`Open full monograph for ${project.title}`}
          className="group relative block h-full w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#9FC2BA]"
        >
          {/* Full-bleed edge-to-edge architectural room photograph with scroll & pointer parallax */}
          <motion.div
            style={{ scale: imgScale, x: mx, y: my }}
            className="absolute inset-[-3%] h-[106%] w-[106%] will-change-transform"
          >
            <img
              src={project.image}
              alt={project.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          {/* Atmospheric dark cinema scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/18 to-black/38"
          />

          {/* Receding depth shadow as the next room rolls over */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 bg-black"
          />

          {/* Monumental background slab index */}
          <motion.span
            aria-hidden="true"
            style={{ y: numY }}
            className="pointer-events-none absolute right-6 top-20 font-serif text-[clamp(6rem,18vw,16rem)] font-normal leading-none tracking-[-0.04em] text-white/[0.16] lining-nums proportional-nums md:right-14 md:top-16"
          >
            {String(index + 1).padStart(2, '0')}
          </motion.span>

          {/* Edge-to-edge bottom architectural monograph overlay */}
          <motion.div
            style={{ y: titleY }}
            className="absolute inset-x-0 bottom-0 z-10 mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 px-6 pb-10 md:flex-row md:items-end md:px-14 md:pb-16 will-change-transform"
          >
            <div className="max-w-[780px]">
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#D7E6E2] uppercase tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} ·{' '}
                {project.location} · {formatArea(project.areaSqm, 'sqm')} · {project.year}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(2.8rem,6.4vw,6.2rem)] font-normal leading-[0.94] tracking-[-0.03em] text-[#F7F7F5] transition-colors duration-500 group-hover:text-[#D7E6E2]">
                {project.title}
              </h2>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#E1E0DA] md:text-[16px]">
                {project.summary}
              </p>
            </div>

            <div className="inline-flex shrink-0 items-center gap-3 border-b border-white/50 pb-2 text-xs font-medium tracking-[0.16em] text-[#F7F7F5] uppercase transition-colors group-hover:border-[#9FC2BA] group-hover:text-[#9FC2BA]">
              <span>View Monograph</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </motion.div>
        </button>
      </motion.div>
    </div>
  );
}

export function RoomStackShowcase({ onSelectProject }: RoomStackShowcaseProps) {
  const photoRooms = PROJECTS.filter((p) => Boolean(p.image));

  return (
    <section
      id="spaces"
      aria-label="Selected architectural rooms"
      className="relative bg-[#090A0B]"
    >
      {photoRooms.map((project, index) => (
        <StackingRoomSlide
          key={project.id}
          project={project}
          index={index}
          total={photoRooms.length}
          onSelect={() => onSelectProject(project, PROJECTS)}
        />
      ))}
    </section>
  );
}
