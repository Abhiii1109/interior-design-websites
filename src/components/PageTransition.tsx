import { AnimatePresence, motion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

interface PageTransitionProps {
  visible: boolean;
  label: string;
}

export function PageTransition({ visible, label }: PageTransitionProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.44, ease: ARCHITECTURAL_EASE }}
          className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-[#090A0B]"
        >
          {/* Subtle mineral-green vertical shutter seam lines */}
          <div className="absolute inset-x-0 top-0 h-px bg-[#9FC2BA]/40" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#9FC2BA]/40" />
          <motion.span
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
            className="font-serif text-[clamp(3rem,8vw,6.8rem)] font-normal italic tracking-[-0.03em] text-[#F7F7F5]"
          >
            {label}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
