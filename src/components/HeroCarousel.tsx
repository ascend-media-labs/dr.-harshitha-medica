import { useRef, useState } from 'react';
import { Award, MapPin, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { CLINIC_CONTACT } from '../data/clinicData';
import Modal from './Modal';
import {
  AnimatedWords,
  ButtonArrow,
  CountUp,
  EASE,
  Eyebrow,
  Magnetic,
  SoftBlob,
  WhatsAppGlyph,
  buttonClass,
} from './ui';

const TRUST_HIGHLIGHTS = [
  'MBBS, MS (OBG), FMAS',
  'Pregnancy Care Through All Nine Months',
  'Normal Delivery & VBAC',
  'Endometriosis & Fibroid Care',
  'Minimally Invasive Laparoscopic Surgery',
  'English, Telugu, Hindi & Marathi',
];

const STATS = [
  { prefix: 'Top ', value: 3, suffix: '', label: 'MBBS university finals rank' },
  { prefix: 'AIR ', value: 2, suffix: '', label: 'ICOG endoscopy course' },
  { prefix: '', value: 4, suffix: '', label: 'Languages spoken' },
];

const MEDALLIONS = [
  {
    src: '/assets/hero_laparoscopy_line.png',
    className: 'left-[-6%] top-[18%] h-20 w-20 sm:h-24 sm:w-24',
    dy: -10,
    delay: 0,
  },
  {
    src: '/assets/hero_maternal_line.png',
    className: 'right-[-8%] top-[8%] h-24 w-24 sm:h-28 sm:w-28',
    dy: 12,
    delay: 0.8,
  },
  {
    src: '/assets/hero_uterus_line.png',
    className: 'right-[-4%] bottom-[30%] h-16 w-16 sm:h-20 sm:w-20',
    dy: -8,
    delay: 1.4,
  },
];

export default function HeroCarousel() {
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  return (
    <>
      <section
        ref={sectionRef}
        id="home"
        aria-label="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon"
        className="grain relative -mt-[84px] overflow-hidden bg-gradient-to-b from-cream via-cream to-sand pt-[84px]"
      >
        {/* Ambient background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SoftBlob className="-left-40 -top-32 h-[520px] w-[520px] opacity-70" color="bg-blush" />
          <SoftBlob
            className="right-[-10%] top-[20%] h-[560px] w-[560px] opacity-45"
            color="bg-tan/60"
            duration={18}
          />
          <svg
            className="absolute inset-0 h-full w-full opacity-[0.5]"
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <motion.path
              d="M-50 640 C 260 520, 480 760, 760 620 S 1240 460, 1500 560"
              stroke="#D8AE88"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.6, ease: EASE, delay: 0.4 }}
            />
            <motion.path
              d="M-50 700 C 300 600, 520 820, 800 690 S 1260 540, 1500 640"
              stroke="#B4654A"
              strokeOpacity="0.25"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, ease: EASE, delay: 0.7 }}
            />
          </svg>
        </div>

        <div className="relative mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 px-5 pb-10 pt-6 sm:px-8 sm:pt-8 lg:min-h-[calc(100svh-84px-64px)] lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-12 lg:pt-6">
          {/* Copy */}
          <motion.div style={{ y: copyY, opacity: copyOpacity }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            >
              <Eyebrow>OBGYN &amp; Laparoscopic Surgeon · Hyderabad</Eyebrow>
            </motion.div>

            <h1 className="mt-6 whitespace-nowrap font-serif text-[8.2vw] font-normal leading-[1.08] sm:text-[clamp(2.25rem,3.9vw,3.6rem)] tracking-[-0.02em] text-cocoa">
              <AnimatedWords text="Care that feels like" immediate delay={0.35} />{' '}
              <span className="relative inline-block">
                <AnimatedWords
                  text="comfort."
                  immediate
                  delay={0.65}
                  wordClassName="italic text-gradient-clay pr-2"
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full sm:h-4"
                  fill="none"
                >
                  <motion.path
                    d="M4 16 C 70 4, 150 22, 296 8"
                    stroke="#C9A96E"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 1.2, ease: EASE }}
                  />
                </svg>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
              className="mt-7 max-w-xl text-lg leading-relaxed text-taupe sm:text-xl"
            >
              Gentle, honest care for your pregnancy, your periods and every stage in between, from
              a doctor you can talk to openly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
              className="mt-7 flex items-start gap-4 border-l-2 border-gold/70 pl-5"
            >
              <div>
                <p className="text-sm font-medium text-cocoa sm:text-base">
                  Dr. P. Harshitha{' '}
                  <span className="font-normal text-taupe">· MBBS, MS (OBG), FMAS</span>
                </p>
                <p className="mt-1 font-serif text-xl italic text-clay sm:text-2xl">
                  &ldquo;Every woman, heard and honestly cared for.&rdquo;
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Magnetic>
                <a href="#contact" className={`${buttonClass('primary', 'lg')} w-full sm:w-auto`}>
                  Book an appointment
                  <ButtonArrow />
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={() => setWhatsAppOpen(true)}
                className={`${buttonClass('outline', 'lg')} w-full sm:w-auto`}
              >
                <WhatsAppGlyph />
                Chat on WhatsApp
              </button>
            </motion.div>

            {/* Stats */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-line border-t border-line pt-6"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="px-3 first:pl-0 sm:px-5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-serif text-3xl font-medium text-cocoa sm:text-[2.6rem] leading-none">
                    <CountUp to={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                  </dd>
                  <p
                    aria-hidden="true"
                    className="mt-2 text-[11px] leading-snug text-taupe sm:text-xs"
                  >
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Portrait */}
          <div className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:max-w-[460px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
              className="relative aspect-[4/5]"
            >
              {/* Rotating ring */}
              <motion.div
                aria-hidden="true"
                style={{ rotate: ringRotate }}
                className="absolute -inset-6 sm:-inset-8"
              >
                <svg viewBox="0 0 200 200" className="h-full w-full animate-spin-slow" fill="none">
                  <circle
                    cx="100"
                    cy="100"
                    r="97"
                    stroke="#C9A96E"
                    strokeOpacity="0.55"
                    strokeWidth="0.5"
                    strokeDasharray="2 4"
                  />
                </svg>
              </motion.div>

              {/* Arch */}
              <div className="arch absolute inset-0 overflow-hidden bg-gradient-to-b from-blush via-[#E7CFB4] to-tan shadow-[0_50px_100px_-30px_rgba(84,39,19,0.45)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.55),transparent_60%)]" />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 500"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <circle cx="200" cy="220" r="150" stroke="#fff" strokeOpacity="0.35" />
                  <circle cx="200" cy="220" r="110" stroke="#fff" strokeOpacity="0.25" />
                </svg>
                <motion.img
                  style={{ y: portraitY }}
                  src="/assets/doctor_hero_cutout.png"
                  alt="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon, MBBS, MS (OBG), FMAS"
                  className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom drop-shadow-[0_20px_30px_rgba(84,39,19,0.25)]"
                />
              </div>

              {/* Medallions */}
              {MEDALLIONS.map((m) => (
                <motion.div
                  key={m.src}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1, y: [0, m.dy, 0] }}
                  transition={{
                    opacity: { duration: 0.8, delay: 1 + m.delay * 0.3 },
                    scale: { duration: 0.8, delay: 1 + m.delay * 0.3, ease: EASE },
                    y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: m.delay },
                  }}
                  className={`absolute hidden rounded-full border border-white/80 bg-cream/80 p-3 shadow-[0_18px_40px_-14px_rgba(84,39,19,0.4)] backdrop-blur-md sm:block ${m.className}`}
                >
                  <img src={m.src} alt="" className="h-full w-full object-contain mix-blend-multiply" />
                </motion.div>
              ))}

              {/* Floating credential card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 1.3 },
                  x: { duration: 0.8, delay: 1.3, ease: EASE },
                  y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 },
                }}
                className="absolute -left-3 bottom-[22%] flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-[0_20px_50px_-18px_rgba(84,39,19,0.45)] backdrop-blur-xl sm:-left-10"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-cocoa text-gold">
                  <Award className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                    Fellowship
                  </span>
                  <span className="block text-sm font-semibold text-cocoa">FMAS · Keyhole Surgery</span>
                </span>
              </motion.div>

              {/* Floating location card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0, y: [0, 6, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 1.5 },
                  x: { duration: 0.8, delay: 1.5, ease: EASE },
                  y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2.4 },
                }}
                className="absolute -right-2 bottom-4 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 shadow-[0_20px_50px_-18px_rgba(84,39,19,0.45)] backdrop-blur-xl sm:-right-8"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blush text-clay">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                    Consulting at
                  </span>
                  <span className="block text-sm font-semibold text-cocoa">
                    {CLINIC_CONTACT.addressLine1}
                  </span>
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Marquee strip */}
        <div className="marquee-group relative border-y border-line/80 bg-cocoa py-4 text-cream">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-cocoa to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-cocoa to-transparent sm:w-28"
          />
          <div className="marquee-track">
            {[0, 1].map((dup) => (
              <ul
                key={dup}
                aria-hidden={dup === 1}
                className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
              >
                {TRUST_HIGHLIGHTS.map((item) => (
                  <li
                    key={`${dup}-${item}`}
                    className="flex items-center gap-4 whitespace-nowrap font-serif text-lg italic sm:text-xl"
                  >
                    <Sparkles className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={whatsAppOpen}
        onClose={() => setWhatsAppOpen(false)}
        subtitle="Direct Clinic Messaging"
        title="Chat on WhatsApp"
      >
        <WhatsAppModalBody onClose={() => setWhatsAppOpen(false)} />
      </Modal>
    </>
  );
}

export function WhatsAppModalBody({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-6 text-base leading-relaxed text-taupe">
      <p>
        Reach Dr. P. Harshitha&apos;s clinic desk on WhatsApp for appointment inquiries,
        consultation hours, or directions.
      </p>
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
        <WhatsAppGlyph className="h-12 w-12" />
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-taupe">
            Clinic WhatsApp
          </p>
          <p className="font-serif text-2xl font-semibold tabular-nums text-cocoa">
            {CLINIC_CONTACT.whatsappNumber}
          </p>
          <p className="text-sm text-taupe">{CLINIC_CONTACT.hours}</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={CLINIC_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={`${buttonClass('primary', 'md')} !bg-[#25D366] hover:!bg-[#1EBE5D] !shadow-[0_10px_30px_-10px_rgba(37,211,102,0.7)]`}
        >
          Open WhatsApp
          <ButtonArrow />
        </a>
        <a href="#contact" onClick={onClose} className={buttonClass('outline', 'md')}>
          Book an appointment
        </a>
      </div>
    </div>
  );
}
