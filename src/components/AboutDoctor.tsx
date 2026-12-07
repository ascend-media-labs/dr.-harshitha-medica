import { useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpenCheck,
  BriefcaseMedical,
  GraduationCap,
  Languages,
  ShieldCheck,
  Sparkles,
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
      className={`relative overflow-hidden bg-white ${
        isStandalone ? 'pb-10 pt-4 sm:pb-12 sm:pt-6' : 'py-10 sm:py-12 lg:py-14'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blush/50 blur-3xl"
      />
      <Container>
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          {/* Portrait */}
          <Reveal x={-30} y={0} className="relative mx-auto w-full max-w-[480px] lg:col-span-5 lg:h-full lg:max-w-none">
            <div className="relative lg:h-full">
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-5 h-full w-full rounded-[36px] border border-gold/60"
              />
              <div className="relative aspect-[4/5] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[520px] rounded-[36px] bg-sand shadow-[0_40px_80px_-30px_rgba(84,39,19,0.45)]">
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
                    className="h-full w-full object-cover object-top"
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
                className="absolute -left-4 top-8 grid h-28 w-28 place-items-center rounded-full bg-cocoa text-center text-cream shadow-[0_20px_40px_-12px_rgba(46,20,8,0.6)] sm:-left-8 sm:h-32 sm:w-32"
              >
                <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
                  <defs>
                    <path id="badge-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
                  </defs>
                  <text className="fill-gold text-[8.5px] uppercase tracking-[0.3em]">
                    <textPath href="#badge-circle">MBBS · MS (OBG) · FMAS ·</textPath>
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
            <h2 className="mt-5 font-serif text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.02] text-cocoa">
              {isStandalone ? (
                <AnimatedWords text={DOCTOR_PROFILE.name} immediate />
              ) : (
                <AnimatedWords text={DOCTOR_PROFILE.name} />
              )}
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-3 text-sm font-medium uppercase tracking-[0.16em] text-clay">
                {DOCTOR_PROFILE.specialty}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-taupe">
                <p>
                  {DOCTOR_PROFILE.introduction} {DOCTOR_PROFILE.gynaecologyExpertise}
                </p>
                <p>{DOCTOR_PROFILE.laparoscopicExpertise}</p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="mt-7 rounded-2xl bg-sand/70 px-6 py-5 font-serif text-xl italic leading-snug text-cocoa sm:text-2xl">
                &ldquo;{DOCTOR_PROFILE.carePhilosophy}&rdquo;
              </blockquote>
            </Reveal>

            <motion.dl
              variants={staggerParent}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {DOCTOR_PROFILE.editableCredentials.map((item, i) => {
                const Icon = CREDENTIAL_ICONS[i % CREDENTIAL_ICONS.length];
                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUpChild}
                    className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 transition-colors duration-300 hover:border-clay/40"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blush/70 text-clay">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.18em] text-taupe">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium leading-snug text-cocoa">
                        {item.value}
                      </dd>
                    </div>
                  </motion.div>
                );
              })}
            </motion.dl>

            <Reveal delay={0.1}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a href="#contact" className={buttonClass('dark', 'md')}>
                  Schedule a consultation
                  <ButtonArrow />
                </a>
                {!isStandalone && (
                  <a href="#about" className={buttonClass('outline', 'md')}>
                    Read full credentials
                  </a>
                )}
                <a href="#services" className={buttonClass('outline', 'md')}>
                  View clinical services
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        {isStandalone && <FullCredentials />}
      </Container>
    </section>
  );
}

function Timeline({
  items,
}: {
  items: { title: string; subtitle: string; period: string; note?: string }[];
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
          <motion.li key={`${item.title}-${item.period}`} variants={fadeUpChild} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border border-clay bg-white"
            >
              <span className="h-[5px] w-[5px] rounded-full bg-clay" />
            </span>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div>
                <p className="font-serif text-xl font-medium leading-snug text-cocoa">{item.title}</p>
                <p className="mt-1 text-sm text-taupe">{item.subtitle}</p>
                {item.note && <p className="mt-1 text-sm font-medium text-clay">{item.note}</p>}
              </div>
              <span className="mt-1 shrink-0 self-start rounded-full bg-sand px-3 py-1 text-xs font-medium tabular-nums text-cocoa">
                {item.period}
              </span>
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
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <div
        onMouseMove={handleSpotlight}
        className="spotlight h-full rounded-[28px] border border-line bg-white p-7 sm:p-8 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(84,39,19,0.3)]"
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-cocoa text-gold">{icon}</span>
          <h3 className="font-serif text-2xl font-medium text-cocoa">{title}</h3>
        </div>
        {children}
      </div>
    </Reveal>
  );
}

function FullCredentials() {
  return (
    <div className="mt-10 space-y-6 sm:mt-12">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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
        <InfoCard
          icon={<BriefcaseMedical className="h-5 w-5" />}
          title="Experience & Hospitals"
          delay={0.1}
        >
          <Timeline
            items={DOCTOR_PROFILE.experienceTimeline.map((e) => ({
              title: e.role,
              subtitle: e.hospital,
              period: e.period,
            }))}
          />
        </InfoCard>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <InfoCard icon={<Award className="h-5 w-5" />} title="Specialist Training">
          <BulletList items={DOCTOR_PROFILE.specialistTraining} />
        </InfoCard>

        <InfoCard icon={<ShieldCheck className="h-5 w-5" />} title="Memberships" delay={0.08}>
          <BulletList items={DOCTOR_PROFILE.memberships} />
          <div className="mt-6 rounded-2xl bg-sand/70 p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
              Telangana State Medical Council
            </p>
            <p className="mt-1 font-serif text-2xl font-semibold tabular-nums text-cocoa">
              TSMC/FMR/32523
            </p>
            <p className="mt-2 text-sm text-taupe">Languages: English, Telugu, Hindi, Marathi</p>
          </div>
        </InfoCard>

        <InfoCard
          icon={<BookOpenCheck className="h-5 w-5" />}
          title="Research & Presentations"
          delay={0.16}
        >
          <ul className="space-y-3.5 text-[15px] leading-relaxed text-taupe">
            {DOCTOR_PROFILE.researchAndPresentations.map((res) => (
              <li key={res} className="flex items-start gap-3">
                <Sparkles className="mt-1 h-4 w-4 shrink-0 text-clay" />
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </InfoCard>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5 text-[15px] leading-relaxed text-taupe">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clay" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
