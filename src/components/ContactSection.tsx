import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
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

/** True when an ISO date (YYYY-MM-DD) falls on a Sunday, when the clinic is closed. */
function isSunday(isoDate: string) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(year, month - 1, day).getDay() === 0;
}

interface ContactSectionProps {
  preselectedService: string;
  /** The Contact page: keep it compact so the whole form fits on one screen. */
  isStandalone?: boolean;
}

interface FormValues {
  name: string;
  phone: string;
  date: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = { name: '', phone: '', date: '' };

function formatIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getTodayIsoDate(): string {
  return formatIsoDate(new Date());
}

function getMaxIsoDate(): string {
  const max = new Date();
  max.setFullYear(max.getFullYear() + 1);
  return formatIsoDate(max);
}

export default function ContactSection({ preselectedService, isStandalone = false }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) setSubmittedSummary(null);
  }, [preselectedService]);

  const validateField = (field: keyof FormValues, form: FormValues): string | undefined => {
    switch (field) {
      case 'name': {
        const trimmed = form.name.trim();
        if (!trimmed || trimmed.length < 2) return 'Please enter your full name (at least 2 letters).';
        if (!/^[A-Za-z][A-Za-z\s.'-]{1,}$/.test(trimmed))
          return 'Name must contain letters only (no numbers or symbols).';
        return undefined;
      }
      case 'phone': {
        const digitsOnly = form.phone.replace(/\D/g, '');
        if (!form.phone.trim() || digitsOnly.length < 10 || digitsOnly.length > 15)
          return 'Please enter a valid 10 to 15 digit phone number.';
        if (/^(\d)\1+$/.test(digitsOnly)) return 'Please enter a valid phone number.';
        return undefined;
      }
      case 'date': {
        if (!form.date) return 'Please choose a preferred date.';
        if (!/^\d{4}-\d{2}-\d{2}$/.test(form.date))
          return 'Please enter a valid date with a 4-digit year.';
        if (form.date < getTodayIsoDate()) return 'Preferred date cannot be in the past.';
        if (form.date > getMaxIsoDate())
          return 'Please choose a date within the next 12 months.';
        if (isSunday(form.date))
          return 'The clinic is closed on Sundays. Please choose Monday to Saturday.';
        return undefined;
      }
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    (['name', 'phone', 'date'] as const).forEach((field) => {
      const error = validateField(field, form);
      if (error) nextErrors[field] = error;
    });
    return nextErrors;
  };

  const updateField = (field: keyof FormValues, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Check the date straight away, so a Sunday is flagged as soon as it is picked.
    if (errors[field] || field === 'date')
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next) }));
  };

  const handleBlur = (field: keyof FormValues) => {
    setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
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
      `Consultation Request — Dr. P. Harshitha (Obstetrician & Gynaecologist)`,
      `Name: ${summary.name}`,
      `Phone: ${summary.phone}`,
      `Preferred Date: ${summary.date}`,
      preselectedService ? `Regarding: ${preselectedService}` : '',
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
    setValues(EMPTY_FORM);
  };


  return (
    <section
      id="contact"
      className={`relative overflow-hidden bg-cream ${isStandalone ? "pb-10 pt-6 sm:pb-12 sm:pt-7 lg:pb-14 lg:pt-8" : "py-6 sm:py-8 lg:py-10"}`}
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
            <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white text-cocoa">
              <div className="space-y-4 p-6 sm:p-7">
                <h3 className="font-serif text-2xl font-medium">Visit the clinic</h3>

                <ContactRow icon={<MapPin className="h-4 w-4" />} label="Consulting at">
                  {CLINIC_CONTACT.addressLine1}, {CLINIC_CONTACT.addressLine2}
                </ContactRow>

                <ContactRow icon={<Clock className="h-4 w-4" />} label="OPD timings">
                  <span className="tabular-nums">{CLINIC_CONTACT.hours}</span>
                  <span className="mt-1 block text-sm text-taupe">{CLINIC_CONTACT.sundayNote}</span>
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
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </span>
                </ContactRow>

                <ContactRow icon={<Mail className="h-4 w-4" />} label="Email">
                  <a
                    href={`mailto:${CLINIC_CONTACT.email}`}
                    className="font-medium text-cocoa underline decoration-line underline-offset-4 transition-colors hover:text-clay"
                  >
                    {CLINIC_CONTACT.email}
                  </a>
                </ContactRow>
              </div>

              <div className="relative mt-auto min-h-[170px] flex-1 border-t border-line">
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
                      {preselectedService && (
                        <SummaryItem label="Regarding" value={preselectedService} />
                      )}
                    </dl>

                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={`${CLINIC_CONTACT.whatsappHref}?text=${encodeURIComponent(
                          buildSummaryText(submittedSummary)
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${buttonClass('primary', 'md')}`}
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
                    className="space-y-4"
                  >
                    <div>
                      <h3 className="font-serif text-2xl font-medium text-cocoa">Request a call back</h3>
                      <p className="mt-1 text-sm text-taupe">
                        Three quick details and the team will call or WhatsApp you to confirm.
                      </p>
                      {preselectedService && (
                        <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-sand px-3 py-1 text-xs font-medium text-cocoa">
                          Regarding: {preselectedService}
                        </p>
                      )}
                    </div>

                    <Field id="patient-name" label="Name" error={errors.name}>
                      <input
                        id="patient-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={80}
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value.replace(/[^A-Za-z\s.'-]/g, ''))}
                        onBlur={() => handleBlur('name')}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className={inputClass(Boolean(errors.name))}
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field id="patient-phone" label="Phone number" error={errors.phone}>
                        <input
                          id="patient-phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          maxLength={16}
                          value={values.phone}
                          onChange={(e) => updateField('phone', e.target.value.replace(/[^\d+\s-]/g, ''))}
                          onBlur={() => handleBlur('phone')}
                          placeholder="+91 78931 21329"
                          aria-invalid={Boolean(errors.phone)}
                          className={`${inputClass(Boolean(errors.phone))} tabular-nums`}
                        />
                      </Field>

                      <Field id="appointment-date" label="Preferred date" error={errors.date}>
                        <input
                          id="appointment-date"
                          name="date"
                          type="date"
                          min={getTodayIsoDate()}
                          max={getMaxIsoDate()}
                          value={values.date}
                          onChange={(e) => updateField('date', e.target.value)}
                          onBlur={() => handleBlur('date')}
                          aria-invalid={Boolean(errors.date)}
                          className={`${inputClass(Boolean(errors.date))} tabular-nums`}
                        />
                      </Field>
                    </div>

                    <button type="submit" className={`${buttonClass('primary', 'md')} w-full`}>
                      Book an appointment
                      <ButtonArrow />
                    </button>

                    <p className="flex items-center gap-2 text-[13px] text-taupe">
                      Your details are private and used only to arrange your appointment.
                    </p>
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
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sand text-taupe">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-taupe">{label}</p>
        <div className="mt-0.5 text-sm text-cocoa">{children}</div>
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
