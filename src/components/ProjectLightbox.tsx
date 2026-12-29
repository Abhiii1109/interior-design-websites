import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { formatArea, type ProjectItem } from '../utils/studioLogic';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';
import { SafeMedia } from './SafeMedia';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onInquire: () => void;
}

export function ProjectLightbox({
  project,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onInquire,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNext();
      if (event.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          data-lenis-prevent="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0D0E]/92 p-4 backdrop-blur-md md:p-8"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.42, ease: ARCHITECTURAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[1220px] flex-col overflow-hidden rounded-sm bg-[#F7F7F5] text-[#141413] lg:flex-row"
          >
            {/* Visual side */}
            <div className="relative h-[260px] w-full shrink-0 bg-[#141717] sm:h-[360px] lg:h-auto lg:w-[60%]">
              <SafeMedia
                src={project.image}
                alt={project.alt}
                title={project.title}
                blueprintVariant={project.blueprintVariant}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>

            {/* Narrative monograph side */}
            <div className="flex flex-1 flex-col justify-between overflow-y-auto p-6 md:p-10">
              <div>
                <div className="flex items-center justify-between border-b border-[#DEDED9] pb-4">
                  <span className="font-mono text-xs text-[#5A5A55] tabular-nums">
                    Plate {String(currentIndex + 1).padStart(2, '0')} /{' '}
                    {String(totalCount).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project monograph"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DEDED9] text-[#141413] transition-colors hover:border-[#1B3B36] hover:bg-[#1B3B36] hover:text-[#F7F7F5] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-6 flex flex-wrap items-center gap-2 text-xs text-[#5A5A55]">
                  <span>{project.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{project.year}</span>
                </p>

                <h3 className="mt-2 font-serif text-3xl font-normal leading-tight text-[#141413] md:text-4xl">
                  {project.title}
                </h3>

                <p className="mt-5 text-[15px] leading-[1.72] text-[#3F3F3B]">
                  {project.narrative}
                </p>

                {/* Architectural specs */}
                <dl className="mt-7 grid grid-cols-3 gap-4 border-y border-[#DEDED9] py-5 text-xs">
                  <div>
                    <dt className="text-[#5A5A55]">Floor Area</dt>
                    <dd className="mt-1 font-mono font-medium text-[#141413] tabular-nums">
                      {formatArea(project.areaSqm, 'sqm')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5A5A55]">Timeline</dt>
                    <dd className="mt-1 font-mono font-medium text-[#141413] tabular-nums">
                      {project.durationMonths} months
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#5A5A55]">Lead</dt>
                    <dd className="mt-1 font-medium text-[#141413]">
                      {project.leadArchitect}
                    </dd>
                  </div>
                </dl>

                {/* Material palette */}
                {project.materials.length > 0 && (
                  <div className="mt-6">
                    <p className="text-xs font-medium text-[#5A5A55]">
                      Primary Material Palette
                    </p>
                    <div className="mt-3 space-y-2.5">
                      {project.materials.map((material) => (
                        <div
                          key={material.name}
                          className="flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              style={{ backgroundColor: material.hex }}
                              className="h-4 w-4 shrink-0 rounded-xs border border-black/15"
                            />
                            <span className="font-medium text-[#141413]">
                              {material.name}
                            </span>
                          </div>
                          <span className="text-[#5A5A55]">{material.origin}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#DEDED9] pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DEDED9] text-[#141413] transition-colors hover:border-[#1B3B36] hover:text-[#1B3B36] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DEDED9] text-[#141413] transition-colors hover:border-[#1B3B36] hover:text-[#1B3B36] cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onInquire();
                  }}
                  className="rounded-sm bg-[#1B3B36] px-5 py-2.5 text-xs font-semibold text-[#F7F7F5] transition-colors hover:bg-[#142C28] whitespace-nowrap cursor-pointer"
                >
                  Commission Similar Space
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
