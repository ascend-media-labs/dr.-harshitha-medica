import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';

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
      className="scroll-mt-[72px] lg:scroll-mt-[84px] py-2 sm:py-2.5 lg:py-3 bg-[#FDFBF2]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-2">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-[11px] font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-1">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>Booking &amp; Contact</span>
          </div>
          <h2 className="font-serif text-[clamp(1.65rem,2.1vw,2.15rem)] font-medium text-[#542713] leading-tight sm:whitespace-nowrap">
            Book your consultation
          </h2>
          <p className="mt-0.5 text-xs sm:text-[13px] text-[#6E4B3A] leading-snug lg:whitespace-nowrap">
            Choose a time that suits you, and Dr. Harshitha’s team will confirm your appointment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 lg:gap-5 items-stretch">
          {/* Left Column: Contact Details & Embedded Google Map */}
          <div className="md:col-span-5 flex flex-col gap-2.5">
            <div className="p-3 sm:p-3.5 rounded-xl bg-white border border-[#542713]/12 space-y-2">
              <h3 className="font-serif text-base sm:text-lg font-semibold text-[#542713]">
                Contact Details
              </h3>

              <div className="space-y-1.5 text-xs">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#B4654A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">Consulting at</p>
                    <p className="text-[#6E4B3A] mt-0.5">
                      {CLINIC_CONTACT.addressLine1}, {CLINIC_CONTACT.addressLine2}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#B4654A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">OPD timings</p>
                    <p className="text-[#6E4B3A] mt-0.5 tabular-nums">{CLINIC_CONTACT.hours}</p>
                    <p className="text-[11px] text-[#6E4B3A]/85 mt-0.5">
                      {CLINIC_CONTACT.sundayNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#B4654A] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="font-medium text-[#542713]">Phone / WhatsApp</p>
                    <p className="text-[#6E4B3A] mt-0.5 tabular-nums font-medium">
                      {CLINIC_CONTACT.phone}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      <a
                        href={CLINIC_CONTACT.telHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#542713] text-[#FDFBF2] text-[11px] font-medium hover:bg-[#3B1A0B] transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        <span>Call now</span>
                      </a>
                      <a
                        href={CLINIC_CONTACT.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#25D366]/60 bg-[#25D366]/10 text-[#1B6E3A] text-[11px] font-medium hover:bg-[#25D366]/20 transition-colors"
                      >
                        <MessageCircle className="w-3 h-3 text-[#25D366]" />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#B4654A] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">Email</p>
                    <p className="text-[#6E4B3A]/80 mt-0.5 italic">{CLINIC_CONTACT.email}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map — KIMS Cuddles, Kondapur, Hyderabad */}
            <div className="rounded-xl overflow-hidden bg-white border border-[#542713]/12 flex-1 flex flex-col min-h-[135px]">
              <iframe
                title="KIMS Cuddles, Kondapur, Hyderabad — Google Map"
                src={CLINIC_CONTACT.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[135px] border-0 flex-1"
              />
            </div>
          </div>

          {/* Right Column: Validated Consultation Request Form */}
          <div className="md:col-span-7">
            <div className="h-full p-3.5 sm:p-4 rounded-xl bg-white border border-[#542713]/12 flex flex-col justify-center">
              {submittedSummary ? (
                <div className="space-y-4" aria-live="polite">
                  <div className="flex items-start gap-3 p-3.5 rounded-lg bg-[#F7F2E4] border border-[#542713]/15">
                    <Check className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#542713]">
                        Request Prepared
                      </h3>
                      <p className="text-xs sm:text-sm text-[#542713]/90 mt-1 leading-relaxed">
                        Thank you! We’ve received your request and will call or WhatsApp you
                        shortly to confirm.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm p-4 rounded-lg border border-[#542713]/12 bg-[#FDFBF2]">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">Name</dt>
                      <dd className="mt-0.5 font-medium text-[#542713]">
                        {submittedSummary.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">
                        Phone number
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713] tabular-nums">
                        {submittedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">
                        Preferred date
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713] tabular-nums">
                        {submittedSummary.date}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">
                        Preferred time
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713]">
                        {submittedSummary.preferredTime}
                      </dd>
                    </div>
                    {submittedSummary.reason && (
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">
                          Reason for visit
                        </dt>
                        <dd className="mt-0.5 font-medium text-[#542713]">
                          {submittedSummary.reason}
                        </dd>
                      </div>
                    )}
                    {submittedSummary.reason === 'Pregnancy care' &&
                      submittedSummary.weeksPregnant && (
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">
                            Weeks pregnant
                          </dt>
                          <dd className="mt-0.5 font-medium text-[#542713] tabular-nums">
                            {submittedSummary.weeksPregnant} weeks
                          </dd>
                        </div>
                      )}
                    {submittedSummary.message && (
                      <div className="sm:col-span-2">
                        <dt className="text-[11px] uppercase tracking-wider text-[#6E4B3A]">
                          Message
                        </dt>
                        <dd className="mt-0.5 text-[#542713] whitespace-pre-wrap">
                          {submittedSummary.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={`${CLINIC_CONTACT.whatsappHref}?text=${encodeURIComponent(
                        buildSummaryText(submittedSummary)
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[38px] px-4 py-1.5 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-medium hover:bg-[#1EBE5D] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Chat on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full bg-[#542713] text-[#FDFBF2] text-xs sm:text-sm font-medium hover:bg-[#3B1A0B] transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 rounded-full border border-[#542713]/25 text-[#542713] text-xs sm:text-sm font-medium hover:bg-[#FDFBF2] transition-colors cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center min-h-[38px] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#6E4B3A] hover:text-[#542713] transition-colors cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Name *
                      </label>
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
                            setErrors((prev) => ({
                              ...prev,
                              name: validateField('name', nextValues),
                            }));
                          }
                        }}
                        onBlur={() => handleBlur('name')}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full min-h-[34px] px-3 py-1 rounded-lg border text-xs sm:text-[13px] text-[#542713] placeholder:text-[#6E4B3A]/60 focus:bg-white focus:outline-none ${
                          errors.name
                            ? 'border-[#B91C1C] bg-[#FEF2F2]/60 focus:border-[#B91C1C]'
                            : 'border-[#542713]/25 bg-[#FDFBF2]/50 focus:border-[#542713]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Phone number *
                      </label>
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
                            setErrors((prev) => ({
                              ...prev,
                              phone: validateField('phone', nextValues),
                            }));
                          }
                        }}
                        onBlur={() => handleBlur('phone')}
                        placeholder="+91 78931 21329"
                        aria-invalid={Boolean(errors.phone)}
                        className={`w-full min-h-[34px] px-3 py-1 rounded-lg border text-xs sm:text-[13px] text-[#542713] placeholder:text-[#6E4B3A]/60 focus:bg-white focus:outline-none tabular-nums ${
                          errors.phone
                            ? 'border-[#B91C1C] bg-[#FEF2F2]/60 focus:border-[#B91C1C]'
                            : 'border-[#542713]/25 bg-[#FDFBF2]/50 focus:border-[#542713]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label
                        htmlFor="appointment-date"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Preferred date *
                      </label>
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
                            setErrors((prev) => ({
                              ...prev,
                              date: validateField('date', nextValues),
                            }));
                          }
                        }}
                        onBlur={() => handleBlur('date')}
                        aria-invalid={Boolean(errors.date)}
                        className={`w-full min-h-[34px] px-3 py-1 rounded-lg border text-xs sm:text-[13px] text-[#542713] focus:bg-white focus:outline-none tabular-nums ${
                          errors.date
                            ? 'border-[#B91C1C] bg-[#FEF2F2]/60 focus:border-[#B91C1C]'
                            : 'border-[#542713]/25 bg-[#FDFBF2]/50 focus:border-[#542713]'
                        }`}
                      />
                      {errors.date && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-[#542713] mb-1">
                        Preferred time *
                      </span>
                      <div
                        role="radiogroup"
                        aria-label="Preferred time"
                        className="grid grid-cols-2 gap-2"
                      >
                        {(['Morning', 'Afternoon'] as const).map((slot) => {
                          const active = values.preferredTime === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() =>
                                setValues((prev) => ({ ...prev, preferredTime: slot }))
                              }
                              className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#542713] bg-[#542713] text-[#FDFBF2]'
                                  : 'border-[#542713]/25 bg-[#FDFBF2]/50 text-[#542713] hover:bg-white'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`grid grid-cols-1 gap-2.5 ${
                      values.reason === 'Pregnancy care' ? 'sm:grid-cols-2' : ''
                    }`}
                  >
                    <div>
                      <label
                        htmlFor="reason-for-visit"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Reason for visit <span className="text-[#6E4B3A] font-normal">(optional)</span>
                      </label>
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
                        className="w-full min-h-[34px] px-3 py-1 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-[13px] text-[#542713] focus:border-[#542713] focus:bg-white focus:outline-none"
                      >
                        <option value="">Select reason (optional)</option>
                        {REASON_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {values.reason === 'Pregnancy care' && (
                      <div>
                        <label
                          htmlFor="weeks-pregnant"
                          className="block text-xs font-medium text-[#542713] mb-1"
                        >
                          Weeks pregnant
                        </label>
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
                          className={`w-full min-h-[34px] px-3 py-1 rounded-lg border text-xs sm:text-[13px] text-[#542713] placeholder:text-[#6E4B3A]/60 focus:bg-white focus:outline-none tabular-nums ${
                            errors.weeksPregnant
                              ? 'border-[#B91C1C] bg-[#FEF2F2]/60 focus:border-[#B91C1C]'
                              : 'border-[#542713]/25 bg-[#FDFBF2]/50 focus:border-[#542713]'
                          }`}
                        />
                        {errors.weeksPregnant && (
                          <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                            <span>{errors.weeksPregnant}</span>
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-message"
                      className="block text-xs font-medium text-[#542713] mb-1"
                    >
                      Message <span className="text-[#6E4B3A] font-normal">(optional)</span>
                    </label>
                    <textarea
                      id="patient-message"
                      name="message"
                      rows={2}
                      value={values.message}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Any additional details or questions (optional)"
                      className="w-full px-3 py-1 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-[13px] text-[#542713] placeholder:text-[#6E4B3A]/60 focus:border-[#542713] focus:bg-white focus:outline-none resize-y"
                    />
                  </div>

                  <div className="pt-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center min-h-[38px] px-6 py-1.5 rounded-full bg-[#542713] text-[#FDFBF2] text-xs sm:text-sm font-medium hover:bg-[#3B1A0B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Request appointment
                    </button>
                    <p className="text-[11px] text-[#6E4B3A]">
                      Your details are private and used only to arrange your appointment.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
