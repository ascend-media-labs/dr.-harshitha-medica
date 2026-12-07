import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  BriefcaseMedical,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  UserRound,
} from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicData';

interface AboutDoctorProps {
  isStandalone?: boolean;
}

export default function AboutDoctor({ isStandalone = false }: AboutDoctorProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className={`scroll-mt-[72px] lg:scroll-mt-[84px] bg-[#FFFFFF] border-b border-[#542713]/10 ${
        isStandalone
          ? 'py-5 sm:py-6 lg:py-8'
          : 'py-2.5 sm:py-3 lg:py-4 lg:min-h-[calc(100svh-84px)] lg:flex lg:items-center'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Top 50/50 Portrait + Personal Journey & Key Credentials */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 lg:gap-9 items-stretch">
          {/* Left Column: Doctor Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <div className="relative w-full h-[300px] sm:h-[360px] md:h-auto md:flex-1 rounded-2xl overflow-hidden border border-[#C9B393]/60 bg-[#F7F2E4] shadow-[0_10px_28px_rgba(84,39,19,0.08)]">
              {!imageError ? (
                <img
                  src={DOCTOR_PROFILE.portraitImage}
                  alt={DOCTOR_PROFILE.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full md:absolute md:inset-0 object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center text-[#542713]">
                  <UserRound className="w-9 h-9 mb-2 text-[#6E4B3A]" />
                  <p className="font-serif text-lg font-semibold">Dr. P. Harshitha</p>
                </div>
              )}
            </div>
            <p className="mt-1.5 text-[11px] text-[#6E4B3A] leading-snug shrink-0">
              {DOCTOR_PROFILE.portraitPlaceholderNote}
            </p>
          </motion.div>

          {/* Right Column: Personal Story, Qualifications Summary & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <div className="inline-flex items-center gap-2 self-start px-3 py-0.5 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-[11px] font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-1.5">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
              <span>About Dr. Harshitha</span>
            </div>
            <h2 className="font-serif text-[clamp(1.75rem,2.2vw,2.25rem)] font-medium text-[#542713] leading-tight sm:whitespace-nowrap">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="text-xs sm:text-[13px] font-medium text-[#8E4E34] mt-0.5 mb-1.5 sm:whitespace-nowrap">
              {DOCTOR_PROFILE.specialty}
            </p>

            <div className="space-y-1.5 text-xs sm:text-[13px] text-[#542713]/90 leading-[1.52]">
              <p>
                {DOCTOR_PROFILE.introduction} {DOCTOR_PROFILE.gynaecologyExpertise}
              </p>
              <p>
                {DOCTOR_PROFILE.laparoscopicExpertise} {DOCTOR_PROFILE.carePhilosophy}
              </p>
            </div>

            {/* Key Credentials Summary Grid */}
            <dl className="mt-2.5 pt-2.5 border-t border-[#542713]/12 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
              {DOCTOR_PROFILE.editableCredentials.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#8E4E34]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-[11px] sm:text-xs font-medium text-[#542713] leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-3 flex flex-wrap lg:flex-nowrap items-center gap-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[36px] px-3.5 xl:px-4 py-1.5 rounded-full bg-[#3B1A0B] text-[#FDFBF2] text-xs font-medium hover:bg-[#542713] transition-colors whitespace-nowrap shrink-0"
              >
                Schedule a Consultation
              </a>
              {!isStandalone && (
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3.5 xl:px-4 py-1.5 rounded-full border border-[#C9B393]/80 bg-[#FBF7EE] text-[#3B1A0B] text-xs font-semibold hover:bg-[#F3E5CE] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Read Her Full Credentials</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                href="#services"
                className="inline-flex items-center justify-center min-h-[36px] px-3.5 xl:px-4 py-1.5 rounded-full border border-[#542713]/25 text-[#542713] text-xs font-medium hover:bg-[#FDFBF2] transition-colors whitespace-nowrap shrink-0"
              >
                View Clinical Services
              </a>
            </div>
          </motion.div>
        </div>

        {/* Full Credentials Timeline & Academic Profile (shown on standalone About page or compactly accessible) */}
        {isStandalone && (
          <div className="mt-6 sm:mt-8 space-y-5">
            {/* Row 1: Qualifications & Experience Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Qualifications & Academic Achievements */}
              <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#FFFDF8] via-[#FCF7EC] to-[#F6ECDB] border border-[#C9B393]/65 shadow-[0_6px_22px_rgba(84,39,19,0.05)]">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#3B1A0B] text-[#FDFBF2] flex items-center justify-center shrink-0">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#3B1A0B]">
                    Qualifications &amp; Academic Achievements
                  </h3>
                </div>

                <div className="space-y-4">
                  {DOCTOR_PROFILE.qualifications.map((q) => (
                    <div
                      key={q.title}
                      className="relative pl-4 border-l-2 border-[#C9A96E] space-y-0.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-serif text-base font-semibold text-[#3B1A0B]">
                          {q.title}
                        </p>
                        <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#C9B393]/60 text-[11px] font-semibold text-[#8E4E34] tabular-nums">
                          {q.period}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#542713]/85 text-justify">
                        {q.institution}
                      </p>
                      <p className="text-xs font-medium text-[#8E4E34] text-justify">
                        {q.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Professional Experience & Hospitals Timeline */}
              <div className="rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#FFFDF8] via-[#FCF7EC] to-[#F6ECDB] border border-[#C9B393]/65 shadow-[0_6px_22px_rgba(84,39,19,0.05)]">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#3B1A0B] text-[#FDFBF2] flex items-center justify-center shrink-0">
                    <BriefcaseMedical className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#3B1A0B]">
                    Professional Experience &amp; Hospitals
                  </h3>
                </div>

                <div className="space-y-3.5">
                  {DOCTOR_PROFILE.experienceTimeline.map((exp) => (
                    <div
                      key={`${exp.hospital}-${exp.period}`}
                      className="relative pl-4 border-l-2 border-[#C9A96E] flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#3B1A0B] text-justify">
                          {exp.role}
                        </p>
                        <p className="text-xs text-[#6E4B3A] text-justify">{exp.hospital}</p>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#C9B393]/60 text-[11px] font-semibold text-[#8E4E34] tabular-nums self-start sm:self-center shrink-0">
                        {exp.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Row 2: Specialist Training, Memberships & Research */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Specialist Training & Fellowships */}
              <div className="rounded-2xl p-5 bg-white border border-[#C9B393]/60 shadow-[0_4px_18px_rgba(84,39,19,0.04)]">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FBF7EE] border border-[#C9B393]/60 flex items-center justify-center">
                    <Award className="w-4 h-4 text-[#8E4E34]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#3B1A0B]">
                    Specialist Training &amp; Fellowships
                  </h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#542713]/85">
                  {DOCTOR_PROFILE.specialistTraining.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8E4E34] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Memberships & Registration */}
              <div className="rounded-2xl p-5 bg-white border border-[#C9B393]/60 shadow-[0_4px_18px_rgba(84,39,19,0.04)] flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#FBF7EE] border border-[#C9B393]/60 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4 text-[#8E4E34]" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-[#3B1A0B]">
                      Professional Memberships
                    </h3>
                  </div>
                  <ul className="space-y-2 text-xs sm:text-[13px] text-[#542713]/85">
                    {DOCTOR_PROFILE.memberships.map((mem) => (
                      <li key={mem} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#8E4E34] shrink-0"
                        />
                        <span>{mem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-xl bg-[#FBF7EE] border border-[#C9B393]/55 space-y-1">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#8E4E34]">
                    Telangana State Medical Council
                  </p>
                  <p className="text-sm font-semibold text-[#3B1A0B] tabular-nums">
                    TSMC/FMR/32523
                  </p>
                  <p className="text-xs text-[#6E4B3A] pt-1">
                    Languages: English, Telugu, Hindi, Marathi
                  </p>
                </div>
              </div>

              {/* Research, Publications & Conference Presentations */}
              <div className="rounded-2xl p-5 bg-white border border-[#C9B393]/60 shadow-[0_4px_18px_rgba(84,39,19,0.04)]">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FBF7EE] border border-[#C9B393]/60 flex items-center justify-center">
                    <BookOpenCheck className="w-4 h-4 text-[#8E4E34]" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-[#3B1A0B]">
                    Research &amp; Presentations
                  </h3>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#542713]/85">
                  {DOCTOR_PROFILE.researchAndPresentations.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#8E4E34] shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
