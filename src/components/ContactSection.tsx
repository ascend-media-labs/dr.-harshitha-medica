import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { ButtonArrow, Container, EASE, Reveal, SectionHeader, SoftBlob, buttonClass } from './ui';

const inputClass = (hasError?: boolean) =>
  `peer w-full min-h-[44px] rounded-xl border bg-cream/60 px-3.5 text-sm text-cocoa placeholder:text-taupe/50 transition-all duration-300 focus:bg-white focus:outline-none focus:ring-4 ${
    hasError
      ? 'border-[#B91C1C]/60 bg-[#FEF2F2]/60 focus:border-[#B91C1C] focus:ring-[#B91C1C]/10'
      : 'border-line hover:border-tan focus:border-clay focus:ring-clay/10'
  }`;

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id?: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  const LabelTag = id ? 'label' : 'span';
  return (
    <div>
      <LabelTag
        {...(id ? { htmlFor: id } : {})}
        className="mb-1.5 block text-[12.5px] font-medium text-cocoa"
      >
        {label}
        {optional ? (
          <span className="ml-1 font-normal text-taupe/70">(optional)</span>
        ) : (
          <span className="ml-0.5 text-clay">*</span>
        )}
      </LabelTag>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1 flex items-center gap-1.5 overflow-hidden text-[13px] text-[#8C2D19]"
          >
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>{error}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ContactSectionProps {
  preselectedService: string;
}

const REASON_OPTIONS = [
  'Pregnancy care',
  'Periods & PCOS',
  'Surgery consultation',
  'Menopause',
  'Checkup or screening',
  'Premarital counselling',
  'Other',
] as const;

type PreferredTimeSlot = 'Morning' | 'Afternoon';

interface FormValues {
  name: string;
  phone: string;
  date: string;
  preferredTime: PreferredTimeSlot;
  reason: string;
  weeksPregnant: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  date?: string;
  preferredTime?: string;
  weeksPregnant?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function mapServiceToReason(serviceTitle: string): string {
  const lower = serviceTitle.toLowerCase();
  if (!lower) return '';
  if (lower.includes('pregnan') || lower.includes('antenatal') || lower.includes('delivery') || lower.includes('vbac') || lower.includes('postnatal')) {
    return 'Pregnancy care';
  }
  if (lower.includes('pcos') || lower.includes('period') || lower.includes('endometriosis') || lower.includes('fibroid') || lower.includes('hormon')) {
    return 'Periods & PCOS';
  }
  if (lower.includes('laparoscop') || lower.includes('hysteroscop') || lower.includes('surgery') || lower.includes('cystectomy')) {
    return 'Surgery consultation';
  }
  if (lower.includes('menopause')) {
    return 'Menopause';
  }
  if (lower.includes('checkup') || lower.includes('screening') || lower.includes('vaccin')) {
    return 'Checkup or screening';
  }
  if (lower.includes('premarital')) {
    return 'Premarital counselling';
  }
  return 'Other';
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    date: '',
    preferredTime: 'Morning',
    reason: mapServiceToReason(preselectedService),
    weeksPregnant: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({
        ...prev,
        reason: mapServiceToReason(preselectedService),
      }));
      setSubmittedSummary(null);
    }
  }, [preselectedService]);

  const validateField = (field: keyof FormErrors, form: FormValues): string | undefined => {
    switch (field) {
      case 'name': {
        const trimmed = form.name.trim();
        if (!trimmed || trimmed.length < 2) {
          return 'Please enter your full name (at least 2 letters).';
        }
        if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(trimmed)) {
          return 'Name must contain letters only (no numbers or symbols).';
        }
        return undefined;
      }
      case 'phone': {
        const digitsOnly = form.phone.replace(/\D/g, '');
        if (!form.phone.trim() || digitsOnly.length < 10 || digitsOnly.length > 15) {
          return 'Please enter a valid 10 to 15 digit phone number.';
        }
        if (/^(\d)\1+$/.test(digitsOnly)) {
          return 'Please enter a valid phone number.';
        }
        return undefined;
      }
      case 'date': {
        const today = getTodayIsoDate();
        if (!form.date) {
          return 'Please choose a preferred date.';
        }
        if (form.date < today) {
          return 'Preferred date cannot be in the past.';
        }
        return undefined;
      }
      case 'preferredTime': {
        if (!form.preferredTime) {
          return 'Please select Morning or Afternoon.';
        }
        return undefined;
      }
      case 'weeksPregnant': {
        if (form.reason === 'Pregnancy care' && form.weeksPregnant.trim()) {
          const weeks = Number(form.weeksPregnant.trim());
          if (!Number.isInteger(weeks) || weeks < 1 || weeks > 42) {
            return 'Enter pregnancy weeks between 1 and 42.';
          }
        }
        return undefined;
      }
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    (['name', 'phone', 'date', 'preferredTime', 'weeksPregnant'] as const).forEach((field) => {
      const error = validateField(field, form);
      if (error) nextErrors[field] = error;
    });
    return nextErrors;
  };

  const handleBlur = (field: keyof FormErrors) => {
    const error = validateField(field, values);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmittedSummary({ ...values });
      setCopied(false);
    }
  };

  const buildSummaryText = (summary: FormValues) =>
    [
      `Consultation Request — Dr. P. Harshitha (OBGYN)`,
      `Name: ${summary.name}`,
      `Phone: ${summary.phone}`,
      `Preferred Date: ${summary.date}`,
      `Preferred Time: ${summary.preferredTime}`,
      summary.reason ? `Reason for Visit: ${summary.reason}` : '',
      summary.reason === 'Pregnancy care' && summary.weeksPregnant
        ? `Weeks Pregnant: ${summary.weeksPregnant} weeks`
        : '',
      summary.message ? `Message: ${summary.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submittedSummary));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedSummary(null);
    setErrors({});
    setCopied(false);
    setValues({
      name: '',
      phone: '',
      date: '',
      preferredTime: 'Morning',
      reason: '',
      weeksPregnant: '',
      message: '',
    });
  };


  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-cream pb-10 pt-6 sm:pb-12 sm:pt-7 lg:pb-14 lg:pt-8"
    >
      <SoftBlob className="-left-40 top-40 h-[480px] w-[480px] opacity-50" color="bg-blush" />
      <Container className="relative">
        <SectionHeader
          eyebrow="Booking & Contact"
          title="Book your"
          accent="consultation."
          split
          description="Choose a time that suits you, and Dr. Harshitha’s team will confirm your appointment."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left: details + map */}
          <Reveal x={-20} y={0} className="lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-[32px] bg-cocoa text-cream">
              <div className="space-y-4 p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-medium">Visit the clinic</h3>

                <ContactRow icon={<MapPin className="h-4 w-4" />} label="Consulting at">
                  {CLINIC_CONTACT.addressLine1}, {CLINIC_CONTACT.addressLine2}
                </ContactRow>

                <ContactRow icon={<Clock className="h-4 w-4" />} label="OPD timings">
                  <span className="tabular-nums">{CLINIC_CONTACT.hours}</span>
                  <span className="mt-1 block text-sm text-cream/50">{CLINIC_CONTACT.sundayNote}</span>
                </ContactRow>

                <ContactRow icon={<Phone className="h-4 w-4" />} label="Phone / WhatsApp">
                  <span className="tabular-nums">{CLINIC_CONTACT.phone}</span>
                  <span className="mt-2 flex flex-wrap gap-2">
                    <a href={CLINIC_CONTACT.telHref} className={buttonClass('light', 'sm')}>
                      <Phone className="h-3.5 w-3.5" />
                      Call now
                    </a>
                    <a
                      href={CLINIC_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${buttonClass('ghost', 'sm')} !border-[#25D366]/50`}
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" />
                      WhatsApp
                    </a>
                  </span>
                </ContactRow>

                <ContactRow icon={<Mail className="h-4 w-4" />} label="Email">
                  <span className="italic text-cream/60">{CLINIC_CONTACT.email}</span>
                </ContactRow>
              </div>

              <div className="relative mt-auto min-h-[170px] flex-1 border-t border-cream/10">
                <iframe
                  title="KIMS Cuddles, Kondapur, Hyderabad — Google Map"
                  src={CLINIC_CONTACT.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[20%] transition-all duration-700 hover:grayscale-0 hover:sepia-0"
                />
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal x={20} y={0} delay={0.1} className="lg:col-span-7">
            <div className="h-full rounded-[28px] border border-line bg-white p-5 shadow-[0_30px_80px_-50px_rgba(84,39,19,0.45)] sm:p-7">
              <AnimatePresence mode="wait">
                {submittedSummary ? (
                  <motion.div
                    key="summary"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="space-y-7"
                    aria-live="polite"
                  >
                    <div className="flex flex-col items-center text-center">
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}
                        className="grid h-20 w-20 place-items-center rounded-full bg-[#25D366]/12"
                      >
                        <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none">
                          <motion.path
                            d="M5 12.5l4.5 4.5L19 7.5"
                            stroke="#1EBE5D"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
                          />
                        </svg>
                      </motion.span>
                      <h3 className="mt-5 font-serif text-3xl font-medium text-cocoa sm:text-4xl">
                        Request prepared
                      </h3>
                      <p className="mt-2 max-w-md text-taupe">
                        Thank you! We’ve received your request and will call or WhatsApp you shortly
                        to confirm.
                      </p>
                    </div>

                    <dl className="grid grid-cols-1 gap-x-6 gap-y-4 rounded-2xl bg-sand/60 p-6 sm:grid-cols-2">
                      <SummaryItem label="Name" value={submittedSummary.name} />
                      <SummaryItem label="Phone number" value={submittedSummary.phone} />
                      <SummaryItem label="Preferred date" value={submittedSummary.date} />
                      <SummaryItem label="Preferred time" value={submittedSummary.preferredTime} />
                      {submittedSummary.reason && (
                        <SummaryItem label="Reason for visit" value={submittedSummary.reason} />
                      )}
                      {submittedSummary.reason === 'Pregnancy care' &&
                        submittedSummary.weeksPregnant && (
                          <SummaryItem
                            label="Weeks pregnant"
                            value={`${submittedSummary.weeksPregnant} weeks`}
                          />
                        )}
                      {submittedSummary.message && (
                        <div className="sm:col-span-2">
                          <SummaryItem label="Message" value={submittedSummary.message} />
                        </div>
                      )}
                    </dl>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`${CLINIC_CONTACT.whatsappHref}?text=${encodeURIComponent(
                          buildSummaryText(submittedSummary)
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${buttonClass('primary', 'md')} !bg-[#25D366] hover:!bg-[#1EBE5D] !shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)]`}
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send on WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className={buttonClass('dark', 'md')}
                      >
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copied ? 'Copied' : 'Copy summary'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className={buttonClass('outline', 'md')}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="px-3 text-sm font-medium text-taupe transition-colors hover:text-cocoa cursor-pointer"
                      >
                        Reset
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-3.5"
                  >
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <Field id="patient-name" label="Name" error={errors.name}>
                        <input
                          id="patient-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          maxLength={80}
                          value={values.name}
                          onChange={(e) => {
                            const sanitized = e.target.value.replace(/[^A-Za-z\s.'-]/g, '');
                            const nextValues = { ...values, name: sanitized };
                            setValues(nextValues);
                            if (errors.name) {
                              setErrors((prev) => ({ ...prev, name: validateField('name', nextValues) }));
                            }
                          }}
                          onBlur={() => handleBlur('name')}
                          placeholder="Your full name"
                          aria-invalid={Boolean(errors.name)}
                          className={inputClass(Boolean(errors.name))}
                        />
                      </Field>

                      <Field id="patient-phone" label="Phone number" error={errors.phone}>
                        <input
                          id="patient-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={16}
                          value={values.phone}
                          onChange={(e) => {
                            const sanitized = e.target.value.replace(/[^\d+\s-]/g, '');
                            const nextValues = { ...values, phone: sanitized };
                            setValues(nextValues);
                            if (errors.phone) {
                              setErrors((prev) => ({ ...prev, phone: validateField('phone', nextValues) }));
                            }
                          }}
                          onBlur={() => handleBlur('phone')}
                          placeholder="+91 78931 21329"
                          aria-invalid={Boolean(errors.phone)}
                          className={`${inputClass(Boolean(errors.phone))} tabular-nums`}
                        />
                      </Field>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <Field id="appointment-date" label="Preferred date" error={errors.date}>
                        <input
                          id="appointment-date"
                          name="date"
                          type="date"
                          min={getTodayIsoDate()}
                          value={values.date}
                          onChange={(e) => {
                            const nextValues = { ...values, date: e.target.value };
                            setValues(nextValues);
                            if (errors.date) {
                              setErrors((prev) => ({ ...prev, date: validateField('date', nextValues) }));
                            }
                          }}
                          onBlur={() => handleBlur('date')}
                          aria-invalid={Boolean(errors.date)}
                          className={`${inputClass(Boolean(errors.date))} tabular-nums`}
                        />
                      </Field>

                      <Field label="Preferred time" error={errors.preferredTime}>
                        <div
                          role="radiogroup"
                          aria-label="Preferred time"
                          className="relative grid min-h-[44px] grid-cols-2 gap-1 rounded-xl border border-line bg-cream/60 p-1"
                        >
                          {(['Morning', 'Afternoon'] as const).map((slot) => {
                            const active = values.preferredTime === slot;
                            const SlotIcon = slot === 'Morning' ? Sun : Moon;
                            return (
                              <button
                                key={slot}
                                type="button"
                                role="radio"
                                aria-checked={active}
                                onClick={() => setValues((prev) => ({ ...prev, preferredTime: slot }))}
                                className={`relative flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-colors duration-300 cursor-pointer ${
                                  active ? 'text-cream' : 'text-cocoa hover:bg-white/70'
                                }`}
                              >
                                {active && (
                                  <motion.span
                                    layoutId="time-slot"
                                    className="absolute inset-0 rounded-lg bg-cocoa"
                                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                                  />
                                )}
                                <SlotIcon className="relative h-4 w-4" />
                                <span className="relative">{slot}</span>
                              </button>
                            );
                          })}
                        </div>
                      </Field>
                    </div>

                    <div
                      className={`grid grid-cols-1 gap-3.5 ${
                        values.reason === 'Pregnancy care' ? 'sm:grid-cols-2' : ''
                      }`}
                    >
                      <Field id="reason-for-visit" label="Reason for visit" optional>
                        <select
                          id="reason-for-visit"
                          name="reason"
                          value={values.reason}
                          onChange={(e) => {
                            const nextReason = e.target.value;
                            setValues((prev) => ({
                              ...prev,
                              reason: nextReason,
                              weeksPregnant: nextReason === 'Pregnancy care' ? prev.weeksPregnant : '',
                            }));
                            if (nextReason !== 'Pregnancy care' && errors.weeksPregnant) {
                              setErrors((prev) => ({ ...prev, weeksPregnant: undefined }));
                            }
                          }}
                          className={`${inputClass(false)} cursor-pointer appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23B4654A' stroke-width='1.8'><path d='M6 9l6 6 6-6'/></svg>")] bg-[length:18px] bg-[right_1rem_center] bg-no-repeat pr-11`}
                        >
                          <option value="">Select a reason</option>
                          {REASON_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </Field>

                      <AnimatePresence>
                        {values.reason === 'Pregnancy care' && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.35, ease: EASE }}
                          >
                            <Field id="weeks-pregnant" label="Weeks pregnant" optional error={errors.weeksPregnant}>
                              <input
                                id="weeks-pregnant"
                                name="weeksPregnant"
                                type="text"
                                inputMode="numeric"
                                maxLength={2}
                                value={values.weeksPregnant}
                                onChange={(e) => {
                                  const digits = e.target.value.replace(/\D/g, '');
                                  const nextValues = { ...values, weeksPregnant: digits };
                                  setValues(nextValues);
                                  if (errors.weeksPregnant) {
                                    setErrors((prev) => ({
                                      ...prev,
                                      weeksPregnant: validateField('weeksPregnant', nextValues),
                                    }));
                                  }
                                }}
                                onBlur={() => handleBlur('weeksPregnant')}
                                placeholder="e.g., 16"
                                aria-invalid={Boolean(errors.weeksPregnant)}
                                className={`${inputClass(Boolean(errors.weeksPregnant))} tabular-nums`}
                              />
                            </Field>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <Field id="patient-message" label="Message" optional>
                      <textarea
                        id="patient-message"
                        name="message"
                        rows={2}
                        value={values.message}
                        onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                        placeholder="Any additional details or questions"
                        className={`${inputClass(false)} resize-y py-2.5`}
                      />
                    </Field>

                    <div className="flex flex-col gap-3 border-t border-line pt-4 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex items-center gap-2 text-[13px] text-taupe">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-clay" />
                        Your details are private and used only to arrange your appointment.
                      </p>
                      <button type="submit" className={`${buttonClass('primary', 'md')} w-full sm:w-auto`}>
                        Request appointment
                        <ButtonArrow />
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream/10 text-gold">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-cream/50">{label}</p>
        <div className="mt-0.5 text-sm text-cream/90">{children}</div>
      </div>
    </div>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[11px] font-medium uppercase tracking-[0.18em] text-taupe">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap font-medium text-cocoa">{value}</dd>
    </div>
  );
}
