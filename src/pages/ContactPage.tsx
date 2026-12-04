import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { STYLE_OPTIONS } from '../data/siteData';
import {
  CheckoutPaymentErrors,
  CheckoutPaymentValues,
  ContactFormErrors,
  ContactFormValues,
  formatCardNumber,
  formatExpiry,
  hasValidationErrors,
  PaymentMethod,
  validateCheckoutPayment,
  validateContactForm,
} from '../utils/contactValidation';
import { getThemeLogoSrc, SiteTheme } from '../utils/theme';

interface ContactPageProps {
  theme: SiteTheme;
  initialTopic?: string;
  onNavigate?: (path: string) => void;
}

interface SessionTier {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  estimate: string;
  deposit: number;
}

const SESSION_TIERS: SessionTier[] = [
  {
    id: 'mini',
    title: 'Flash & Mini Piece',
    subtitle: 'Fine-line florals, script & delicate accents',
    duration: '1.5 – 2.5 hrs',
    estimate: '$250 – $450 total',
    deposit: 100,
  },
  {
    id: 'half-day',
    title: 'Half-Day Custom',
    subtitle: 'Bespoke medium piece tailored to your placement',
    duration: '3 – 4.5 hrs',
    estimate: '$550 – $850 total',
    deposit: 150,
  },
  {
    id: 'full-day',
    title: 'Full-Day Statement',
    subtitle: 'Micro-realism, sleeves & large ornamental flow',
    duration: '6 – 7 hrs',
    estimate: '$950 – $1,400 total',
    deposit: 200,
  },
];

const AVAILABLE_DATES = [
  { id: 'thu-may-14', day: 'Thu', label: 'May 14' },
  { id: 'fri-may-15', day: 'Fri', label: 'May 15' },
  { id: 'sat-may-16', day: 'Sat', label: 'May 16' },
  { id: 'tue-may-19', day: 'Tue', label: 'May 19' },
  { id: 'thu-may-21', day: 'Thu', label: 'May 21' },
] as const;

const AVAILABLE_TIMES = ['11:00 AM', '1:30 PM', '4:00 PM'] as const;

const EMPTY_FORM: ContactFormValues = {
  name: '',
  email: '',
  placement: '',
  style: '',
  budget: '',
  message: '',
};

const EMPTY_PAYMENT: CheckoutPaymentValues = {
  method: 'card',
  cardholder: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
  zip: '',
};

