import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CLINIC_CONTACT, CLINIC_SERVICES } from '../data/clinicData';

interface ContactSectionProps {
  preselectedService: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  date: string;
  consultation: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  date?: string;
  consultation?: string;
}

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function ContactSection({ preselectedService }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    email: '',
    date: '',
    consultation: preselectedService || CLINIC_SERVICES[0].title,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, consultation: preselectedService }));
      setSubmittedSummary(null);
    }
  }, [preselectedService]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter the patient’s full name (at least 2 characters).';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid contact phone number (7 to 15 digits).';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const today = getTodayIsoDate();
    if (!form.date) {
      nextErrors.date = 'Please choose a preferred appointment date.';
    } else if (form.date < today) {
      nextErrors.date = 'Preferred appointment date cannot be in the past.';
    }

    if (!form.consultation.trim()) {
      nextErrors.consultation = 'Please select a consultation type.';
    }

    return nextErrors;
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

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    const text = [
      `Appointment Inquiry — Dr. Harshitha Medical`,
      `Patient Name: ${submittedSummary.name}`,
      `Phone: ${submittedSummary.phone}`,
      `Email: ${submittedSummary.email}`,
      `Preferred Date: ${submittedSummary.date}`,
      `Consultation: ${submittedSummary.consultation}`,
      submittedSummary.message ? `Message: ${submittedSummary.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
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
      email: '',
      date: '',
      consultation: CLINIC_SERVICES[0].title,
      message: '',
    });
  };

  return (
    <section
      id="contact"
      className="py-2.5 sm:py-3 lg:py-4 bg-[#FDFBF2]"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#5E3B2E] shadow-2xs mb-1.5">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>Appointments &amp; Contact</span>
          </div>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-[1.9rem] font-semibold text-[#542713] leading-tight sm:whitespace-nowrap">
            Plan Your Consultation
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#6E4B3A] leading-snug lg:whitespace-nowrap">
            Prepare your consultation details below or reach the clinic desk directly during
            consultation hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 items-stretch">
          {/* Left Column: Clinic Contact Placeholders & Map Placeholder */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <div className="p-3.5 sm:p-4 rounded-xl bg-white border border-[#542713]/12 space-y-2.5">
              <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542713]">
                Clinic Information
              </h3>

              <div className="space-y-2 text-xs sm:text-[13px]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#542713] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">Clinic Address</p>
                    <p className="text-[#6E4B3A] mt-0.5">{CLINIC_CONTACT.addressLine1}</p>
                    <p className="text-[#6E4B3A]">{CLINIC_CONTACT.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#542713] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">Contact Number</p>
                    <p className="text-[#6E4B3A] mt-0.5 tabular-nums">
                      {CLINIC_CONTACT.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#542713] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">Email Address</p>
                    <p className="text-[#6E4B3A] mt-0.5 break-all">{CLINIC_CONTACT.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#542713] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#542713]">Consultation Hours</p>
                    <p className="text-[#6E4B3A] mt-0.5 tabular-nums">{CLINIC_CONTACT.hours}</p>
                    <p className="text-[11px] text-[#6E4B3A] mt-0.5">
                      {CLINIC_CONTACT.sundayNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Placeholder Card */}
            <div className="rounded-xl overflow-hidden bg-white border border-[#542713]/12 flex-1 flex flex-col">
              <div className="relative h-28 sm:h-32 md:flex-1 min-h-[115px] bg-[#F7F2E4] flex flex-col items-center justify-center p-3 text-center overflow-hidden">
                {/* Subtle architectural street grid lines */}
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full text-[#542713]/10"
                  viewBox="0 0 400 220"
                  fill="none"
                >
                  <path
                    d="M0 60 H400 M0 130 H400 M0 185 H400 M85 0 V220 M210 0 V220 M320 0 V220"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0 20 L150 220 M240 0 L400 175"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                </svg>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-9 h-9 rounded-full bg-[#542713] text-[#FDFBF2] flex items-center justify-center shadow-sm mb-2">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <p className="font-serif text-lg font-semibold text-[#542713]">
                    Clinic Location Map Placeholder
                  </p>
                  <p className="text-[11px] text-[#6E4B3A] mt-0.5 max-w-xs">
                    Embed the verified Google Maps iframe or clinic coordinates here once the
                    clinic address is finalized.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Frontend-Validated Appointment Inquiry Form */}
          <div className="md:col-span-7">
            <div className="p-3.5 sm:p-4 lg:p-5 rounded-xl bg-white border border-[#542713]/12">
              {submittedSummary ? (
                <div className="space-y-6" aria-live="polite">
                  <div className="flex items-start gap-3 p-4 rounded-lg bg-[#F7F2E4] border border-[#542713]/15">
                    <Check className="w-5 h-5 text-[#542713] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-[#542713]">
                        Appointment Inquiry Prepared
                      </h3>
                      <p className="text-sm text-[#542713]/90 mt-1 leading-relaxed">
                        Your form details have been validated locally. Because this is a static
                        informational website without online booking integration, this request has
                        not been transmitted automatically. Please copy the summary below and
                        share it with the clinic desk by phone or WhatsApp to confirm your
                        appointment time.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm p-5 rounded-lg border border-[#542713]/12 bg-[#FDFBF2]">
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6E4B3A]">
                        Patient Name
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713]">
                        {submittedSummary.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6E4B3A]">
                        Phone Number
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713] tabular-nums">
                        {submittedSummary.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6E4B3A]">
                        Email Address
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713] break-all">
                        {submittedSummary.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase tracking-wider text-[#6E4B3A]">
                        Preferred Date
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713] tabular-nums">
                        {submittedSummary.date}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs uppercase tracking-wider text-[#6E4B3A]">
                        Preferred Consultation
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#542713]">
                        {submittedSummary.consultation}
                      </dd>
                    </div>
                    {submittedSummary.message && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs uppercase tracking-wider text-[#6E4B3A]">
                          Message
                        </dt>
                        <dd className="mt-0.5 text-[#542713] whitespace-pre-wrap">
                          {submittedSummary.message}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#542713] text-[#FDFBF2] text-sm font-medium hover:bg-[#3B1A0B] transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Summary Copied' : 'Copy Inquiry Summary'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-lg border border-[#542713]/25 text-[#542713] text-sm font-medium hover:bg-[#FDFBF2] transition-colors cursor-pointer"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 text-sm font-medium text-[#6E4B3A] hover:text-[#542713] transition-colors cursor-pointer"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                  <div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542713]">
                      Appointment Inquiry Form
                    </h3>
                    <p className="text-[11px] text-[#6E4B3A] mt-0.5">
                      Fields marked with * are validated before preparing your inquiry summary.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Patient Name *
                      </label>
                      <input
                        id="patient-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Enter full name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-sm text-[#542713] placeholder:text-[#6E4B3A]/60 focus:border-[#542713] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#8C2D19]">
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
                        Phone Number *
                      </label>
                      <input
                        id="patient-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+91 98765 43210"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-sm text-[#542713] placeholder:text-[#6E4B3A]/60 focus:border-[#542713] focus:bg-white focus:outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="patient-email"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Email Address *
                      </label>
                      <input
                        id="patient-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-sm text-[#542713] placeholder:text-[#6E4B3A]/60 focus:border-[#542713] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="appointment-date"
                        className="block text-xs font-medium text-[#542713] mb-1"
                      >
                        Appointment Date *
                      </label>
                      <input
                        id="appointment-date"
                        name="date"
                        type="date"
                        min={getTodayIsoDate()}
                        value={values.date}
                        onChange={(e) => {
                          setValues((prev) => ({ ...prev, date: e.target.value }));
                          if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                        }}
                        aria-invalid={Boolean(errors.date)}
                        className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-sm text-[#542713] focus:border-[#542713] focus:bg-white focus:outline-none tabular-nums"
                      />
                      {errors.date && (
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.date}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="preferred-consultation"
                      className="block text-xs font-medium text-[#542713] mb-1"
                    >
                      Preferred Consultation *
                    </label>
                    <select
                      id="preferred-consultation"
                      name="consultation"
                      value={values.consultation}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, consultation: e.target.value }));
                        if (errors.consultation) {
                          setErrors((prev) => ({ ...prev, consultation: undefined }));
                        }
                      }}
                      className="w-full min-h-[38px] px-3 py-1.5 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-sm text-[#542713] focus:border-[#542713] focus:bg-white focus:outline-none"
                    >
                      {CLINIC_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="General Clinic Inquiry">General Clinic Inquiry</option>
                    </select>
                    {errors.consultation && (
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8C2D19]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.consultation}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-message"
                      className="block text-xs font-medium text-[#542713] mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="patient-message"
                      name="message"
                      rows={2}
                      value={values.message}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder="Share preferred time window or brief reason for consultation (optional)"
                      className="w-full px-3 py-1.5 rounded-lg border border-[#542713]/25 bg-[#FDFBF2]/50 text-xs sm:text-sm text-[#542713] placeholder:text-[#6E4B3A]/60 focus:border-[#542713] focus:bg-white focus:outline-none resize-y"
                    />
                  </div>

                  <div className="pt-0.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center min-h-[40px] px-6 py-2 rounded-full bg-[#542713] text-[#FDFBF2] text-xs sm:text-sm font-medium hover:bg-[#3B1A0B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Book Appointment
                    </button>
                    <p className="text-[11px] text-[#6E4B3A]">
                      Static frontend inquiry validation · Call clinic desk for slot confirmation.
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
