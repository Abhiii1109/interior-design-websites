import { useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Eye, Sun } from 'lucide-react';
import { PROJECTS } from '../data/studioData';
import { computeSolarArcPoint, computeSolarState } from '../utils/studioLogic';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

const PRESET_TIMES = [
  { label: 'Dawn', hour: 6.5 },
  { label: 'Zenith', hour: 12.5 },
  { label: 'Golden Hour', hour: 17.5 },
  { label: 'Nocturne', hour: 21.0 },
];

export function DaylightRoomStage() {
  const [hour, setHour] = useState<number>(17.5);
  const [xrayLocked, setXrayLocked] = useState<boolean>(false);
  const [lensPos, setLensPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 52,
    y: 48,
    active: false,
  });

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 'some' });
  const featureRoom = PROJECTS[0];
  const solar = useMemo(() => computeSolarState(hour), [hour]);
  const arcPoint = useMemo(() => computeSolarArcPoint(hour), [hour]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setLensPos({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setLensPos((prev) => ({ ...prev, active: false }));
  };

  const showXray = xrayLocked || lensPos.active;

  return (
    <section
      id="daylight"
      ref={sectionRef}
      className="relative bg-[#090A0B] text-[#F7F7F5] lg:h-screen lg:min-h-[760px]"
    >
      <div className="mx-auto flex h-full max-w-[1440px] flex-col justify-between px-6 pt-20 pb-8 md:px-10 lg:pt-[84px] lg:pb-7">
        {/* Compact architectural chapter header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
          className="mb-5 flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end"
        >
          <div className="flex flex-col gap-1">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
              01 · Live Solar Study
            </p>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] font-normal leading-[1.02] tracking-[-0.025em]">
              Light is our <span className="italic text-[#E4DFD3]">primary material</span>
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <span className="hidden font-mono text-[11px] text-[#9C9E98] md:inline tabular-nums">
              {featureRoom.title} · {solar.kelvin.toLocaleString('en-US')}K
            </span>
            <button
              type="button"
              onClick={() => setXrayLocked((prev) => !prev)}
              aria-pressed={xrayLocked}
              data-cursor={xrayLocked ? 'Photo' : 'X-Ray'}
              className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
                xrayLocked
                  ? 'border-[#9FC2BA] bg-[#1B3B36] text-[#F7F7F5]'
                  : 'border-white/20 bg-white/[0.04] text-[#E4E4DF] hover:border-[#9FC2BA]/70 hover:bg-white/[0.08]'
              }`}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{xrayLocked ? 'Exit Drafting View' : 'Drafting X-Ray View'}</span>
            </button>
          </div>
        </motion.div>

        {/* Main interactive full-bleed solar room theatre — sized to always keep scrubber in viewport */}
        <motion.div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-cursor={xrayLocked ? 'CAD' : 'Scan'}
          initial={{ opacity: 0, scale: 0.985 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.85, delay: 0.08, ease: ARCHITECTURAL_EASE }}
          className="relative aspect-[16/9] w-full flex-1 overflow-hidden rounded-sm border border-white/10 bg-[#101213] select-none lg:aspect-auto lg:min-h-0"
        >
          {/* Base architectural room photography modulated live by solar atmosphere */}
          <img
            src={featureRoom.image}
            alt={featureRoom.alt}
            referrerPolicy="no-referrer"
            style={{ filter: solar.cssFilter }}
            className="h-full w-full object-cover object-center transition-[filter] duration-250 ease-out"
          />

          {/* Soft feathered atmospheric sun wash (no harsh stripe edges) */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(ellipse 56% 78% at ${solar.beamXPercent}% 22%, rgba(255,226,174,${(
                solar.beamOpacity * 0.78
              ).toFixed(2)}) 0%, rgba(255,204,132,${(solar.beamOpacity * 0.25).toFixed(
                2
              )}) 45%, transparent 78%)`,
            }}
            className="pointer-events-none absolute inset-0 mix-blend-screen transition-all duration-300 ease-out"
          />

          {/* Directional ambient golden/warm floor bounce */}
          <div
            aria-hidden="true"
            style={{ opacity: solar.warmOverlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#B66424]/48 via-[#E2974B]/22 to-transparent mix-blend-overlay transition-opacity duration-300"
          />

          {/* Nocturne indigo dusk envelope */}
          <div
            aria-hidden="true"
            style={{ opacity: solar.nightOverlayOpacity }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05080E]/88 via-[#0A1118]/66 to-[#050607]/90 transition-opacity duration-300"
          />

          {/* Warm architectural cove lighting bloom at dusk & night */}
          <div
            aria-hidden="true"
            style={{ opacity: Math.max(0, (solar.nightOverlayOpacity - 0.1) * 1.25) }}
            className="pointer-events-none absolute inset-x-[10%] top-[6%] h-[30%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,198,120,0.58)_0%,transparent_72%)] mix-blend-screen transition-opacity duration-300"
          />

          {/* Architectural hairline vignette grounding room edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_58%,rgba(9,10,11,0.58)_100%)]"
          />

          {/* Precision CAD Blueprint X-Ray Overlay (Full when locked OR circular aperture lens under cursor) */}
          <div
            aria-hidden="true"
            style={{
              opacity: showXray ? 1 : 0,
              clipPath: xrayLocked
                ? 'circle(150% at 50% 50%)'
                : `circle(160px at ${lensPos.x}% ${lensPos.y}%)`,
            }}
            className="pointer-events-none absolute inset-0 bg-[#081311]/88 transition-opacity duration-200 will-change-[clip-path]"
          >
            <svg
              viewBox="0 0 1200 680"
              className="h-full w-full"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
            >
              <g stroke="rgba(159,194,186,0.14)" strokeWidth="0.75">
                {Array.from({ length: 13 }).map((_, i) => (
                  <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="680" />
                ))}
                {Array.from({ length: 8 }).map((_, i) => (
                  <line key={`h-${i}`} x1="0" y1={i * 100} x2="1200" y2={i * 100} />
                ))}
              </g>

              <g stroke="#9FC2BA" strokeWidth="1.2">
                <path
                  d="M0 190 L560 0 M160 190 L660 0 M320 190 L760 0 M480 190 L860 0 M640 190 L980 0 M800 190 L1100 0 M960 190 L1200 60"
                  strokeOpacity="0.58"
                />
                <line x1="0" y1="190" x2="1200" y2="190" strokeOpacity="0.82" />
                <rect x="520" y="388" width="465" height="22" fill="rgba(27,59,54,0.48)" />
                <rect x="556" y="410" width="90" height="190" />
                <rect x="850" y="410" width="90" height="190" />
                <rect
                  x="44"
                  y="348"
                  width="405"
                  height="142"
                  strokeOpacity="0.85"
                  strokeDasharray="6 4"
                />
                <line x1="250" y1="190" x2="250" y2="540" strokeOpacity="0.7" />
                <line x1="720" y1="190" x2="720" y2="540" strokeOpacity="0.7" />
                <line x1="1010" y1="190" x2="1010" y2="540" strokeOpacity="0.7" />
                <circle cx="752" cy="399" r="9" fill="#081311" />
                <circle cx="752" cy="399" r="2.8" fill="#9FC2BA" />
                <line x1="752" y1="399" x2="752" y2="290" strokeDasharray="4 4" />
                <line x1="520" y1="628" x2="985" y2="628" strokeOpacity="0.85" />
                <line x1="520" y1="620" x2="520" y2="636" />
                <line x1="985" y1="620" x2="985" y2="636" />
              </g>

              <g
                fill="#C6DDD7"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="12"
                letterSpacing="0.08em"
              >
                <text x="765" y="285">TRAVERTINE MONOLITH · 2,800 × 1,050 MM</text>
                <text x="752" y="652" textAnchor="middle">SPAN 2,800 MM</text>
                <text x="64" y="334">LOW BOUCLÉ SEATING · H 680 MM</text>
                <text x="64" y="172">WHITE OAK SLATS · 900 MM MODULE</text>
                <text x="1030" y="172">GLAZING U-VAL 0.68</text>
              </g>
            </svg>
          </div>

          {/* Floating lens crosshair ring following cursor */}
          {lensPos.active && !xrayLocked && (
            <div
              aria-hidden="true"
              style={{
                left: `${lensPos.x}%`,
                top: `${lensPos.y}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="pointer-events-none absolute h-[320px] w-[320px] rounded-full border border-[#9FC2BA]/60 shadow-[0_0_40px_rgba(159,194,186,0.18)]"
            />
          )}

          {/* Subtle bottom whisper prompt */}
          {!showXray && (
            <div className="pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-[#F7F7F5]/85 uppercase md:flex">
              <span className="h-px w-6 bg-[#9FC2BA]/70" />
              <span>Hover across space to scan CAD elevation</span>
              <span className="h-px w-6 bg-[#9FC2BA]/70" />
            </div>
          )}
        </motion.div>

        {/* Integrated Solar Arc Console — always visible inside 1440×900 above fold */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.7, delay: 0.16, ease: ARCHITECTURAL_EASE }}
          className="mt-5 grid grid-cols-1 items-center gap-6 border-t border-white/10 pt-5 md:grid-cols-12"
        >
          {/* Current time + phase */}
          <div className="flex items-center gap-4 md:col-span-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#9FC2BA]/40 bg-[#1B3B36]/55 text-[#9FC2BA]">
              <Sun className="h-4 w-4" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-2xl font-normal leading-none text-[#F7F7F5] tabular-nums">
                {solar.timeLabel}
              </p>
              <p className="mt-1 text-xs text-[#9C9E98]">{solar.phaseLabel}</p>
            </div>
          </div>

          {/* Interactive curved SVG solar arc + presets + range slider */}
          <div className="md:col-span-6">
            <div className="mb-1 flex items-center justify-between gap-2">
              {PRESET_TIMES.map((preset) => {
                const isClose = Math.abs(hour - preset.hour) < 0.8;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setHour(preset.hour)}
                    className={`font-mono text-[11px] transition-colors cursor-pointer whitespace-nowrap ${
                      isClose
                        ? 'text-[#9FC2BA] underline underline-offset-4'
                        : 'text-[#8B8E88] hover:text-[#F7F7F5]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full">
              <div className="relative h-11 w-full">
                <svg
                  viewBox="0 0 360 72"
                  preserveAspectRatio="none"
                  className="h-full w-full overflow-visible"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="60"
                    x2="360"
                    y2="60"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={Array.from({ length: 25 })
                      .map((_, i) => {
                        const t = i / 24;
                        const px = (t * 360).toFixed(1);
                        const py = (60 - Math.sin(t * Math.PI) * 46).toFixed(1);
                        return `${i === 0 ? 'M' : 'L'}${px} ${py}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="rgba(159,194,186,0.45)"
                    strokeWidth="1.25"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
                {/* Vertical guide line & perfectly round sun orb locked to exact slider progress */}
                <div
                  aria-hidden="true"
                  style={{
                    left: `${(arcPoint.progress * 100).toFixed(2)}%`,
                    top: `${((arcPoint.y / 72) * 100).toFixed(2)}%`,
                  }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span
                    className={`block h-5 w-5 rounded-full transition-colors ${
                      arcPoint.isDaylight
                        ? 'bg-[#F5D399]/25'
                        : 'bg-[#9FC2BA]/20'
                    }`}
                  />
                  <span
                    className={`absolute inset-0 m-auto block h-2 w-2 rounded-full transition-colors ${
                      arcPoint.isDaylight ? 'bg-[#F5D399]' : 'bg-[#9FC2BA]'
                    }`}
                  />
                </div>
                <div
                  aria-hidden="true"
                  style={{
                    left: `${(arcPoint.progress * 100).toFixed(2)}%`,
                    top: `${((arcPoint.y / 72) * 100).toFixed(2)}%`,
                    bottom: '-4px',
                  }}
                  className="pointer-events-none absolute w-px -translate-x-1/2 bg-white/15"
                />
              </div>
              <label htmlFor="solar-time-slider" className="sr-only">
                Adjust time of day to preview sunlight inside the room
              </label>
              <input
                id="solar-time-slider"
                type="range"
                min={5.5}
                max={22}
                step={0.1}
                value={hour}
                onChange={(e) => setHour(Number(e.target.value))}
                className="solar-scrubber relative z-10 -mt-1.5"
              />
            </div>
          </div>

          {/* Crisp numeric optical readouts */}
          <dl className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4 text-xs md:col-span-3 md:border-t-0 md:border-l md:pt-0 md:pl-6">
            <div>
              <dt className="text-[#8B8E88]">Altitude</dt>
              <dd className="mt-1 font-mono text-sm text-[#F7F7F5] tabular-nums">
                {solar.altitudeDeg}°
              </dd>
            </div>
            <div>
              <dt className="text-[#8B8E88]">Azimuth</dt>
              <dd className="mt-1 font-mono text-sm text-[#F7F7F5] tabular-nums">
                {solar.azimuthDeg}°
              </dd>
            </div>
            <div>
              <dt className="text-[#8B8E88]">Kelvin</dt>
              <dd className="mt-1 font-mono text-sm text-[#F7F7F5] tabular-nums">
                {solar.kelvin}K
              </dd>
            </div>
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