interface ConfirmedBooking {
  code: string;
  client: ContactFormValues;
  tier: SessionTier;
  dateLabel: string;
  timeSlot: string;
  paymentMethod: PaymentMethod;
  cardLast4?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ theme, initialTopic }) => {
  const [selectedTierId, setSelectedTierId] = useState<string>('half-day');
  const [selectedDateId, setSelectedDateId] = useState<string>(AVAILABLE_DATES[0].id);
  const [selectedTime, setSelectedTime] = useState<string>(AVAILABLE_TIMES[0]);

  const [formData, setFormData] = useState<ContactFormValues>(() => ({
    ...EMPTY_FORM,
    style:
      STYLE_OPTIONS.find(
        (opt) => opt.value && initialTopic && opt.value.toLowerCase() === initialTopic.toLowerCase()
      )?.value ?? 'Fine Line',
    message: initialTopic ? `Piece inspired by: ${initialTopic}. ` : '',
  }));

  const [paymentData, setPaymentData] = useState<CheckoutPaymentValues>(EMPTY_PAYMENT);
  const [formErrors, setFormErrors] = useState<ContactFormErrors>({});
  const [paymentErrors, setPaymentErrors] = useState<CheckoutPaymentErrors>({});
  const [confirmedBooking, setConfirmedBooking] = useState<ConfirmedBooking | null>(null);

  const selectedTier = SESSION_TIERS.find((t) => t.id === selectedTierId) ?? SESSION_TIERS[1];
  const selectedDate = AVAILABLE_DATES.find((d) => d.id === selectedDateId) ?? AVAILABLE_DATES[0];

  useEffect(() => {
    if (initialTopic) {
      setFormData((prev) => ({
        ...prev,
        message: prev.message || `Piece inspired by: ${initialTopic}. `,
      }));
    }
  }, [initialTopic]);

  const updateField = <K extends keyof ContactFormValues>(key: K, value: ContactFormValues[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (key in formErrors) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof ContactFormErrors];
        return next;
      });
    }
  };

  const updatePaymentField = <K extends keyof CheckoutPaymentValues>(
    key: K,
    value: CheckoutPaymentValues[K]
  ) => {
    setPaymentData((prev) => ({ ...prev, [key]: value }));
    if (key in paymentErrors) {
      setPaymentErrors((prev) => {
        const next = { ...prev };
        delete next[key as keyof CheckoutPaymentErrors];
        return next;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextFormErrors = validateContactForm(formData);
    const nextPaymentErrors = validateCheckoutPayment(paymentData);

    if (hasValidationErrors(nextFormErrors) || hasValidationErrors(nextPaymentErrors)) {
      setFormErrors(nextFormErrors);
      setPaymentErrors(nextPaymentErrors);
      return;
    }

    const digits = paymentData.cardNumber.replace(/\D/g, '');
    const bookingCode = `QG-${Math.floor(100000 + Math.random() * 900000)}`;

    setFormErrors({});
    setPaymentErrors({});
    setConfirmedBooking({
      code: bookingCode,
      client: { ...formData },
      tier: selectedTier,
      dateLabel: `${selectedDate.day}, ${selectedDate.label}`,
      timeSlot: selectedTime,
      paymentMethod: paymentData.method,
      cardLast4: paymentData.method === 'card' && digits.length >= 4 ? digits.slice(-4) : undefined,
    });
    setFormData(EMPTY_FORM);
    setPaymentData(EMPTY_PAYMENT);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setFormErrors({});
    setPaymentErrors({});
  };

  return (
    <main className="min-h-screen bg-[var(--theme-canvas)] text-[var(--theme-ink)] transition-colors duration-200">
      <section className="pt-28 md:pt-32 pb-10 px-4 md:px-8">
        <div className="container mx-auto">
          <h1 className="font-serif font-extrabold text-[10vw] md:text-[6.2vw] leading-[0.92] uppercase tracking-[-0.04em] text-[var(--theme-ink)]">
            Lock In
            <br />
            <span>Your Slot</span>
          </h1>
          <p className="font-mono text-[var(--theme-ink)]/85 mt-6 max-w-xl text-sm md:text-base leading-relaxed">
            Pick your session, choose a date, and reserve your spot with a deposit applied 100% toward your finished tattoo.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-8 pb-24">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Modern Interactive Booking & Checkout Form */}
          <div className="lg:col-span-7">
            {confirmedBooking ? (
              <div
                role="status"
                aria-live="polite"
                data-testid="booking-confirmation"
                className="rounded-[28px] border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[var(--theme-on-dark)] p-8 md:p-12 space-y-7 shadow-2xl"
              >
                <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-6">
                  <div className="flex items-center gap-3 text-[var(--theme-accent)]">
                    <CheckCircle2 className="w-8 h-8 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] font-bold">
                        Deposit Confirmed
                      </p>
                      <p className="font-mono text-xs text-white/70 tabular-nums mt-0.5">
                        Pass #{confirmedBooking.code}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-serif text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
                      ${confirmedBooking.tier.deposit}.00
                    </div>
                    <div className="font-mono text-[11px] uppercase text-[var(--theme-accent)] font-bold">
                      Paid Today
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl uppercase font-extrabold tracking-tight text-white">
                    You&apos;re Booked
                  </h2>
                  <p className="font-mono text-sm text-white/80 leading-relaxed mt-3">
                    See you soon, <strong className="text-white">{confirmedBooking.client.name}</strong>. Your booking pass and studio prep guide have been sent to{' '}
                    <strong className="text-[var(--theme-accent)]">{confirmedBooking.client.email}</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5 font-mono text-xs">
                  <div>
                    <span className="uppercase text-white/50 block">Session</span>
                    <span className="text-white font-bold mt-1 block">{confirmedBooking.tier.title}</span>
                  </div>
                  <div>
                    <span className="uppercase text-white/50 block">Date &amp; Time</span>
                    <span className="text-white font-bold mt-1 block">
                      {confirmedBooking.dateLabel} · {confirmedBooking.timeSlot}
                    </span>
                  </div>
                  {confirmedBooking.client.style && (
                    <div>
                      <span className="uppercase text-white/50 block">Style</span>
                      <span className="text-white font-bold mt-1 block">{confirmedBooking.client.style}</span>
                    </div>
                  )}
                  <div>
                    <span className="uppercase text-white/50 block">Payment</span>
                    <span className="text-white font-bold mt-1 block">
                      {confirmedBooking.paymentMethod === 'card'
                        ? `Card ending in ${confirmedBooking.cardLast4 ?? '4242'}`
                        : confirmedBooking.paymentMethod === 'apple-pay'
                          ? 'Apple Pay Express'
                          : 'Express Link'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[var(--theme-accent)] text-[#0A0A0A] font-mono text-xs sm:text-sm font-bold uppercase hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Book Another Session</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-10">
                {/* Step 01: Session Tier */}
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[var(--theme-ink)]">
                      01. Pick Your Session
                    </h2>
                    <span className="font-mono text-xs uppercase font-bold text-[var(--theme-ink)]/70">
                      Applied to Final Piece
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5" role="radiogroup" aria-label="Session tier">
                    {SESSION_TIERS.map((tier) => {
                      const active = tier.id === selectedTierId;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setSelectedTierId(tier.id)}
                          className={`text-left rounded-2xl p-4 sm:p-5 border-2 border-[#0A0A0A] transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
                            active
                              ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)] shadow-[0_14px_30px_rgba(10,10,10,0.2)]'
                              : 'bg-[var(--theme-canvas)] text-[var(--theme-ink)] hover:bg-[#0A0A0A]/5'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`font-serif text-xl font-extrabold tabular-nums ${
                                  active ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-ink)]'
                                }`}
                              >
                                ${tier.deposit}
                              </span>
                              <span
                                className={`font-mono text-[10px] uppercase font-bold ${
                                  active ? 'text-white/70' : 'text-[var(--theme-ink)]/65'
                                }`}
                              >
                                {tier.duration}
                              </span>
                            </div>
                            <h3 className="font-serif text-base font-extrabold uppercase tracking-tight mt-2.5">
                              {tier.title}
                            </h3>
                            <p
                              className={`font-mono text-[11px] leading-relaxed mt-1.5 ${
                                active ? 'text-white/75' : 'text-[var(--theme-ink)]/75'
                              }`}
                            >
                              {tier.subtitle}
                            </p>
                          </div>
                          <div
                            className={`font-mono text-[11px] uppercase font-bold pt-2 border-t ${
                              active ? 'border-white/15 text-white/80' : 'border-[#0A0A0A]/15 text-[var(--theme-ink)]/70'
                            }`}
                          >
                            {tier.estimate}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 02: Date, Time & Tattoo Concept */}
                <div className="space-y-6 pt-2 border-t border-[#0A0A0A]/20">
                  <h2 className="font-serif text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[var(--theme-ink)]">
                    02. Date &amp; Piece Details
                  </h2>

                  {/* Date & Time Row */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-7">
                      <span className="font-mono text-[11px] uppercase font-bold text-[var(--theme-ink)]/75 flex items-center gap-2 mb-2.5">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Preferred Date</span>
                      </span>
                      <div className="grid grid-cols-5 gap-2">
                        {AVAILABLE_DATES.map((d) => {
                          const active = d.id === selectedDateId;
                          return (
                            <button
                              key={d.id}
                              type="button"
                              onClick={() => setSelectedDateId(d.id)}
                              aria-pressed={active}
                              className={`rounded-xl py-2.5 px-1.5 border-2 border-[#0A0A0A] text-center transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)]'
                                  : 'bg-transparent text-[var(--theme-ink)] hover:bg-[#0A0A0A]/10'
                              }`}
                            >
                              <span
                                className={`block font-mono text-[10px] uppercase font-bold ${
                                  active ? 'text-[var(--theme-accent)]' : 'text-[var(--theme-ink)]/65'
                                }`}
                              >
                                {d.day}
                              </span>
                              <span className="block font-mono text-xs font-bold mt-0.5 tabular-nums whitespace-nowrap">
                                {d.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <span className="font-mono text-[11px] uppercase font-bold text-[var(--theme-ink)]/75 flex items-center gap-2 mb-2.5">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Start Time</span>
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {AVAILABLE_TIMES.map((time) => {
                          const active = time === selectedTime;
                          return (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              aria-pressed={active}
                              className={`rounded-xl py-3 px-2 border-2 border-[#0A0A0A] font-mono text-[11px] font-bold uppercase transition-colors cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)]'
                                  : 'bg-transparent text-[var(--theme-ink)] hover:bg-[#0A0A0A]/10'
                              }`}
                            >
                              {time}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Modern Rounded Inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[var(--theme-ink)]">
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
                        aria-invalid={Boolean(formErrors.name)}
                        aria-describedby={formErrors.name ? 'contact-name-error' : undefined}
                        className="w-full rounded-xl bg-white/75 border-2 border-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none focus:bg-white transition-colors"
                      />
                      {formErrors.name && (
                        <p id="contact-name-error" role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 rounded-md inline-block">
                          {formErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[var(--theme-ink)]">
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
                        aria-invalid={Boolean(formErrors.email)}
                        aria-describedby={formErrors.email ? 'contact-email-error' : undefined}
                        className="w-full rounded-xl bg-white/75 border-2 border-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none focus:bg-white transition-colors"
                      />
                      {formErrors.email && (
                        <p id="contact-email-error" role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 rounded-md inline-block">
                          {formErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-placement" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[var(--theme-ink)]">
                        Placement
                      </label>
                      <input
                        id="contact-placement"
                        name="placement"
                        type="text"
                        value={formData.placement}
                        onChange={(e) => updateField('placement', e.target.value)}
                        placeholder="Forearm, ribs, shoulder..."
                        className="w-full rounded-xl bg-white/75 border-2 border-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none focus:bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-style" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[var(--theme-ink)]">
                        Style
                      </label>
                      <select
                        id="contact-style"
                        name="style"
                        value={formData.style}
                        onChange={(e) => updateField('style', e.target.value)}
                        className="w-full rounded-xl bg-white/75 border-2 border-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#0A0A0A] focus:outline-none focus:bg-white transition-colors cursor-pointer"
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
                    <label htmlFor="contact-message" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[var(--theme-ink)]">
                      Your Tattoo Idea &amp; Size *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={3}
                      value={formData.message}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder="Size in inches, concept, references, or vibe you want..."
                      aria-invalid={Boolean(formErrors.message)}
                      aria-describedby={formErrors.message ? 'contact-message-error' : undefined}
                      className="w-full rounded-xl bg-white/75 border-2 border-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#0A0A0A] placeholder:text-[#0A0A0A]/45 focus:outline-none focus:bg-white transition-colors resize-none"
                    />
                    {formErrors.message && (
                      <p id="contact-message-error" role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 rounded-md inline-block">
                        {formErrors.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Step 03: Modern Deposit Checkout */}
                <div className="space-y-5 pt-2 border-t border-[#0A0A0A]/20">
                  <div className="flex items-center justify-between gap-4">
                    <h2 className="font-serif text-xl sm:text-2xl font-extrabold uppercase tracking-tight text-[var(--theme-ink)]">
                      03. Deposit Checkout
                    </h2>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase font-bold text-[var(--theme-ink)]/75">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Encrypted</span>
                    </span>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="grid grid-cols-3 gap-2.5" role="tablist" aria-label="Payment method">
                    {[
                      { id: 'card' as const, label: 'Card', icon: CreditCard },
                      { id: 'apple-pay' as const, label: 'Apple Pay', icon: Smartphone },
                      { id: 'link' as const, label: 'Express Link', icon: ShieldCheck },
                    ].map(({ id, label, icon: Icon }) => {
                      const active = paymentData.method === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            updatePaymentField('method', id);
                            if (id !== 'card') setPaymentErrors({});
                          }}
                          className={`rounded-xl py-3 px-3 border-2 border-[#0A0A0A] font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0A0A0A] text-[var(--theme-on-dark)]'
                              : 'bg-transparent text-[var(--theme-ink)] hover:bg-[#0A0A0A]/10'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentData.method === 'card' ? (
                    <div className="rounded-2xl border-2 border-[#0A0A0A] bg-white/55 p-5 sm:p-6 space-y-4">
                      <div>
                        <label htmlFor="checkout-cardholder" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[#0A0A0A]">
                          Name on Card *
                        </label>
                        <input
                          id="checkout-cardholder"
                          name="cardholder"
                          type="text"
                          autoComplete="cc-name"
                          value={paymentData.cardholder}
                          onChange={(e) => updatePaymentField('cardholder', e.target.value)}
                          placeholder="Elena Vance"
                          aria-invalid={Boolean(paymentErrors.cardholder)}
                          className="w-full rounded-xl bg-white border-2 border-[#0A0A0A] px-4 py-3 font-mono text-sm text-[#0A0A0A] placeholder:text-[#0A0A0A]/40 focus:outline-none"
                        />
                        {paymentErrors.cardholder && (
                          <p role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 rounded-md inline-block">
                            {paymentErrors.cardholder}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="checkout-card-number" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[#0A0A0A]">
                          Card Number *
                        </label>
                        <div className="relative">
                          <input
                            id="checkout-card-number"
                            name="cardNumber"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-number"
                            value={paymentData.cardNumber}
                            onChange={(e) => updatePaymentField('cardNumber', formatCardNumber(e.target.value))}
                            placeholder="4242 4242 4242 4242"
                            aria-invalid={Boolean(paymentErrors.cardNumber)}
                            className="w-full rounded-xl bg-white border-2 border-[#0A0A0A] px-4 py-3 pr-24 font-mono text-sm text-[#0A0A0A] tabular-nums placeholder:text-[#0A0A0A]/40 focus:outline-none"
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[10px] uppercase font-bold text-[#0A0A0A]/55 pointer-events-none">
                            VISA · MC
                          </span>
                        </div>
                        {paymentErrors.cardNumber && (
                          <p role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2.5 py-1 rounded-md inline-block">
                            {paymentErrors.cardNumber}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label htmlFor="checkout-expiry" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[#0A0A0A]">
                            Expiry *
                          </label>
                          <input
                            id="checkout-expiry"
                            name="expiry"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-exp"
                            value={paymentData.expiry}
                            onChange={(e) => updatePaymentField('expiry', formatExpiry(e.target.value))}
                            placeholder="08 / 28"
                            aria-invalid={Boolean(paymentErrors.expiry)}
                            className="w-full rounded-xl bg-white border-2 border-[#0A0A0A] px-3.5 py-3 font-mono text-sm text-[#0A0A0A] tabular-nums placeholder:text-[#0A0A0A]/40 focus:outline-none"
                          />
                          {paymentErrors.expiry && (
                            <p role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2 py-0.5 rounded-md inline-block">
                              {paymentErrors.expiry}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="checkout-cvc" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[#0A0A0A]">
                            CVC *
                          </label>
                          <input
                            id="checkout-cvc"
                            name="cvc"
                            type="text"
                            inputMode="numeric"
                            autoComplete="cc-csc"
                            maxLength={4}
                            value={paymentData.cvc}
                            onChange={(e) => updatePaymentField('cvc', e.target.value.replace(/\D/g, '').slice(0, 4))}
                            placeholder="424"
                            aria-invalid={Boolean(paymentErrors.cvc)}
                            className="w-full rounded-xl bg-white border-2 border-[#0A0A0A] px-3.5 py-3 font-mono text-sm text-[#0A0A0A] tabular-nums placeholder:text-[#0A0A0A]/40 focus:outline-none"
                          />
                          {paymentErrors.cvc && (
                            <p role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2 py-0.5 rounded-md inline-block">
                              {paymentErrors.cvc}
                            </p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="checkout-zip" className="font-mono text-[11px] uppercase font-bold mb-1.5 block text-[#0A0A0A]">
                            ZIP *
                          </label>
                          <input
                            id="checkout-zip"
                            name="zip"
                            type="text"
                            autoComplete="postal-code"
                            value={paymentData.zip}
                            onChange={(e) => updatePaymentField('zip', e.target.value.slice(0, 10))}
                            placeholder="92104"
                            aria-invalid={Boolean(paymentErrors.zip)}
                            className="w-full rounded-xl bg-white border-2 border-[#0A0A0A] px-3.5 py-3 font-mono text-sm text-[#0A0A0A] tabular-nums placeholder:text-[#0A0A0A]/40 focus:outline-none"
                          />
                          {paymentErrors.zip && (
                            <p role="alert" className="mt-1.5 font-mono text-[11px] font-bold bg-[#0A0A0A] text-[var(--theme-accent)] px-2 py-0.5 rounded-md inline-block">
                              {paymentErrors.zip}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border-2 border-[#0A0A0A] bg-white/55 p-6 font-mono text-xs sm:text-sm text-[#0A0A0A] leading-relaxed">
                      {paymentData.method === 'apple-pay'
                        ? 'Express Apple Pay checkout selected. Tap the button below to confirm your slot and reserve your deposit.'
                        : 'Express Link checkout selected. Fast one-tap deposit reservation with instant confirmation pass.'}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="group w-full inline-flex items-center justify-center gap-3 rounded-full bg-[#0A0A0A] text-[var(--theme-on-dark)] px-8 py-4.5 font-mono text-sm font-bold uppercase tracking-wider border-2 border-[#0A0A0A] hover:bg-[var(--theme-on-dark)] hover:text-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Pay ${selectedTier.deposit} Deposit &amp; Confirm</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Sticky Live Order Summary & Studio Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="rounded-[28px] border-2 border-[#0A0A0A] bg-[#0A0A0A] text-[var(--theme-on-dark)] p-7 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center gap-4 border-b border-white/15 pb-5">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-white border border-white/30 shrink-0">
                  <img
                    src={getThemeLogoSrc(theme)}
                    alt="Quiet Giant emblem"
                    className="w-full h-full object-cover scale-[1.03]"
                  />
                </div>
                <div>
                  <p className="font-serif text-lg font-extrabold uppercase tracking-tight text-white">
                    Quiet Giant Studio
                  </p>
                  <p className="font-mono text-[11px] uppercase text-[var(--theme-accent)] font-bold">
                    Tattoos by Jenna · San Diego
                  </p>
                </div>
              </div>

              <div className="space-y-3.5 font-mono text-xs">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-white/60 uppercase">Session</span>
                  <span className="text-white font-bold text-right">{selectedTier.title}</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-white/60 uppercase">Date &amp; Time</span>
                  <span className="text-white font-bold text-right">
                    {selectedDate.day}, {selectedDate.label} · {selectedTime}
                  </span>
                </div>
                {formData.style && (
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-white/60 uppercase">Style</span>
                    <span className="text-white font-bold text-right">{formData.style}</span>
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <span className="text-white/60 uppercase">Custom Artwork &amp; Prep</span>
                  <span className="text-[var(--theme-accent)] font-bold text-right">Included</span>
                </div>
              </div>

              <div className="border-t border-white/15 pt-5 flex items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase text-white/65 block">Due Today</span>
                  <span className="font-mono text-[11px] text-white/50 block mt-0.5">
                    Applied toward final piece
                  </span>
                </div>
                <span
                  data-testid="checkout-deposit-total"
                  className="font-serif text-2xl sm:text-3xl font-extrabold text-white tabular-nums shrink-0"
                >
                  ${selectedTier.deposit}.00
                </span>
              </div>

              <p className="font-mono text-[11px] text-white/65 leading-relaxed border-t border-white/15 pt-4">
                Your deposit locks your studio slot and covers bespoke drawing time. Need to move your date? Reschedule free anytime with 48h notice.
              </p>
            </div>

            <div className="rounded-[24px] border-2 border-[#0A0A0A] p-6 space-y-3.5">
              <h2 className="font-serif text-lg uppercase font-extrabold text-[var(--theme-ink)]">
                Direct Studio Line
              </h2>
              <a
                href="mailto:booking@tattoosbyjenna.com"
                className="flex items-center gap-3 font-mono text-xs sm:text-sm text-[var(--theme-ink)] hover:underline decoration-2 underline-offset-4"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>booking@tattoosbyjenna.com</span>
              </a>
              <a
                href="tel:+16195550192"
                className="flex items-center gap-3 font-mono text-xs sm:text-sm text-[var(--theme-ink)] hover:underline decoration-2 underline-offset-4"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>+1 (619) 555-0192</span>
              </a>
              <div className="flex items-center gap-3 font-mono text-xs sm:text-sm text-[var(--theme-ink)]/85">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>North Park · San Diego, CA · Tue–Sat</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
