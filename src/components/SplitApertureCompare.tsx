import { useCallback, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import { PROJECTS } from '../data/studioData';

export function SplitApertureCompare() {
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [dragging, setDragging] = useState<boolean>(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const featureRoom = PROJECTS[0];

  const updateSplitFromClientX = useCallback((clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.min(92, Math.max(8, raw)));
  }, []);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    updateSplitFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      updateSplitFromClientX(event.clientX);
    } else if (event.pointerType === 'mouse') {
      updateSplitFromClientX(event.clientX);
    }
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setSplitPercent((prev) => Math.max(8, prev - 5));
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      setSplitPercent((prev) => Math.min(92, prev + 5));
    }
  };

  return (
    <section
      id="contrast"
      aria-label="Interactive daylight and nocturne architectural comparison"
      className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#090A0B]"
    >
      <div
        ref={stageRef}
        role="slider"
        tabIndex={0}
        aria-label="Slide to compare daylight and nocturne architectural lighting"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={Math.round(splitPercent)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={handleKeyDown}
        data-cursor="Drag"
        className="relative h-full w-full cursor-ew-resize select-none touch-none focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#9FC2BA]"
      >
        {/* Base Layer (Right Side): Deep Nocturne Cove Lighting + Faint Architectural Blueprint */}
        <div className="absolute inset-0">
          <img
            src={featureRoom.image}
            alt="Higashiyama Sky Residence illuminated at night"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-[0.38] contrast-125 saturate-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#04070D]/80 via-[#08121B]/55 to-[#050608]/88"
          />
          {/* Subtle warm architectural cove glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[12%] top-[5%] h-[32%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,196,118,0.48)_0%,transparent_72%)] mix-blend-screen"
          />
          {/* Ultra-refined translucent drafting grid etched over the dark room */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
            fill="none"
          >
            <g stroke="#9FC2BA" strokeOpacity="0.26" strokeWidth="0.75">
              {Array.from({ length: 15 }).map((_, i) => (
                <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="900" />
              ))}
              {Array.from({ length: 10 }).map((_, i) => (
                <line key={`h-${i}`} x1="0" y1={i * 100} x2="1440" y2={i * 100} />
              ))}
            </g>
            <g stroke="#9FC2BA" strokeOpacity="0.6" strokeWidth="1">
              <line x1="0" y1="260" x2="1440" y2="260" strokeDasharray="6 6" />
              <circle cx="905" cy="528" r="7" />
              <line x1="905" y1="528" x2="905" y2="380" strokeDasharray="4 4" />
            </g>
            <text
              x="920"
              y="386"
              fill="#C6DDD7"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
              letterSpacing="0.14em"
            >
              NOCTURNE · 2,400K COVE
            </text>
          </svg>
        </div>

        {/* Clipped Foreground Layer (Left Side): Warm Golden Morning Daylight */}
        <motion.div
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
          className="absolute inset-0 will-change-[clip-path]"
        >
          <img
            src={featureRoom.image}
            alt="Higashiyama Sky Residence bathed in golden morning daylight"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center brightness-[1.02] contrast-[1.04] saturate-[1.06]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#C78344]/22 via-transparent to-white/10 mix-blend-overlay"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/52 via-black/14 to-transparent"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/32 via-transparent to-black/56"
          />
        </motion.div>

        {/* Monumental Split Display Words — mirrors the Hero's poetic scale */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between px-6 md:px-14"
        >
          <span className="font-serif text-[clamp(3.6rem,11vw,10.5rem)] font-normal leading-none tracking-[-0.03em] text-[#F7F7F5] drop-shadow-[0_10px_36px_rgba(0,0,0,0.68)]">
            Day
          </span>
          <span className="font-serif text-[clamp(3.6rem,11vw,10.5rem)] font-normal italic leading-none tracking-[-0.03em] text-[#DCEBE7] drop-shadow-[0_10px_40px_rgba(0,0,0,0.68)]">
            Night
          </span>
        </div>

        {/* Razor-thin vertical split hairline & floating handle */}
        <div
          aria-hidden="true"
          style={{ left: `${splitPercent}%` }}
          className="pointer-events-none absolute inset-y-0 z-30 w-px -translate-x-1/2 bg-white/80 shadow-[0_0_24px_rgba(255,255,255,0.45)]"
        >
          <div className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-[#090A0B]/70 text-[#F7F7F5] backdrop-blur-md">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Quiet bottom poetic label */}
        <div className="pointer-events-none absolute inset-x-0 bottom-8 z-20 flex items-end justify-between px-6 md:bottom-12 md:px-14">
          <p className="font-mono text-[10px] tracking-[0.22em] text-[#F7F7F5]/85 uppercase md:text-[11px]">
            Higashiyama Sky Residence · 06:30 vs 21:30
          </p>
          <p className="hidden font-mono text-[10px] tracking-[0.2em] text-[#C6DDD7]/85 uppercase sm:block">
            Sweep cursor across frame
          </p>
        </div>
      </div>
    </section>
  );
}
