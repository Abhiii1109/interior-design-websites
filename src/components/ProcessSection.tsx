import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { PROCESS_STAGES } from '../data/studioData';
import { ARCHITECTURAL_EASE, TextMaskReveal } from './ArchitecturalMotion';

export function ProcessSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="process" className="border-t border-[#DEDED9] bg-[#EFEFED] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mb-4 text-xs font-medium text-[#5A5A55]">
              03 · Method &amp; Discipline
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#141413]">
              <TextMaskReveal>
                <span>From daylight study</span>
              </TextMaskReveal>
              <TextMaskReveal delay={0.1}>
                <span className="italic text-[#1B3B36]">to final vessel</span>
              </TextMaskReveal>
            </h2>
            <p className="mt-6 max-w-[38ch] text-[15px] leading-[1.7] text-[#5A5A55]">
              We accept only eight full-scope commissions each year so a founding partner stays
              hands-on through quarry selection, millwork detailing, and final installation.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#D3D3CC] border-y border-[#D3D3CC]">
              {PROCESS_STAGES.map((stage, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={stage.number} className="py-2">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B36]"
                    >
                      <div className="flex items-baseline gap-5 md:gap-8">
                        <span className="font-mono text-xs text-[#5A5A55] tabular-nums">
                          {stage.number}.
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl font-normal tracking-tight text-[#141413] md:text-[28px]">
                            {stage.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs text-[#5A5A55] tabular-nums">
                            {stage.duration}
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C8C8C0] text-[#141413] transition-colors hover:border-[#1B3B36] hover:text-[#1B3B36]">
                        {isOpen ? (
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 gap-8 pb-7 pl-9 md:grid-cols-12 md:pl-14">
                            <div className="md:col-span-6">
                              <p className="text-[15px] leading-[1.7] text-[#3F3F3B]">
                                {stage.summary}
                              </p>
                              <p className="mt-4 text-xs text-[#5A5A55]">
                                Key outcome:{' '}
                                <span className="font-medium text-[#141413]">
                                  {stage.outcome}
                                </span>
                              </p>
                            </div>
                            <div className="md:col-span-6">
                              <p className="text-xs font-medium text-[#5A5A55]">
                                Phase Deliverables
                              </p>
                              <ul className="mt-3 space-y-2.5">
                                {stage.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-baseline gap-3 text-sm text-[#141413]"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="h-px w-3 shrink-0 translate-y-[-3px] bg-[#1B3B36]"
                                    />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
