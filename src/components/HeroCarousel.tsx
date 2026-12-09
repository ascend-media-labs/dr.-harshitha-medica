import { useEffect, useRef, useState } from 'react';
import { Award, MapPin } from 'lucide-react';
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


const STATS = [
  { kicker: 'University rank', prefix: 'Top', value: 3, ring: 0.9, label: 'MBBS finals, D.\u00A0Y.\u00A0Patil' },
  { kicker: 'All India rank', prefix: 'No.', value: 2, ring: 0.95, label: 'ICOG endoscopy, 2025' },
  { kicker: 'Languages', prefix: '', value: 4, ring: 1, label: 'English, Telugu, Hindi, Marathi' },
];

const MEDALLIONS = [
  {
    src: '/assets/hero_laparoscopy_line.png',
    className: 'left-[-5%] top-[16%] h-14 w-14 p-2 sm:h-24 sm:w-24 sm:p-3',
    dy: -10,
    delay: 0,
  },
  {
    src: '/assets/hero_maternal_line.png',
    className: 'right-[-5%] top-[6%] h-16 w-16 p-2 sm:right-[-8%] sm:h-28 sm:w-28 sm:p-3',
    dy: 12,
    delay: 0.8,
  },
  {
    src: '/assets/hero_uterus_line.png',
    className: 'right-[-4%] bottom-[34%] h-12 w-12 p-2 sm:bottom-[30%] sm:h-20 sm:w-20 sm:p-3',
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

  // The scroll fade/drift only suits the side-by-side desktop layout. On phones the
  // copy sits below the photo, so fading it would leave the stats looking dull.
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        id="home"
        aria-label="Dr. P. Harshitha — OBGYN & Laparoscopic Surgeon"
        className="relative -mt-[84px] overflow-hidden bg-cream pt-[84px]"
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
              stroke="#DED5C9"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2.6, ease: EASE, delay: 0.4 }}
            />
            <motion.path
              d="M-50 700 C 300 600, 520 820, 800 690 S 1260 540, 1500 640"
              stroke="#7A6457"
              strokeOpacity="0.25"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, ease: EASE, delay: 0.7 }}
            />
          </svg>
        </div>

        <div className="relative mx-auto grid w-full max-w-[1280px] xl:max-w-[1440px] xl:px-12 2xl:max-w-[1600px] grid-cols-1 items-center gap-8 px-5 pb-8 pt-6 sm:px-8 sm:pt-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-6 lg:pt-2">
          {/* Copy */}
          <motion.div style={isDesktop ? { y: copyY, opacity: copyOpacity } : undefined} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            >
              <Eyebrow>OBGYN &amp; Laparoscopic Surgeon · Hyderabad</Eyebrow>
            </motion.div>

            <h1 className="mt-4 whitespace-nowrap font-serif text-[8.2vw] font-normal leading-[1.08] sm:text-[clamp(2.25rem,3.9vw,3.6rem)] tracking-[-0.02em] text-cocoa">
              <AnimatedWords text="Care that feels like" immediate delay={0.35} />{' '}
              <span className="relative inline-block">
                <AnimatedWords
                  text="comfort."
                  immediate
                  delay={0.65}
                  wordClassName="italic text-gradient-clay pr-2"
                />
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-taupe sm:text-lg"
            >
              Gentle, honest care for your pregnancy, your periods and every stage in between, from
              a doctor you can talk to openly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.05, ease: EASE }}
              className="mt-5 flex items-start gap-4 border-l-2 border-gold/70 pl-5"
            >
              <div>
                <p className="text-sm font-medium text-cocoa sm:text-base">
                  Dr. P. Harshitha{' '}
                  <span className="font-normal text-taupe">· MBBS, MS (OBG), FMAS</span>
                </p>
                <p className="mt-0.5 font-serif text-lg italic text-clay sm:text-xl">
                  &ldquo;Every woman, heard and honestly cared for.&rdquo;
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Magnetic>
                <a href="#contact" className={`${buttonClass('primary', 'md')} w-full sm:w-auto`}>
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

            {/* Stats: maroon-and-gold medallion cards (reference design), animated */}
            <motion.dl
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.3, ease: EASE }}
              className="mt-6 grid max-w-2xl grid-cols-3 gap-2.5 sm:gap-3"
            >
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="group relative flex flex-col items-center gap-2 rounded-2xl border border-[#E7CFA0]/70 bg-gradient-to-b from-white to-[#FBF8F4] px-2 py-3 text-center shadow-[0_14px_30px_-18px_rgba(110,60,20,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_40px_-20px_rgba(110,60,20,0.55)] sm:flex-row sm:gap-3 sm:px-3 sm:text-left"
                >
                  {/* Medallion */}
                  <motion.dd
                    initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 220, damping: 14, delay: 1.45 + i * 0.18 }}
                    className="relative grid h-12 w-12 shrink-0 place-items-center sm:h-14 sm:w-14"
                  >
                    {/* gold ring (static base + drawn highlight) */}
                    <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_200deg,#F6DC8F,#C08A2E,#F9E7AE,#B07A22,#F6DC8F)] shadow-[0_6px_14px_-4px_rgba(46,20,8,0.55)]" />
                    <span className="absolute inset-[3px] overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_28%,#7E4329_0%,#542713_48%,#2E1408_100%)] shadow-[inset_0_2px_6px_rgba(255,255,255,0.18),inset_0_-4px_8px_rgba(0,0,0,0.35)]">
                      {/* sheen sweep on hover */}
                      <span className="absolute -inset-y-2 -left-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-[var(--ease-premium)] group-hover:translate-x-[300%]" />
                    </span>
                    <svg viewBox="0 0 56 56" aria-hidden="true" className="absolute inset-0 h-full w-full -rotate-90">
                      <motion.circle
                        cx="28"
                        cy="28"
                        r="26.5"
                        fill="none"
                        stroke="#FFF3CC"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0.9 }}
                        animate={{ pathLength: 1, opacity: 0.55 }}
                        transition={{ duration: 1.4, delay: 1.6 + i * 0.18, ease: EASE }}
                      />
                    </svg>
                    <span className="relative flex items-baseline font-serif leading-none text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">
                      {stat.prefix && (
                        <span className="mr-0.5 text-[10px] italic sm:text-[11px]">{stat.prefix}</span>
                      )}
                      <span className="text-[1.45rem] font-medium sm:text-[1.6rem]">
                        <CountUp to={stat.value} />
                      </span>
                    </span>
                  </motion.dd>

                  {/* gold divider */}
                  <span
                    aria-hidden="true"
                    className="hidden h-9 w-px shrink-0 bg-gradient-to-b from-transparent via-[#C9A24A] to-transparent sm:block"
                  />

                  <div className="min-w-0">
                    <dt className="text-[9px] font-medium uppercase leading-tight tracking-[0.14em] text-cocoa sm:text-[10px]">
                      {stat.kicker}
                    </dt>
                    <p className="mt-1 hidden text-left text-xs leading-snug text-cocoa sm:block [text-align:left]">{stat.label}</p>
                  </div>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* Portrait */}
          <div className="relative order-first mx-auto w-full max-w-[330px] sm:max-w-[420px] lg:order-none lg:col-span-5 lg:mr-0 lg:ml-auto lg:max-w-[min(470px,calc((100svh-150px)*0.8))] lg:-translate-x-4 xl:-translate-x-8">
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
                    stroke="#B9AC9C"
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
                  className={`absolute block rounded-full border border-white/80 bg-cream/80 shadow-[0_18px_40px_-14px_rgba(84,39,19,0.4)] backdrop-blur-md ${m.className}`}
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
                  <span className="block text-sm font-medium text-cocoa">FMAS · Keyhole Surgery</span>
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
                  <span className="block text-sm font-medium text-cocoa">
                    {CLINIC_CONTACT.addressLine1}
                  </span>
                </span>
              </motion.div>
            </motion.div>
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
          <p className="font-serif text-2xl font-medium tabular-nums text-cocoa">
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
          className={`${buttonClass('primary', 'md')}`}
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
