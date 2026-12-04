import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { BUDGET_OPTIONS, STYLE_OPTIONS } from '../data/siteData';
import {
  ContactFormErrors,
  ContactFormValues,
  hasValidationErrors,
  validateContactForm,
} from '../utils/contactValidation';

interface ContactPageProps {
  initialTopic?: string;
}

const EMPTY_FORM: ContactFormValues = {
  name: '',
  email: '',
  placement: '',
  style: '',
  budget: '',
  message: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ initialTopic }) => {
  const [formData, setFormData] = useState<ContactFormValues>(() => ({
    ...EMPTY_FORM,
    style:
      STYLE_OPTIONS.find(
        (opt) => opt.value && initialTopic && opt.value.toLowerCase() === initialTopic.toLowerCase()
      )?.value ?? '',
    message: initialTopic ? `Project inspired by: ${initialTopic}. ` : '',
  }));
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);

  useEffect(() => {
    if (initialTopic) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Project inspired by: ${initialTopic}. `,
      }));
    }
  }, [initialTopic]);

  const updateField = <K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ContactFormErrors];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedRecord({ ...formData });
    setFormData(EMPTY_FORM);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
  };

  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] transition-colors duration-200">
      <section className="pt-32 pb-16 px-4 md:px-8">
        <div className="container mx-auto">
          <h1 className="font-serif font-extrabold text-[10vw] md:text-[7vw] leading-[0.95] uppercase tracking-[-0.04em] text-[var(--theme-ink)]">
            Book a
            <br />
            <span>Session</span>
          </h1>
          <p className="font-mono text-[var(--theme-ink)]/80 mt-8 max-w-xl text-sm md:text-base leading-relaxed">
            Tell us about your idea, preferred placement, and approximate scale. Our studio concierge replies within 24 hours to schedule your private consultation.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            {submittedRecord ? (
              <div
                role="status"
                aria-live="polite"
                className="border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[var(--theme-on-dark)] p-8 md:p-12 space-y-6"
              >
                <div className="flex items-center gap-3 text-[var(--theme-accent)]">
                  <CheckCircle2 className="w-8 h-8 shrink-0" aria-hidden="true" />
                  <span className="font-mono text-xs uppercase font-bold tracking-wider">
                    Request Received
                  </span>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl uppercase tracking-tight text-[var(--theme-on-dark)]">
                  Request Sent
                </h2>
                <p className="font-mono text-sm text-[var(--theme-on-dark)]/80 leading-relaxed">
                  Thank you, <strong className="text-[var(--theme-on-dark)]">{submittedRecord.name}</strong>. Your inquiry has been sent to our resident artists. We will reply to{' '}
                  <strong className="text-[var(--theme-accent)]">{submittedRecord.email}</strong> within 24 hours.
                </p>
                <div className="border-t border-white/20 pt-5 space-y-2 font-mono text-xs text-[var(--theme-on-dark)]/75">
                  {submittedRecord.style && (
                    <div>
                      <span className="uppercase text-white/50">Style: </span>
                      <span>{submittedRecord.style}</span>
                    </div>
                  )}
                  {submittedRecord.placement && (
                    <div>
                      <span className="uppercase text-white/50">Placement: </span>
                      <span>{submittedRecord.placement}</span>
                    </div>
                  )}
                  {submittedRecord.budget && (
                    <div>
                      <span className="uppercase text-white/50">Budget: </span>
                      <span>
                        {BUDGET_OPTIONS.find((b) => b.value === submittedRecord.budget)?.label ??
                          submittedRecord.budget}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="uppercase text-white/50">Project: </span>
                    <span>{submittedRecord.message}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--theme-accent)] text-[#0A0A0A] font-mono text-sm font-bold uppercase hover:bg-[var(--theme-on-dark)] transition-colors cursor-pointer"
                >
                  <span>New Request</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="font-mono text-xs uppercase font-bold mb-2 block text-[var(--theme-ink)]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Elena Vance"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className="w-full bg-transparent border-b-2 border-[#0A0A0A] py-3 font-mono text-[var(--theme-ink)] placeholder:text-[#0A0A0A]/50 focus:outline-none focus:border-[var(--theme-input-focus)] transition-colors"
                    />
                    {errors.name && (
                      <p id="contact-name-error" role="alert" className="mt-2 font-mono text-xs font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 inline-block">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="font-mono text-xs uppercase font-bold mb-2 block text-[var(--theme-ink)]">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className="w-full bg-transparent border-b-2 border-[#0A0A0A] py-3 font-mono text-[var(--theme-ink)] placeholder:text-[#0A0A0A]/50 focus:outline-none focus:border-[var(--theme-input-focus)] transition-colors"
                    />
                    {errors.email && (
                      <p id="contact-email-error" role="alert" className="mt-2 font-mono text-xs font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 inline-block">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-placement" className="font-mono text-xs uppercase font-bold mb-2 block text-[var(--theme-ink)]">
                      Body Placement
                    </label>
                    <input
                      id="contact-placement"
                      name="placement"
                      type="text"
                      value={formData.placement}
                      onChange={(e) => updateField('placement', e.target.value)}
                      placeholder="Forearm, ribs, upper back..."
                      className="w-full bg-transparent border-b-2 border-[#0A0A0A] py-3 font-mono text-[var(--theme-ink)] placeholder:text-[#0A0A0A]/50 focus:outline-none focus:border-[var(--theme-input-focus)] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-style" className="font-mono text-xs uppercase font-bold mb-2 block text-[var(--theme-ink)]">
                      Preferred Style
                    </label>
                    <select
                      id="contact-style"
                      name="style"
                      value={formData.style}
                      onChange={(e) => updateField('style', e.target.value)}
                      className="w-full bg-[var(--theme-canvas)] border-b-2 border-[#0A0A0A] py-3 font-mono text-[var(--theme-ink)] focus:outline-none focus:border-[var(--theme-input-focus)] transition-colors cursor-pointer"
                    >
                      {STYLE_OPTIONS.map((option) => (
                        <option key={option.value || 'empty'} value={option.value} className="bg-[#0A0A0A] text-white">
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="font-mono text-xs uppercase font-bold mb-2 block text-[var(--theme-ink)]">
                    Estimated Budget
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={(e) => updateField('budget', e.target.value)}
                    className="w-full bg-[var(--theme-canvas)] border-b-2 border-[#0A0A0A] py-3 font-mono text-[var(--theme-ink)] focus:outline-none focus:border-[var(--theme-input-focus)] transition-colors cursor-pointer"
                  >
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option.value || 'empty'} value={option.value} className="bg-[#0A0A0A] text-white">
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="font-mono text-xs uppercase font-bold mb-2 block text-[var(--theme-ink)]">
                    Describe your project (size, ideas, availability) *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Approximate dimensions in inches, visual references, first tattoo or cover-up..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className="w-full bg-transparent border-2 border-[#0A0A0A] p-4 font-mono text-[var(--theme-ink)] placeholder:text-[#0A0A0A]/50 focus:outline-none focus:border-[var(--theme-input-focus)] transition-colors resize-none"
                  />
                  {errors.message && (
                    <p id="contact-message-error" role="alert" className="mt-2 font-mono text-xs font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 inline-block">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="group inline-flex items-center gap-4 bg-[#0A0A0A] text-[var(--theme-on-dark)] px-8 py-4 font-mono font-bold uppercase hover:bg-[var(--theme-accent)] hover:text-[#0A0A0A] transition-colors border-2 border-[#0A0A0A] cursor-pointer"
                >
                  <span>Send Request</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-2xl uppercase font-bold mb-6 text-[var(--theme-ink)]">
                Studio Contact
              </h2>
              <div className="space-y-4">
                <a
                  href="mailto:booking@tattoosbyjenna.com"
                  className="flex items-center gap-4 font-mono text-[var(--theme-ink)] hover:underline decoration-2 underline-offset-4 transition-colors"
                >
                  <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>booking@tattoosbyjenna.com</span>
                </a>
                <a
                  href="tel:+16195550192"
                  className="flex items-center gap-4 font-mono text-[var(--theme-ink)] hover:underline decoration-2 underline-offset-4 transition-colors"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>+1 (619) 555-0192</span>
                </a>
                <div className="flex items-center gap-4 font-mono text-[var(--theme-ink)]">
                  <MapPin className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>Quiet Giant · San Diego, CA</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="font-serif text-2xl uppercase font-bold mb-6 text-[var(--theme-ink)]">
                Private Studio
              </h2>
              <p className="font-mono text-[var(--theme-ink)]/85 leading-relaxed">
                Quiet Giant Tattoo Studio
                <br />
                North Park · San Diego, CA
                <br />
                By Appointment Only
                <br />
                Tuesday — Saturday · 11:00 AM — 7:00 PM
              </p>
            </div>

            <div className="border-2 border-[#0A0A0A] p-8 bg-[#0A0A0A] text-[var(--theme-on-dark)]">
              <h2 className="font-serif text-2xl uppercase font-bold mb-4 text-[var(--theme-accent)]">
                Private Consultation
              </h2>
              <p className="font-mono text-sm text-[var(--theme-on-dark)]/80 leading-relaxed">
                Every new project begins with a reply within 24 hours followed by a preparatory consultation at the studio. A $100 deposit secures your custom artwork and session date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
