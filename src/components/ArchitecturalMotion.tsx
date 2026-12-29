import { useRef, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#9FC2BA] pointer-events-none"
    />
  );
}

interface CurtainRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function CurtainReveal({
  children,
  className = '',
  delay = 0,
  immediate = false,
}: CurtainRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  if (immediate) {
    return (
      <motion.div
        initial={{ opacity: 0.01, clipPath: 'inset(10% 0% 0% 0%)' }}
        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 0.85, delay, ease: ARCHITECTURAL_EASE }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
        animate={
          inView
            ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }
            : { opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }
        }
        transition={{ duration: 0.85, delay, ease: ARCHITECTURAL_EASE }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

interface TextMaskRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
}

export function TextMaskReveal({
  children,
  delay = 0,
  className = '',
  immediate = false,
}: TextMaskRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  if (immediate) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <motion.div
          initial={{ y: '85%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          transition={{ duration: 0.78, delay, ease: ARCHITECTURAL_EASE }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '75%', opacity: 0 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: '75%', opacity: 0 }}
        transition={{ duration: 0.72, delay, ease: ARCHITECTURAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  offset?: number;
  scaleRange?: [number, number];
}

export function ParallaxFrame({
  children,
  className = '',
  offset = 42,
  scaleRange = [1.08, 1.0],
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [scaleRange[0], 1.03, scaleRange[1]]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y, scale }} className="h-full w-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (event: React.MouseEvent<HTMLButtonElement>) => {
    const el = buttonRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.14);
    y.set(offsetY * 0.18);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={buttonRef}
      type={type}
      aria-label={ariaLabel}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={className}
    >
      {children}
    </motion.button>
  );
}
