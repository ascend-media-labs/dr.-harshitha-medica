import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BriefcaseMedical,
  Heart,
  GraduationCap,
  HeartHandshake,
  Images,
  Languages,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicData';
import {
  AnimatedWords,
  ButtonArrow,
  Container,
  EASE,
  Eyebrow,
  Reveal,
  buttonClass,
  fadeUpChild,
  handleSpotlight,
  staggerParent,
} from './ui';

interface AboutDoctorProps {
  isStandalone?: boolean;
}

const CREDENTIAL_ICONS = [GraduationCap, ShieldCheck, Stethoscope, Languages];

export default function AboutDoctor({ isStandalone = false }: AboutDoctorProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className={`relative overflow-clip bg-cream ${
        isStandalone ? 'pb-10 pt-1 sm:pb-12 sm:pt-2' : 'py-6 sm:py-8 lg:py-10'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blush/50 blur-3xl"
      />
      <Container className="relative">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait */}
          <Reveal x={-30} y={0} className="relative mx-auto w-full max-w-[420px] lg:sticky lg:top-24 lg:col-span-5 lg:max-w-none lg:self-start">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[32px] border border-gold/60"
              />
              <div className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:h-[min(calc(100svh-8rem),600px)] rounded-[32px] bg-sand shadow-[0_40px_80px_-30px_rgba(84,39,19,0.45)]">
                {!imageError ? (
                  <motion.img
                    initial={{ scale: 1.15 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, ease: EASE }}
                    src={DOCTOR_PROFILE.portraitImage}
                    alt={DOCTOR_PROFILE.portraitAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-[center_20%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-taupe">
                    <UserRound className="h-16 w-16" />
                    <span className="text-sm">{DOCTOR_PROFILE.name}</span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-cocoa-deep/60 to-transparent" />
                <p className="absolute inset-x-6 bottom-6 text-sm leading-snug text-cream/90">
                  {DOCTOR_PROFILE.portraitPlaceholderNote}
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
                className="absolute -left-3 top-6 grid h-28 w-28 place-items-center rounded-full bg-cocoa text-center text-cream shadow-[0_20px_40px_-12px_rgba(46,20,8,0.6)] sm:-left-6 sm:h-32 sm:w-32"
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
                  <defs>
                    <path id="badge-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                  </defs>
                  {/* textLength stretches the text to exactly one lap of the circle (2π × 38 ≈ 238.8), so the ring is full with no gap. */}
                  <text className="fill-gold text-[6.6px] font-medium uppercase">
                    <textPath href="#badge-circle" textLength={238.5} lengthAdjust="spacing">
                      {'MBBS · MS (OBSTETRICS & GYNAECOLOGY) · FMAS · '}
                    </textPath>
                  </text>
                </svg>
                <Award className="h-8 w-8 text-gold" />
              </motion.div>
            </div>
          </Reveal>

          {/* Story */}
          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>About Dr. Harshitha</Eyebrow>
            </Reveal>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.05] text-cocoa">
              {isStandalone ? (
                <AnimatedWords text={DOCTOR_PROFILE.name} immediate />
              ) : (
                <AnimatedWords text={DOCTOR_PROFILE.name} />
              )}
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-clay sm:text-[13px]">
                {DOCTOR_PROFILE.specialty}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-5 space-y-2 text-left text-[15px] leading-normal text-taupe">
                <p>
                  {DOCTOR_PROFILE.introduction}
                  {DOCTOR_PROFILE.gynaecologyExpertise ? ` ${DOCTOR_PROFILE.gynaecologyExpertise}` : ''}
                </p>
                <p>{DOCTOR_PROFILE.laparoscopicExpertise}</p>
              </div>
              <p className="mt-4 flex items-start gap-2.5 text-[15px] font-medium leading-snug text-cocoa">
                <span>Consultations in English, Telugu, Hindi and Marathi.</span>
              </p>
              <p className="mt-2 flex items-center gap-2 text-[15px] font-medium leading-snug text-cocoa">
                <Heart role="img" aria-label="LGBTQIA+ friendly" className="h-[1em] w-[1em] shrink-0" strokeWidth={1.75} />
                <span>LGBTQIA+ friendly · Everyone is welcome</span>
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="mt-5 rounded-2xl border-l-2 border-gold bg-sand/70 px-5 py-4 font-serif text-lg italic leading-snug text-cocoa sm:text-xl">
                &ldquo;{DOCTOR_PROFILE.carePhilosophy}&rdquo;
              </blockquote>
            </Reveal>

            <motion.dl
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
              className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {DOCTOR_PROFILE.editableCredentials.map((item) => {
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-2xl border border-line bg-white p-3.5 transition-colors duration-300 hover:border-clay/40"
                  >
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-[0.18em] text-taupe">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 text-[13px] font-medium leading-snug text-cocoa">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </motion.dl>

            <Reveal delay={0.1}>
              <p className="mt-5 flex items-start gap-3 rounded-2xl bg-sand/70 px-4 py-3 text-[15px] leading-normal text-cocoa">
                <span>
                  Nervous about your first visit? That&rsquo;s okay. Everything stays private, and
                  you&rsquo;re welcome to bring your partner, mother or a friend along.
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                <a href="#contact" className={buttonClass('dark', 'sm')}>
                  Book an appointment
                  <ButtonArrow />
                </a>
                {!isStandalone && (
                  <a href="#about" className={buttonClass('outline', 'sm')}>
                    Read full credentials
                  </a>
                )}
                <a href="#services" className={buttonClass('outline', 'sm')}>
                  View clinical services
                </a>
                <a href="#gallery" className={buttonClass('outline', 'sm')}>
                  <Images className="h-4 w-4" />
                  View gallery
                </a>
              </div>
            </Reveal>

            {isStandalone && <FullCredentials />}
          </div>
        </div>

      </Container>
    </section>
  );
}

function Timeline({
  items,
}: {
  items: { title: string; subtitle?: string; period?: string; note?: string }[];
}) {
  return (
    <div className="relative pl-8">
      <motion.span
        aria-hidden="true"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-clay via-gold to-transparent"
      />
      <motion.ol
        variants={staggerParent}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="space-y-7"
      >
        {items.map((item) => (
          <motion.li key={item.title} variants={fadeUpChild} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-clay bg-white"
            >
              <span className="h-[5px] w-[5px] rounded-full bg-clay" />
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <p className="font-serif text-xl font-medium leading-snug text-cocoa">{item.title}</p>
                {item.subtitle && <p className="mt-1 text-sm text-taupe">{item.subtitle}</p>}
                {item.note && <p className="mt-1 text-sm font-medium text-clay">{item.note}</p>}
              </div>
              {item.period && (
                <span className="mt-1 shrink-0 self-start rounded-full bg-sand px-3 py-1 text-xs font-medium tabular-nums text-cocoa">
                  {item.period}
                </span>
              )}
            </div>
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  children,
  delay = 0,
  className = '',
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <Reveal delay={delay} className={`h-full ${className}`}>
      <div
        onMouseMove={handleSpotlight}
        className="spotlight h-full rounded-[24px] border border-line bg-white p-5 sm:p-6 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(84,39,19,0.3)]"
      >
        <div className="mb-4 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cocoa text-gold">{icon}</span>
          <h3 className="font-serif text-xl font-medium text-cocoa">{title}</h3>
        </div>
        {children}
      </div>
    </Reveal>
  );
}

function FullCredentials() {
  return (
    <div className="mt-8 space-y-4">
      <div className="grid grid-cols-1 gap-4">
        <InfoCard icon={<GraduationCap className="h-5 w-5" />} title="Qualifications">
          <Timeline
            items={DOCTOR_PROFILE.qualifications.map((q) => ({
              title: q.title,
              subtitle: q.institution,
              period: q.period,
              note: q.highlight,
            }))}
          />
        </InfoCard>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InfoCard icon={<Award className="h-5 w-5" />} title="Specialist Training">
          <BulletList items={DOCTOR_PROFILE.specialistTraining} />
        </InfoCard>

        <InfoCard icon={<ShieldCheck className="h-5 w-5" />} title="Memberships" delay={0.08}>
          <BulletList items={DOCTOR_PROFILE.memberships} />
          <div className="mt-6 rounded-2xl bg-sand/70 p-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-clay">
              Telangana State Medical Council
            </p>
            <p className="mt-1 font-serif text-2xl font-medium tabular-nums text-cocoa">
              TSMC/FMR/32523
            </p>
            <p className="mt-2 text-sm text-taupe">Languages: English, Telugu, Hindi, Marathi</p>
          </div>
        </InfoCard>

      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5 text-[15px] leading-normal text-taupe">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
