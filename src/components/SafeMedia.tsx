import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SafeMediaProps {
  src?: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
  blueprintVariant?: 'courtyard' | 'pavilion';
  priority?: boolean;
}

export function ArchitecturalBlueprintPlate({
  variant = 'courtyard',
  title,
}: {
  variant?: 'courtyard' | 'pavilion';
  title?: string;
}) {
  if (variant === 'pavilion') {
    return (
      <div className="relative flex h-full w-full items-center justify-center bg-[#141717] p-8 text-[#F7F7F5]">
        <svg
          viewBox="0 0 640 440"
          className="h-full w-full max-w-[540px]"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="rgba(247,247,245,0.14)" strokeWidth="1">
            <line x1="60" y1="60" x2="580" y2="60" />
            <line x1="60" y1="380" x2="580" y2="380" />
            <line x1="60" y1="60" x2="60" y2="380" />
            <line x1="580" y1="60" x2="580" y2="380" />
            <line x1="320" y1="40" x2="320" y2="400" strokeDasharray="4 6" />
          </g>
          {/* Pavilion roof & soaking pools */}
          <rect x="110" y="100" width="420" height="240" stroke="rgba(247,247,245,0.72)" strokeWidth="1.5" />
          <rect x="150" y="140" width="150" height="160" stroke="#9FC2BA" strokeWidth="1.2" fill="rgba(27,59,54,0.45)" />
          <rect x="340" y="140" width="150" height="72" stroke="rgba(247,247,245,0.55)" strokeWidth="1" />
          <rect x="340" y="228" width="150" height="72" stroke="rgba(247,247,245,0.55)" strokeWidth="1" />
          <circle cx="225" cy="220" r="38" stroke="rgba(247,247,245,0.35)" strokeWidth="1" />
          <line x1="150" y1="180" x2="300" y2="180" stroke="rgba(247,247,245,0.22)" strokeWidth="0.75" />
          <line x1="150" y1="260" x2="300" y2="260" stroke="rgba(247,247,245,0.22)" strokeWidth="0.75" />
          {/* Architectural dimension ticks */}
          <line x1="110" y1="84" x2="530" y2="84" stroke="rgba(247,247,245,0.4)" strokeWidth="0.8" />
          <line x1="110" y1="78" x2="110" y2="90" stroke="rgba(247,247,245,0.4)" strokeWidth="0.8" />
          <line x1="530" y1="78" x2="530" y2="90" stroke="rgba(247,247,245,0.4)" strokeWidth="0.8" />
          <text
            x="320"
            y="77"
            fill="rgba(247,247,245,0.6)"
            fontSize="10"
            fontFamily="IBM Plex Mono, monospace"
            textAnchor="middle"
            letterSpacing="0.08em"
          >
            18,400 MM
          </text>
          <text
            x="225"
            y="328"
            fill="rgba(159,194,186,0.85)"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
            textAnchor="middle"
            letterSpacing="0.1em"
          >
            THERMAL BASIN
          </text>
          <text
            x="415"
            y="328"
            fill="rgba(247,247,245,0.5)"
            fontSize="9"
            fontFamily="IBM Plex Mono, monospace"
            textAnchor="middle"
            letterSpacing="0.1em"
          >
            HINOKI DECK
          </text>
        </svg>
        {title && (
          <span className="absolute bottom-5 left-6 font-mono text-[11px] text-[#C8CECB] tabular-nums">
            Plan Plate · Scale 1:100
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#EAEAE5] p-8 text-[#141413]">
      <svg
        viewBox="0 0 640 440"
        className="h-full w-full max-w-[540px]"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="rgba(20,20,19,0.1)" strokeWidth="1">
          <line x1="60" y1="60" x2="580" y2="60" />
          <line x1="60" y1="220" x2="580" y2="220" strokeDasharray="3 5" />
          <line x1="60" y1="380" x2="580" y2="380" />
          <line x1="160" y1="60" x2="160" y2="380" />
          <line x1="480" y1="60" x2="480" y2="380" />
        </g>
        {/* Library elevation bays */}
        <rect x="96" y="108" width="448" height="224" stroke="#141413" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4, 5].map((bay) => (
          <g key={bay}>
            <rect
              x={116 + bay * 68}
              y={132}
              width={56}
              height={176}
              stroke="rgba(20,20,19,0.6)"
              strokeWidth="1"
              fill={bay === 2 || bay === 3 ? 'rgba(27,59,54,0.12)' : 'transparent'}
            />
            <line
              x1={116 + bay * 68}
              y1={178}
              x2={172 + bay * 68}
              y2={178}
              stroke="rgba(20,20,19,0.28)"
              strokeWidth="0.8"
            />
            <line
              x1={116 + bay * 68}
              y1={222}
              x2={172 + bay * 68}
              y2={222}
              stroke="rgba(20,20,19,0.28)"
              strokeWidth="0.8"
            />
            <line
              x1={116 + bay * 68}
              y1={266}
              x2={172 + bay * 68}
              y2={266}
              stroke="rgba(20,20,19,0.28)"
              strokeWidth="0.8"
            />
          </g>
        ))}
        {/* Skylight beam */}
        <polygon points="240,108 400,108 360,332 280,332" fill="rgba(27,59,54,0.06)" />
        <line x1="96" y1="90" x2="544" y2="90" stroke="rgba(20,20,19,0.45)" strokeWidth="0.8" />
        <text
          x="320"
          y="83"
          fill="#5A5A55"
          fontSize="10"
          fontFamily="IBM Plex Mono, monospace"
          textAnchor="middle"
          letterSpacing="0.08em"
        >
          SECTION A–A · 14,200 MM
        </text>
      </svg>
      {title && (
        <span className="absolute bottom-5 left-6 font-mono text-[11px] text-[#5A5A55] tabular-nums">
          Elevation Plate · Scale 1:50
        </span>
      )}
    </div>
  );
}

export function SafeMedia({
  src,
  alt,
  title,
  className = '',
  imgClassName = '',
  blueprintVariant,
  priority = false,
}: SafeMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (!src && blueprintVariant) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <ArchitecturalBlueprintPlate variant={blueprintVariant} title={title} />
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EFEFED] to-[#E2E1DC] p-6 text-center text-[#5A5A55] ${className}`}
      >
        <Compass className="h-6 w-6 opacity-60" aria-hidden="true" />
        <span className="font-serif text-lg text-[#141413]">{title || alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E8E7E3] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
