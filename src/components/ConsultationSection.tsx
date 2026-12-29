import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { HERO_IMAGE } from '../data/studioData';
import {
  generateInquiryReference,
  sanitizeText,
  validateInquiryForm,
  type InquiryFormInput,
  type InquiryValidationErrors,
  type ProjectCategory,
} from '../utils/studioLogic';
import { ARCHITECTURAL_EASE, MagneticButton } from './ArchitecturalMotion';

const STORAGE_KEY = 'solvang_atelier_last_inquiry_v1';

interface SubmittedRecord {
  reference: string;
  fullName: string;
  email: string;
  projectType: Exclude<ProjectCategory, 'all'>;
  location: string;
  budgetRange: string;
  timeline: string;
  submittedAt: string;
}

const INITIAL_FORM: InquiryFormInput = {
  fullName: '',
  email: '',
  projectType: 'residential',
  location: '',
  budgetRange: '$500k – $1.2M',
  timeline: 'Q2 2027',
  brief: '',
};

export function ConsultationSection() {
  const [form, setForm] = useState<InquiryFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState<SubmittedRecord | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as SubmittedRecord;
        if (parsed?.reference && parsed?.fullName) {
          setSubmitted(parsed);
        }
      }
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const record: SubmittedRecord = {
      reference: generateInquiryReference(Date.now()),
      fullName: sanitizeText(form.fullName),
      email: sanitizeText(form.email),
      projectType: form.projectType,
      location: sanitizeText(form.location),
      budgetRange: form.budgetRange,
      timeline: form.timeline,
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setSubmitted(record);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage errors
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setForm(INITIAL_FORM);
    setErrors({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="consultation"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#090A0B] py-24 text-[#F7F7F5] md:py-32"
    >
      {/* Atmospheric dimmed full-bleed architectural room backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <img
          src={HERO_IMAGE.src}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-[0.18] grayscale contrast-115"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0B] via-[#090A0B]/78 to-[#090A0B]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
              06 · Private Inquiries
            </p>
            <h2 className="mt-3 font-serif text-[clamp(2.5rem,4.6vw,4.2rem)] font-normal leading-[1.02] tracking-[-0.025em]">
              Begin a quiet{' '}
              <span className="italic text-[#E4DFD3]">conversation</span>
            </h2>
            <p className="mt-6 max-w-[42ch] text-[15px] leading-[1.75] text-[#C8C9C3]">
              Tell us about your residence, hotel, or cultural space. Our partners respond
              personally to every commission inquiry within three business days.
            </p>

            <div className="mt-12 space-y-6 border-t border-white/12 pt-8 text-sm">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#9FC2BA] uppercase">
                  Copenhagen Studio
                </p>
                <p className="mt-1 text-[#F7F7F5]">Bredgade 45, 1260 København K</p>
                <p className="mt-0.5 font-mono text-xs text-[#9C9E98]">
                  cph@solvangatelier.com
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#9FC2BA] uppercase">
                  Kyoto Studio
                </p>
                <p className="mt-1 text-[#F7F7F5]">Higashiyama-ku, Kyoto 605-0062</p>
                <p className="mt-0.5 font-mono text-xs text-[#9C9E98]">
                  kyo@solvangatelier.com
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#9FC2BA] uppercase">
                  Commission Availability
                </p>
                <p className="mt-1 text-[#F7F7F5]">Now scheduling Q2 &amp; Q3 2027 intake</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="confirmation"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  className="rounded-sm border border-white/15 bg-[#0F1213]/85 p-8 backdrop-blur-md md:p-12"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B3B36] text-[#F7F7F5]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-6 font-mono text-xs text-[#9FC2BA] tabular-nums">
                    Inquiry Reference · {submitted.reference}
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-normal text-[#F7F7F5]">
                    Thank you, {submitted.fullName}.
                  </h3>
                  <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.7] text-[#C8C9C3]">
                    Your project brief for {submitted.location} has been logged with our
                    partners. A confirmation email summary will be sent to{' '}
                    <span className="text-[#F7F7F5]">{submitted.email}</span>.
                  </p>

                  <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-white/12 py-6 text-xs sm:grid-cols-3">
                    <div>
                      <dt className="text-[#9C9E98]">Discipline</dt>
                      <dd className="mt-1 capitalize text-[#F7F7F5]">
                        {submitted.projectType}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9C9E98]">Investment</dt>
                      <dd className="mt-1 font-mono text-[#F7F7F5] tabular-nums">
                        {submitted.budgetRange}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#9C9E98]">Target Start</dt>
                      <dd className="mt-1 font-mono text-[#F7F7F5] tabular-nums">
                        {submitted.timeline}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 text-xs font-medium text-[#9FC2BA] underline underline-offset-4 transition-colors hover:text-[#F7F7F5] cursor-pointer"
                  >
                    Submit another project brief
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="inquiry-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-8 rounded-sm border border-white/12 bg-[#0E1011]/78 p-7 backdrop-blur-md md:p-10"
                >
                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#C8C9C3]">
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Clara Meyer"
                        className="mt-2.5 w-full border-b border-white/20 bg-transparent py-3 text-[15px] text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-2 text-xs text-[#F2A799]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiry-email" className="block text-xs font-medium text-[#C8C9C3]">
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="clara@example.com"
                        className="mt-2.5 w-full border-b border-white/20 bg-transparent py-3 text-[15px] text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-2 text-xs text-[#F2A799]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-type" className="block text-xs font-medium text-[#C8C9C3]">
                        Project Discipline
                      </label>
                      <select
                        id="inquiry-type"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectType: e.target.value as Exclude<ProjectCategory, 'all'>,
                          }))
                        }
                        className="mt-2.5 w-full border-b border-white/20 bg-[#0E1011] py-3 text-[15px] text-[#F7F7F5] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                      >
                        <option value="residential">Private Residence</option>
                        <option value="hospitality">Boutique Hospitality</option>
                        <option value="cultural">Cultural / Gallery Space</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="inquiry-location" className="block text-xs font-medium text-[#C8C9C3]">
                        Project City &amp; Country *
                      </label>
                      <input
                        id="inquiry-location"
                        type="text"
                        required
                        value={form.location}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, location: e.target.value }));
                          if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                        }}
                        placeholder="Zurich, Switzerland"
                        className="mt-2.5 w-full border-b border-white/20 bg-transparent py-3 text-[15px] text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                      />
                      {errors.location && (
                        <p role="alert" className="mt-2 text-xs text-[#F2A799]">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-budget" className="block text-xs font-medium text-[#C8C9C3]">
                        Estimated Investment
                      </label>
                      <select
                        id="inquiry-budget"
                        value={form.budgetRange}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, budgetRange: e.target.value }))
                        }
                        className="mt-2.5 w-full border-b border-white/20 bg-[#0E1011] py-3 text-[15px] text-[#F7F7F5] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                      >
                        <option value="$250k – $500k">$250k – $500k</option>
                        <option value="$500k – $1.2M">$500k – $1.2M</option>
                        <option value="$1.2M – $3M">$1.2M – $3M</option>
                        <option value="$3M+">$3M+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="inquiry-timeline" className="block text-xs font-medium text-[#C8C9C3]">
                        Target Start
                      </label>
                      <select
                        id="inquiry-timeline"
                        value={form.timeline}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="mt-2.5 w-full border-b border-white/20 bg-[#0E1011] py-3 text-[15px] text-[#F7F7F5] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                      >
                        <option value="Q2 2027">Q2 2027</option>
                        <option value="Q3 2027">Q3 2027</option>
                        <option value="Q4 2027">Q4 2027</option>
                        <option value="2028+">2028+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-brief" className="block text-xs font-medium text-[#C8C9C3]">
                      Project Brief *
                    </label>
                    <textarea
                      id="inquiry-brief"
                      rows={3}
                      required
                      value={form.brief}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, brief: e.target.value }));
                        if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                      }}
                      placeholder="Share approximate floor area, architectural character, and what atmosphere you hope to achieve..."
                      className="mt-2.5 w-full resize-none border-b border-white/20 bg-transparent py-3 text-[15px] leading-relaxed text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none transition-colors"
                    />
                    {errors.brief && (
                      <p role="alert" className="mt-2 text-xs text-[#F2A799]">{errors.brief}</p>
                    )}
                  </div>

                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      className="group inline-flex items-center gap-3 rounded-sm border border-[#9FC2BA]/40 bg-[#1B3B36] px-7 py-4 text-sm font-semibold text-[#F7F7F5] transition-colors duration-200 hover:bg-[#245049] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9FC2BA]"
                    >
                      <span>Request Consultation</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </MagneticButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
