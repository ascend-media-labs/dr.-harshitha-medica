import { useState, type ReactNode } from 'react';
import { ArrowUp, ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  CLINIC_CONTACT,
  LOGO_PATH,
  SERVICE_CATEGORIES,
} from '../data/clinicData';

export default function Footer() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const quickLinks = [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Book', href: '#contact' },
  ];

  const socialItems: Array<{
    id: string;
    label: string;
    notice: string;
    icon: ReactNode;
  }> = [
    {
      id: 'instagram',
      label: 'Instagram profile placeholder',
      notice:
        'Instagram profile placeholder — connect the clinic’s verified handle when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <defs>
            <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FD5949" />
              <stop offset="50%" stopColor="#D6249F" />
              <stop offset="100%" stopColor="#285AEB" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
          <circle
            cx="12"
            cy="12"
            r="4.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <circle cx="17.2" cy="6.8" r="1.15" fill="#FFFFFF" />
          <rect
            x="3.8"
            y="3.8"
            width="16.4"
            height="16.4"
            rx="4.5"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="1.6"
          />
        </svg>
      ),
    },
    {
      id: 'facebook',
      label: 'Facebook page placeholder',
      notice:
        'Facebook page placeholder — connect the clinic’s official Facebook page URL when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path
            d="M15.1 12.7l.4-2.6h-2.5V8.4c0-.7.3-1.4 1.4-1.4h1.1V4.8s-1-.2-2-.2c-2 0-3.3 1.2-3.3 3.4v2H8v2.6h2.2v6.3h2.8v-6.3h2.1z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'youtube',
      label: 'YouTube channel placeholder',
      notice:
        'YouTube channel placeholder — connect Dr. Harshitha’s patient education channel when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-8 h-7" aria-hidden="true">
          <path
            d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.7 12 4.7 12 4.7s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2C1 8.9 1 12 1 12s0 3.1.5 4.8a2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8z"
            fill="#FF0000"
          />
          <path d="M9.8 15.1V8.9l5.6 3.1-5.6 3.1z" fill="#FFFFFF" />
        </svg>
      ),
    },
    {
      id: 'linkedin',
      label: 'LinkedIn profile placeholder',
      notice:
        'LinkedIn profile placeholder — connect Dr. Harshitha’s verified profile URL when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
          <path
            d="M7.1 9.8H4.6v8.6h2.5V9.8zm-1.2-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9zM19.4 13.7c0-2.5-1.3-3.9-3.3-3.9-1.5 0-2.2.8-2.6 1.4v-1.2H11v8.4h2.5v-4.7c0-1.2.2-2.4 1.7-2.4s1.5 1.4 1.5 2.5v4.6h2.7v-4.7z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'x',
      label: 'X (Twitter) profile placeholder',
      notice:
        'X (Twitter) profile placeholder — connect the clinic’s verified handle when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <rect width="24" height="24" rx="6" fill="#0F1419" />
          <path
            d="M16.99 5.5h2.31l-5.05 5.77 5.94 7.85h-4.65l-3.64-4.76-4.17 4.76H5.42l5.4-6.17L5.12 5.5h4.77l3.29 4.35zm-.81 12.24h1.28L9.19 6.81H7.82z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp clinic inquiry placeholder',
      notice:
        'WhatsApp inquiry placeholder — connect the clinic’s verified WhatsApp Business number when ready.',
      icon: (
        <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <circle cx="12" cy="12" r="11" fill="#25D366" />
          <path
            d="M17.1 14.3c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"
            fill="#FFFFFF"
          />
        </svg>
      ),
    },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-b from-[#4A2210] via-[#542713] to-[#3B1A0B] text-[#FDFBF2] border-t border-[#EFE8D8]/20">
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-5 sm:py-6">
        {/* Top Editorial Appointment Banner */}
        <div className="mb-5 sm:mb-6 rounded-2xl bg-[#FDFBF2]/[0.07] border border-[#FDFBF2]/15 px-5 py-4 sm:px-7 sm:py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 backdrop-blur-sm">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#EFE8D8]/85">
              Compassionate Care · Unhurried Consultations
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white mt-0.5">
              Schedule a Private Consultation with Dr. Harshitha
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#FDFBF2] text-[#542713] text-xs sm:text-sm font-semibold shadow-sm hover:bg-white transition-colors"
            >
              <span>Book an appointment</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full border border-[#FDFBF2]/25 text-[#FDFBF2] text-xs sm:text-sm font-medium hover:bg-[#FDFBF2]/10 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Main 4-Column Footer Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-7 lg:gap-8">
          {/* Brand & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              className="inline-block bg-[#FDFBF2] rounded-xl px-4 py-2.5 shadow-md hover:bg-white transition-colors"
              aria-label="Dr. Harshitha Medical Home"
            >
              <img
                src={LOGO_PATH}
                alt="Dr. Harshitha — Gynaecologist & Laparoscopic Surgeon"
                className="h-12 sm:h-14 w-auto object-contain block"
              />
            </a>

            <div className="space-y-1.5 text-xs sm:text-sm text-[#EFE8D8]/90 leading-relaxed max-w-md">
              <p className="font-medium text-white">
                Dr. P. Harshitha &middot; MBBS, MS (OBG), FMAS &middot; Obstetrician &amp;
                Gynaecologist, Laparoscopic &amp; Hysteroscopic Surgeon
              </p>
              <p className="text-xs text-[#EFE8D8]/80 tabular-nums">
                Telangana State Medical Council Reg. No. TSMC/FMR/32523
              </p>
            </div>

            <div className="pt-1">
              <p className="text-[11px] font-medium tracking-wider uppercase text-[#EFE8D8]/70 mb-2.5">
                Connect With Us
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {socialItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSocialNotice(item.notice)}
                    aria-label={item.label}
                    className="inline-flex items-center justify-center p-1 hover:scale-110 transition-transform duration-200 cursor-pointer"
                  >
                    {item.icon}
                  </button>
                ))}
              </div>
              {socialNotice && (
                <p className="mt-2.5 text-xs text-[#EFE8D8]/90">{socialNotice}</p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-white mb-3.5 pb-2 border-b border-[#FDFBF2]/12">
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EFE8D8]/80">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white hover:translate-x-0.5 transition-all duration-150 inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Services (4 Main Speciality Categories) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white mb-3.5 pb-2 border-b border-[#FDFBF2]/12">
              Clinical Services
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm text-[#EFE8D8]/80">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#category/${category.id}`}
                    className="hover:text-white hover:translate-x-0.5 transition-all duration-150 inline-block py-0.5"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinic Info & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-white mb-3.5 pb-2 border-b border-[#FDFBF2]/12">
              Consulting &amp; Hours
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#EFE8D8]/85">
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#FDFBF2]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#EFE8D8]" />
                </span>
                <span className="leading-snug">
                  Consulting at {CLINIC_CONTACT.addressLine1}, {CLINIC_CONTACT.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#FDFBF2]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#EFE8D8]" />
                </span>
                <a
                  href={CLINIC_CONTACT.telHref}
                  className="tabular-nums leading-snug hover:text-white transition-colors"
                >
                  Appointments: {CLINIC_CONTACT.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#FDFBF2]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-[#EFE8D8]" />
                </span>
                <span className="leading-snug text-[#EFE8D8]/75">
                  Email: {CLINIC_CONTACT.email}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#FDFBF2]/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-3.5 h-3.5 text-[#EFE8D8]" />
                </span>
                <span className="leading-snug">{CLINIC_CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer Bar */}
        <div className="mt-5 pt-4 border-t border-[#FDFBF2]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#EFE8D8]/75">
          <p>&copy; 2026 Dr. Harshitha. All rights reserved.</p>
          <p>
            Medical disclaimer: Information on this website is for patient education only and does
            not replace an in-person medical consultation.
          </p>
        </div>
      </div>
    </footer>
  );
}
