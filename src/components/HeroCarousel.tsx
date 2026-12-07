import { useState } from 'react';
import {
  ArrowRight,
  Award,
  HeartHandshake,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_CONTACT, DOCTOR_PROFILE } from '../data/clinicData';
import Modal from './Modal';

const TRUST_HIGHLIGHTS = [
  {
    icon: Award,
    title: 'MBBS, MS (OBG), FMAS',
    subtitle: 'Qualified OBGYN & Laparoscopic Surgeon',
  },
  {
    icon: HeartHandshake,
    title: 'Unhurried Consultations',
    subtitle: 'Private, judgement-free listening',
  },
  {
    icon: ShieldCheck,
    title: 'Medicines First Approach',
    subtitle: 'Keyhole surgery only when needed',
  },
  {
    icon: MapPin,
    title: 'Hyderabad Care',
    subtitle: 'Every woman, heard and cared for',
  },
];

export default function HeroCarousel() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  return (
    <>
      <section
        id="home"
        aria-label="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon"
        className="relative w-full bg-[#FAF6EF] border-b border-[#D8AE88]/55 overflow-hidden"
      >
        {/* Subtle Architectural Clinic Photo Texture + Warm Atmospheric Gradient */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            src="/src/assets/images/hero_clinic_interior_1796454543091.jpg"
            alt=""
            className="w-full h-full object-cover object-center opacity-[0.14]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF6EF] via-[#FAF6EF]/90 to-[#EADCC8]/75" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FAF6EF]/70 via-transparent to-[#EADCC8]/45" />
          {/* Soft Ambient Glow Orbs */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#EADCC8]/70 blur-3xl" />
          <div className="absolute -bottom-24 right-1/4 w-96 h-96 rounded-full bg-[#D8AE88]/35 blur-3xl" />
          {/* Subtle Architectural Inset Frame */}
          <div className="hidden sm:block absolute inset-3 lg:inset-4 rounded-2xl border border-[#D8AE88]/45" />
          {/* Delicate Botanical Background Accent */}
          <svg
            viewBox="0 0 200 180"
            className="hidden lg:block absolute top-4 right-4 w-56 h-52 text-[#B4654A]/[0.09]"
            fill="none"
          >
            <path
              d="M196 8C152 26 116 54 84 96M146 32C142 14 152 4 170 4C164 18 156 28 146 32ZM118 54C108 36 116 18 134 14C134 32 128 44 118 54ZM156 50C174 42 190 50 194 64C176 68 164 62 156 50ZM102 74C84 68 70 74 66 88C84 92 94 86 102 74ZM130 78C148 74 162 84 164 98C146 100 136 92 130 78Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Main Hero Split */}
        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-10 xl:px-12 py-6 sm:py-8 lg:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            {/* Left Column: Editorial Copy, Doctor Lockup & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#F3E5CE]/80 border border-[#C9B393]/70 text-[11px] sm:text-xs font-semibold tracking-wide text-[#542713] mb-3 shadow-xs">
                <span
                  aria-hidden="true"
                  className="w-1.5 h-1.5 rounded-full bg-[#8E4E34]"
                />
                <span>OBGYN &amp; Laparoscopic Surgeon · Hyderabad</span>
              </div>

              <h1 className="font-serif text-[clamp(2.1rem,4.3vw,3.75rem)] font-semibold text-[#3B1A0B] leading-[1.06] tracking-[-0.015em] mb-3">
                Care that feels like{' '}
                <span className="italic font-medium text-[#6E3A24]">comfort.</span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-[#542713]/85 leading-relaxed max-w-2xl mb-4">
                Gentle, honest care for your pregnancy, your periods and every stage in
                between, from a doctor you can talk to openly.
              </p>

              {/* Doctor Identity & Tagline Lockup */}
              <div className="mb-5 pl-3.5 border-l-2 border-[#C9A96E] space-y-0.5">
                <p className="text-sm sm:text-base font-semibold text-[#3B1A0B]">
                  Dr. P. Harshitha ·{' '}
                  <span className="font-medium text-[#6E4B3A]">MBBS, MS (OBG), FMAS</span>
                </p>
                <p className="font-serif italic text-sm sm:text-base text-[#6E4B3A]">
                  &ldquo;Every woman, heard and honestly cared for.&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#3B1A0B] border border-[#C9A96E]/60 text-[#FDFBF2] text-sm font-semibold shadow-[0_6px_18px_rgba(59,26,11,0.20)] hover:bg-[#542713] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Book an appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setWhatsAppOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2 rounded-full bg-gradient-to-r from-white to-[#FAF6EF] border border-[#25D366]/45 text-[#3B1A0B] text-sm font-semibold shadow-[0_6px_18px_rgba(37,211,102,0.14)] hover:border-[#25D366] hover:shadow-[0_10px_24px_rgba(37,211,102,0.22)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="#25D366" />
                    <path
                      d="M17.1 14.3c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"
                      fill="#FFFFFF"
                    />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </button>
              </div>
            </div>

            {/* Right Column: Professional Doctor Photograph */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="rounded-2xl p-2 bg-white/80 border border-[#C9B393]/70 shadow-[0_14px_38px_rgba(84,39,19,0.10)]">
                <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3.6] max-h-[380px] w-full rounded-xl overflow-hidden bg-[#F7F2E4]">
                  <img
                    src={DOCTOR_PROFILE.portraitImage}
                    alt="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon in Hyderabad"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#241007]/55 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-[#FDFBF2]/92 backdrop-blur-md border border-[#C9B393]/60 shadow-sm flex items-center justify-between gap-2">
                    <div>
                      <p className="font-serif text-sm sm:text-base font-semibold text-[#3B1A0B] leading-tight">
                        Dr. P. Harshitha
                      </p>
                      <p className="text-[11px] text-[#6E4B3A] leading-tight mt-0.5">
                        MBBS, MS (OBG), FMAS · Hyderabad
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#3B1A0B] text-[#FDFBF2] text-[10px] font-semibold uppercase tracking-wider shrink-0">
                      OBGYN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Trust-Highlight Strip Below Hero */}
        <div className="relative z-10 w-full bg-gradient-to-r from-[#4A2210] via-[#542713] to-[#3B1A0B] border-t border-[#C9A96E]/35 text-[#FDFBF2]">
          <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-12 py-3.5 sm:py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {TRUST_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl bg-[#FDFBF2]/[0.06] border border-[#FDFBF2]/10"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#FDFBF2]/12 border border-[#C9A96E]/35 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#EFE8D8]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-semibold text-white leading-snug truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#EFE8D8]/80 leading-snug truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Quick Inquiry Modal */}
      <Modal
        isOpen={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        subtitle="Direct Clinic Messaging"
        title="Chat on WhatsApp"
      >
        <div className="space-y-4 text-sm sm:text-base text-[#542713]/90 leading-relaxed">
          <p>
            Reach Dr. P. Harshitha&apos;s clinic desk on WhatsApp for appointment inquiries,
            consultation hours, or directions.
          </p>
          <div className="p-4 rounded-lg bg-white border border-[#542713]/12 space-y-1.5">
            <p className="text-xs font-medium uppercase tracking-wider text-[#6E4B3A]">
              Clinic WhatsApp Number
            </p>
            <p className="text-base font-semibold text-[#542713] tabular-nums">
              {CLINIC_CONTACT.whatsappNumber}
            </p>
            <p className="text-xs text-[#6E4B3A]">{CLINIC_CONTACT.hours}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#contact"
              onClick={() => setWhatsAppOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#3B1A0B] text-[#FDFBF2] text-sm font-medium hover:bg-[#542713] transition-colors"
            >
              Book an appointment
            </a>
            <button
              type="button"
              onClick={() => setWhatsAppOpen(false)}
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-[#542713]/20 text-[#542713] text-sm font-medium hover:bg-white transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
