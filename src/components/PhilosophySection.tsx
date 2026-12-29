import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MATERIAL_FLATLAY_IMAGE, MATERIAL_SAMPLES } from '../data/studioData';
import { ARCHITECTURAL_EASE, ParallaxFrame, TextMaskReveal } from './ArchitecturalMotion';
import { SafeMedia } from './SafeMedia';

export function PhilosophySection() {
  const [activeId, setActiveId] = useState(MATERIAL_SAMPLES[1].id);
  const activeMaterial =
    MATERIAL_SAMPLES.find((sample) => sample.id === activeId) ?? MATERIAL_SAMPLES[0];

  return (
    <section
      id="philosophy"
      className="relative bg-[#101112] py-24 text-[#F7F7F5] md:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Philosophy header split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="mb-5 text-xs font-medium text-[#9FC2BA]">
              01 · Material Philosophy
            </p>
            <h2 className="font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-normal leading-[1.08] tracking-[-0.02em]">
              <TextMaskReveal>
                <span>Honest materials that</span>
              </TextMaskReveal>
              <TextMaskReveal delay={0.1}>
                <span className="italic text-[#D7D4CC]">age with quiet dignity</span>
              </TextMaskReveal>
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
            className="max-w-[52ch] text-[15px] leading-[1.75] text-[#C8C9C3] lg:col-span-5 lg:justify-self-end"
          >
            We reject short-lived surface ornament. Every interior begins with a restrained
            palette of unsealed limestone, fumed timber, raw plaster, and living brass chosen
            to soften in patina as light and daily rituals settle in.
          </motion.p>
        </div>

        {/* Parallax material flatlay + interactive swatch library */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <ParallaxFrame
              offset={30}
              scaleRange={[1.09, 1.01]}
              className="aspect-[16/10] w-full rounded-sm bg-[#181A1C] lg:aspect-auto lg:h-full lg:min-h-[460px]"
            >
              <SafeMedia
                src={MATERIAL_FLATLAY_IMAGE.src}
                alt={MATERIAL_FLATLAY_IMAGE.alt}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </ParallaxFrame>
          </div>

          <div className="flex flex-col justify-between border-t border-[#282B2E] pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
            <div>
              <p className="text-xs font-medium text-[#9C9E98]">
                Studio Archive Library — Select a material
              </p>

              <div
                role="tablist"
                aria-label="Material archive samples"
                className="mt-6 flex flex-col divide-y divide-[#282B2E] border-y border-[#282B2E]"
              >
                {MATERIAL_SAMPLES.map((sample) => {
                  const isActive = sample.id === activeMaterial.id;
                  return (
                    <button
                      key={sample.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(sample.id)}
                      className={`group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FC2BA] ${
                        isActive ? 'text-[#F7F7F5]' : 'text-[#9C9E98] hover:text-[#E5E5DF]'
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: sample.swatchHex }}
                          className={`h-6 w-6 shrink-0 rounded-xs border transition-transform duration-300 ${
                            isActive
                              ? 'scale-110 border-[#F7F7F5]'
                              : 'border-white/20 group-hover:scale-105'
                          }`}
                        />
                        <span className="truncate text-[15px] font-medium">
                          {sample.name}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[11px] text-[#9C9E98]">
                        {sample.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 min-h-[156px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMaterial.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#9FC2BA]">
                    <span>{activeMaterial.origin}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeMaterial.finish}</span>
                  </div>
                  <p className="mt-3 text-[15px] leading-[1.7] text-[#E4E4DF]">
                    {activeMaterial.note}
                  </p>
                  <p className="mt-4 text-xs text-[#9C9E98]">
                    Paired with: <span className="text-[#D7D4CC]">{activeMaterial.pairing}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
