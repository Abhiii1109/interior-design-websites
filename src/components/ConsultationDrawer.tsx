import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, X } from 'lucide-react';
import {
  generateInquiryReference,
  sanitizeText,
  validateInquiryForm,
  type InquiryFormInput,
  type InquiryValidationErrors,
  type ProjectCategory,
} from '../utils/studioLogic';
import { ARCHITECTURAL_EASE } from './ArchitecturalMotion';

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

interface ConsultationDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function ConsultationDrawer({ open, onClose }: ConsultationDrawerProps) {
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
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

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
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Private commission inquiry"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/72 backdrop-blur-sm"
          />

          {/* Silky slide-over drawer */}
          <motion.div
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.52, ease: ARCHITECTURAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-[560px] flex-col overflow-y-auto border-l border-white/12 bg-[#0C0E0F] px-7 py-8 text-[#F7F7F5] shadow-[0_0_80px_rgba(0,0,0,0.8)] md:px-12 md:py-10"
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-6">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#9FC2BA] uppercase">
                  Private Commission
                </p>
                <h2 className="mt-1 font-serif text-3xl font-normal">
                  Begin a conversation
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close inquiry drawer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F7F7F5] transition-colors hover:border-[#9FC2BA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 flex-1">
              {submitted ? (
                <div className="py-8">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1B3B36] text-[#F7F7F5]">
                    <Check className="h-5 w-5" />
                  </div>
                  <p className="mt-6 font-mono text-xs text-[#9FC2BA] tabular-nums">
                    Reference · {submitted.reference}
                  </p>
                  <h3 className="mt-3 font-serif text-4xl font-normal">
                    Thank you, {submitted.fullName}.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#C8C9C3]">
                    Our partners in Copenhagen and Kyoto will respond to{' '}
                    <span className="text-[#F7F7F5]">{submitted.email}</span> regarding{' '}
                    {submitted.location} within three business days.
                  </p>

                  <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-white/12 py-5 text-xs">
                    <div>
                      <dt className="text-[#9C9E98]">Scope</dt>
                      <dd className="mt-1 capitalize">{submitted.projectType}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9C9E98]">Investment</dt>
                      <dd className="mt-1 font-mono tabular-nums">{submitted.budgetRange}</dd>
                    </div>
                    <div>
                      <dt className="text-[#9C9E98]">Start</dt>
                      <dd className="mt-1 font-mono tabular-nums">{submitted.timeline}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 text-xs font-medium text-[#9FC2BA] underline underline-offset-4 hover:text-[#F7F7F5] cursor-pointer"
                  >
                    Submit another brief
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-7">
                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="drawer-name" className="block text-xs text-[#C8C9C3]">
                        Full Name *
                      </label>
                      <input
                        id="drawer-name"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Clara Meyer"
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs text-[#F2A799]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="drawer-email" className="block text-xs text-[#C8C9C3]">
                        Email *
                      </label>
                      <input
                        id="drawer-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="clara@example.com"
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs text-[#F2A799]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="drawer-type" className="block text-xs text-[#C8C9C3]">
                        Discipline
                      </label>
                      <select
                        id="drawer-type"
                        value={form.projectType}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            projectType: e.target.value as Exclude<ProjectCategory, 'all'>,
                          }))
                        }
                        className="mt-2 w-full border-b border-white/20 bg-[#0C0E0F] py-2.5 text-sm text-[#F7F7F5] focus:border-[#9FC2BA] focus:outline-none"
                      >
                        <option value="residential">Private Residence</option>
                        <option value="hospitality">Boutique Hospitality</option>
                        <option value="cultural">Cultural Space</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="drawer-location" className="block text-xs text-[#C8C9C3]">
                        City &amp; Country *
                      </label>
                      <input
                        id="drawer-location"
                        type="text"
                        required
                        value={form.location}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, location: e.target.value }));
                          if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                        }}
                        placeholder="Zurich, Switzerland"
                        className="mt-2 w-full border-b border-white/20 bg-transparent py-2.5 text-sm text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none"
                      />
                      {errors.location && (
                        <p role="alert" className="mt-1.5 text-xs text-[#F2A799]">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                    <div>
                      <label htmlFor="drawer-budget" className="block text-xs text-[#C8C9C3]">
                        Investment
                      </label>
                      <select
                        id="drawer-budget"
                        value={form.budgetRange}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, budgetRange: e.target.value }))
                        }
                        className="mt-2 w-full border-b border-white/20 bg-[#0C0E0F] py-2.5 text-sm text-[#F7F7F5] focus:border-[#9FC2BA] focus:outline-none"
                      >
                        <option value="$250k – $500k">$250k – $500k</option>
                        <option value="$500k – $1.2M">$500k – $1.2M</option>
                        <option value="$1.2M – $3M">$1.2M – $3M</option>
                        <option value="$3M+">$3M+</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="drawer-timeline" className="block text-xs text-[#C8C9C3]">
                        Target Start
                      </label>
                      <select
                        id="drawer-timeline"
                        value={form.timeline}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, timeline: e.target.value }))
                        }
                        className="mt-2 w-full border-b border-white/20 bg-[#0C0E0F] py-2.5 text-sm text-[#F7F7F5] focus:border-[#9FC2BA] focus:outline-none"
                      >
                        <option value="Q2 2027">Q2 2027</option>
                        <option value="Q3 2027">Q3 2027</option>
                        <option value="Q4 2027">Q4 2027</option>
                        <option value="2028+">2028+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="drawer-brief" className="block text-xs text-[#C8C9C3]">
                      Project Brief *
                    </label>
                    <textarea
                      id="drawer-brief"
                      rows={4}
                      required
                      value={form.brief}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, brief: e.target.value }));
                        if (errors.brief) setErrors((prev) => ({ ...prev, brief: undefined }));
                      }}
                      placeholder="Describe the space, atmosphere, and ambitions for your commission..."
                      className="mt-2 w-full resize-none border-b border-white/20 bg-transparent py-2.5 text-sm leading-relaxed text-[#F7F7F5] placeholder:text-[#6E706B] focus:border-[#9FC2BA] focus:outline-none"
                    />
                    {errors.brief && (
                      <p role="alert" className="mt-1.5 text-xs text-[#F2A799]">{errors.brief}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-sm bg-[#1B3B36] px-6 py-4 text-xs font-semibold tracking-[0.14em] text-[#F7F7F5] uppercase transition-colors hover:bg-[#245049] cursor-pointer"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
