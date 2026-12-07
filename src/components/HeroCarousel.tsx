import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_CONTACT } from '../data/clinicData';
import Modal from './Modal';

const TRUST_HIGHLIGHTS = [
  'MBBS, MS (OBG), FMAS',
  'Pregnancy Care Through All Nine Months',
  'Normal Delivery & VBAC',
  'Endometriosis & Fibroid Care',
  'Minimally Invasive Laparoscopic Surgery',
  'English, Telugu, Hindi & Marathi',
];

export default function HeroCarousel() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  return (
    <>
      <section
        id="home"
        aria-label="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon"
        className="relative w-full lg:h-[calc(100svh-84px)] lg:min-h-[480px] flex flex-col justify-between bg-[#FAF6EF] border-b border-[#D8AE88]/55 overflow-hidden"
      >
        {/* Animated OBGYN & Laparoscopic Background Layer */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Soft Ambient Glows */}
          <motion.div
            animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-[#EADCC8]/75 blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.05, 0.95, 1.05], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-16 right-[8%] w-[440px] h-[440px] rounded-full bg-[#D8AE88]/35 blur-3xl"
          />

          {/* Large Soft Warm Aura Arcs Behind Portrait (centered on mobile/tablet, right-aligned on desktop) */}
          <svg
            viewBox="0 0 1440 600"
            preserveAspectRatio="xMidYMid slice"
            className="block lg:hidden absolute inset-x-0 bottom-12 h-[340px] w-full pointer-events-none opacity-85"
            fill="none"
          >
            <circle cx="720" cy="310" r="220" stroke="#D8AE88" strokeOpacity="0.34" strokeWidth="1.2" />
            <circle cx="720" cy="310" r="165" stroke="#D8AE88" strokeOpacity="0.24" strokeWidth="1" />
            <circle cx="720" cy="310" r="280" stroke="#D8AE88" strokeOpacity="0.18" strokeWidth="1" />
          </svg>
          <svg
            viewBox="0 0 1440 600"
            preserveAspectRatio="xMidYMid slice"
            className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
          >
            {/* Sweeping large circular arc behind doctor */}
            <circle cx="1090" cy="310" r="245" stroke="#D8AE88" strokeOpacity="0.32" strokeWidth="1.2" />
            <circle cx="1090" cy="310" r="185" stroke="#D8AE88" strokeOpacity="0.22" strokeWidth="1" />
            <circle cx="1090" cy="310" r="310" stroke="#D8AE88" strokeOpacity="0.18" strokeWidth="1" />
          </svg>

          {/* Animated Flowing OBGYN Silk Ribbons — Full Width Behind Portrait on Mobile/Tablet, Fading In After Text on Desktop */}
          <div
            className="block lg:hidden absolute left-0 right-0 bottom-28 h-28 pointer-events-none"
          >
            <svg viewBox="0 0 800 140" preserveAspectRatio="none" className="w-full h-full" fill="none">
              <motion.path
                d="M 0 74 C 180 42, 320 106, 480 68 C 620 36, 720 88, 800 62"
                stroke="#D8AE88"
                strokeOpacity="0.48"
                strokeWidth="1.35"
                animate={{
                  d: [
                    'M 0 74 C 180 42, 320 106, 480 68 C 620 36, 720 88, 800 62',
                    'M 0 68 C 180 98, 320 44, 480 76 C 620 102, 720 48, 800 72',
                    'M 0 74 C 180 42, 320 106, 480 68 C 620 36, 720 88, 800 62',
                  ],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              />
              <path
                d="M 0 80 C 190 108, 360 44, 520 76 C 660 102, 740 48, 800 70"
                stroke="#C99A78"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <motion.path
                d="M 0 80 C 190 108, 360 44, 520 76 C 660 102, 740 48, 800 70"
                stroke="#B4654A"
                strokeOpacity="0.5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="140 660"
                animate={{ strokeDashoffset: [800, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>
          <div
            className="hidden lg:block absolute left-0 right-0 top-[53%] -translate-y-1/2 h-48 pointer-events-none lg:[mask-image:linear-gradient(to_right,transparent_0%,transparent_34%,rgba(0,0,0,0.45)_45%,black_56%,black_100%)]"
          >
            <svg
              viewBox="0 0 1440 200"
              preserveAspectRatio="none"
              className="w-full h-full"
              fill="none"
            >
              <defs>
                <linearGradient id="silkRibbonPrimary" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#D8AE88" stopOpacity="0" />
                  <stop offset="38%" stopColor="#C99A78" stopOpacity="0.55" />
                  <stop offset="70%" stopColor="#B4654A" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#C99A78" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="silkRibbonSecondary" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#EADCC8" stopOpacity="0" />
                  <stop offset="40%" stopColor="#D8AE88" stopOpacity="0.42" />
                  <stop offset="75%" stopColor="#D8AE88" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#EADCC8" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              {/* Soft ambient upper silk curve */}
              <motion.path
                d="M 460 112 C 640 72, 780 146, 980 102 C 1150 64, 1300 118, 1440 92"
                stroke="url(#silkRibbonSecondary)"
                strokeWidth="1.4"
                strokeLinecap="round"
                animate={{
                  d: [
                    'M 460 112 C 640 72, 780 146, 980 102 C 1150 64, 1300 118, 1440 92',
                    'M 460 106 C 640 138, 780 76, 980 110 C 1150 138, 1300 76, 1440 102',
                    'M 460 112 C 640 72, 780 146, 980 102 C 1150 64, 1300 118, 1440 92',
                  ],
                }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Primary graceful silk wave */}
              <motion.path
                d="M 420 118 C 610 152, 790 76, 990 114 C 1170 148, 1310 74, 1440 104"
                stroke="url(#silkRibbonPrimary)"
                strokeWidth="1.75"
                strokeLinecap="round"
                animate={{
                  d: [
                    'M 420 118 C 610 152, 790 76, 990 114 C 1170 148, 1310 74, 1440 104',
                    'M 420 122 C 610 88, 790 142, 990 106 C 1170 76, 1310 132, 1440 98',
                    'M 420 118 C 610 152, 790 76, 990 114 C 1170 148, 1310 74, 1440 104',
                  ],
                }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Subtle animated terracotta shimmer sweep along the wave */}
              <motion.path
                d="M 420 118 C 610 152, 790 76, 990 114 C 1170 148, 1310 74, 1440 104"
                stroke="#B4654A"
                strokeOpacity="0.48"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="200 1100"
                animate={{ strokeDashoffset: [1300, 0] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
              />
            </svg>
          </div>

          {/* Medallion 1 (Left-Center): Laparoscopic Surgery Editorial Illustration */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex absolute left-[4%] sm:left-[10%] lg:left-[50%] xl:left-[51.5%] bottom-[170px] sm:bottom-[210px] lg:bottom-auto lg:top-[37%] lg:-translate-y-1/2 w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 xl:w-28 xl:h-28 rounded-full bg-gradient-to-br from-[#FBF5EC]/90 to-[#F3E2CE]/65 border border-[#D8AE88]/40 items-center justify-center shadow-[0_10px_28px_rgba(180,101,74,0.08)] p-2.5 sm:p-3.5 lg:p-4"
          >
            <img
              src="/assets/hero_laparoscopy_line.png"
              alt=""
              className="w-full h-full object-contain opacity-85 mix-blend-multiply select-none"
            />
          </motion.div>

          {/* Medallion 2 (Center-Right, beside Doctor): Pregnant Mother Editorial Illustration */}
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="flex absolute left-[18%] sm:left-[24%] lg:left-[58.5%] xl:left-[59.5%] bottom-[100px] sm:bottom-[135px] lg:bottom-auto lg:top-[39%] lg:-translate-y-1/2 w-20 h-20 sm:w-28 sm:h-28 lg:w-36 lg:h-36 xl:w-44 xl:h-44 rounded-full bg-gradient-to-br from-[#FBF5EC]/85 to-[#F3E1CA]/70 border border-[#D8AE88]/45 items-center justify-center shadow-[0_12px_34px_rgba(180,101,74,0.09)] p-3 sm:p-4 xl:p-5"
          >
            <img
              src="/assets/hero_maternal_line.png"
              alt=""
              className="w-full h-full object-contain opacity-90 mix-blend-multiply select-none"
            />
          </motion.div>

          {/* Medallion 3 (Far Right, beside Doctor): Female Reproductive / Uterus Editorial Illustration */}
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            className="flex absolute right-[4%] sm:right-[10%] lg:right-[3.5%] bottom-[135px] sm:bottom-[170px] lg:bottom-auto lg:top-[38%] lg:-translate-y-1/2 w-16 h-16 sm:w-22 sm:h-22 lg:w-28 lg:h-28 xl:w-32 xl:h-32 rounded-full bg-gradient-to-br from-[#FBF5EC]/90 to-[#F3E2CE]/65 border border-[#D8AE88]/40 items-center justify-center shadow-[0_10px_28px_rgba(180,101,74,0.08)] p-3 sm:p-4 lg:p-5"
          >
            <img
              src="/assets/hero_uterus_line.png"
              alt=""
              className="w-full h-full object-contain opacity-85 mix-blend-multiply select-none"
            />
          </motion.div>
        </div>

        {/* Main Hero Split: Left Copy + Right Transparent Cutout Portrait */}
        <div className="relative z-10 w-full flex-1 min-h-0 flex items-center px-5 sm:px-8 lg:px-10 xl:px-12 pt-4 sm:pt-5 lg:pt-4">
          <div className="w-full h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
            {/* Left Column: Editorial Copy, Doctor Lockup & CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-7 flex flex-col justify-center pb-4 sm:pb-5 lg:pb-6"
            >
              <div className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2.5">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
                <span>OBGYN &amp; Laparoscopic Surgeon · Hyderabad</span>
              </div>

              <h1 className="font-serif text-[clamp(2.25rem,4vw,4rem)] font-normal text-[#5E3B2E] leading-[1.05] tracking-[-0.015em] mb-2.5">
                Care that feels like
                <br />
                <span className="italic font-normal text-[#B4654A]">comfort.</span>
              </h1>

              <p className="text-sm sm:text-base text-[#5E3B2E]/85 leading-[1.55] max-w-2xl mb-3">
                Gentle, honest care for your pregnancy, your periods and every stage in
                between, from a doctor you can talk to openly.
              </p>

              {/* Doctor Identity & Tagline Lockup */}
              <div className="mb-4 pl-3.5 border-l-2 border-[#B4654A] space-y-0.5">
                <p className="text-sm sm:text-base font-medium text-[#5E3B2E]">
                  Dr. P. Harshitha ·{' '}
                  <span className="font-normal text-[#5E3B2E]/80">
                    MBBS, MS (OBG), FMAS
                  </span>
                </p>
                <p className="font-serif italic text-lg sm:text-xl text-[#B4654A]">
                  &ldquo;Every woman, heard and honestly cared for.&rdquo;
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 rounded-full bg-gradient-to-r from-[#B4654A] to-[#9E533A] text-[#FAF6EF] text-sm font-medium shadow-[0_6px_18px_rgba(180,101,74,0.28)] hover:from-[#9E533A] hover:to-[#88442E] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
                >
                  <span>Book an appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setWhatsAppOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-white/90 border border-[#D8AE88] text-[#5E3B2E] text-sm font-medium shadow-sm hover:bg-white hover:border-[#25D366] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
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
            </motion.div>

            {/* Right Column: Transparent PNG Doctor Cutout Anchored to Bottom */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
              className="lg:col-span-5 h-full min-h-0 flex justify-center lg:justify-center lg:-translate-x-4 xl:-translate-x-8 items-end self-end"
            >
              <img
                src="/assets/doctor_hero_cutout.png"
                alt="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon, MBBS, MS (OBG), FMAS"
                className="w-auto max-h-[300px] sm:max-h-[360px] lg:max-h-[min(430px,calc(100svh-165px))] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(94,59,46,0.16)] select-none block"
              />
            </motion.div>
          </div>
        </div>

        {/* Sleek Auto-Scrolling Trust-Highlight Strip Along Bottom Edge Inside Hero */}
        <div className="relative z-20 shrink-0 w-full h-14 sm:h-16 flex items-center bg-[#FAF6EF]/75 backdrop-blur-xl border-t border-[#D8AE88]/70 shadow-[0_-4px_20px_rgba(94,59,46,0.06)] overflow-hidden group">
          {/* Subtle Left & Right Edge Blur Fade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-[#FAF6EF]/95 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-[#FAF6EF]/95 to-transparent"
          />

          <div className="w-full flex items-center">
            <div className="animate-hero-marquee items-center text-sm sm:text-[15px] leading-normal font-medium text-[#5E3B2E]">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 shrink-0">
                  {TRUST_HIGHLIGHTS.map((item) => (
                    <div key={`${dup}-${item}`} className="flex items-center gap-2.5 whitespace-nowrap py-1">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[#B4654A] shrink-0"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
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
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full bg-[#B4654A] text-[#FAF6EF] text-sm font-medium hover:bg-[#9E533A] transition-colors"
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
