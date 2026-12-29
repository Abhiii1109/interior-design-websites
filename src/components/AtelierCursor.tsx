import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function AtelierCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string>('');
  const [pressed, setPressed] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const handleMove = (event: MouseEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const cursorZone = target?.closest('[data-cursor]') as HTMLElement | null;
      setLabel(cursorZone?.dataset.cursor || '');
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const expanded = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: ringX, y: ringY }}
      className="pointer-events-none fixed top-0 left-0 z-[70] -translate-x-1/2 -translate-y-1/2"
      animate={{
        opacity: visible ? 1 : 0,
        scale: pressed ? 0.86 : 1,
      }}
      transition={{ duration: 0.18 }}
    >
      <motion.div
        animate={{
          width: expanded ? 84 : 22,
          height: expanded ? 84 : 22,
          backgroundColor: expanded ? 'rgba(27, 59, 54, 0.86)' : 'rgba(247, 247, 245, 0.08)',
          borderColor: expanded ? 'rgba(159, 194, 186, 0.85)' : 'rgba(247, 247, 245, 0.55)',
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center rounded-full border backdrop-blur-sm mix-blend-normal"
      >
        {expanded ? (
          <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#F7F7F5] uppercase">
            {label}
          </span>
        ) : (
          <span className="h-1 w-1 rounded-full bg-[#F7F7F5]" />
        )}
      </motion.div>
    </motion.div>
  );
}
