import { useState } from 'react';
import { UserRound } from 'lucide-react';
import { DOCTOR_PROFILE } from '../data/clinicData';

export default function AboutDoctor() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="scroll-mt-[70px] lg:scroll-mt-[82px] py-3 sm:py-4 lg:py-5 lg:min-h-[calc(100svh-78px)] lg:flex lg:items-center bg-[#FFFFFF] border-b border-[#542713]/10"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7 lg:gap-9 items-stretch">
          {/* Left Column: Doctor Portrait */}
          <div className="flex flex-col">
            <div className="relative w-full h-[300px] sm:h-[360px] md:h-auto md:flex-1 rounded-xl overflow-hidden border border-[#542713]/12 bg-[#F7F2E4]">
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
                  <p className="font-serif text-lg font-semibold">Doctor Portrait Placeholder</p>
                  <p className="text-xs text-[#6E4B3A] mt-1 max-w-xs">
                    {DOCTOR_PROFILE.portraitPlaceholderNote}
                  </p>
                </div>
              )}
            </div>
            <p className="mt-1.5 text-[11px] text-[#6E4B3A] leading-snug shrink-0">
              {DOCTOR_PROFILE.portraitPlaceholderNote}
            </p>
          </div>

          {/* Right Column: Doctor Professional Introduction */}
          <div className="flex flex-col justify-center">
            <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A] mb-0.5">
              About Us
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-[#542713] leading-tight sm:whitespace-nowrap">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-[#6E4B3A] mt-0.5 mb-2 sm:whitespace-nowrap">
              {DOCTOR_PROFILE.specialty}
            </p>

            <div className="space-y-1.5 text-xs sm:text-[13px] lg:text-[13.5px] text-[#542713]/90 leading-relaxed max-w-3xl">
              <p>
                {DOCTOR_PROFILE.introduction} {DOCTOR_PROFILE.gynaecologyExpertise}
              </p>
              <p>
                {DOCTOR_PROFILE.laparoscopicExpertise} {DOCTOR_PROFILE.carePhilosophy}
              </p>
            </div>

            {/* Compact Editable Profile Details Grid */}
            <dl className="mt-2.5 pt-2.5 border-t border-[#542713]/12 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
              {DOCTOR_PROFILE.editableCredentials.map((item) => (
                <div key={item.label}>
                  <dt className="text-[10px] font-medium uppercase tracking-wider text-[#6E4B3A]">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-[11px] sm:text-xs text-[#542713] leading-snug">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[38px] px-4 sm:px-5 py-1.5 rounded-full bg-[#542713] text-[#FDFBF2] text-xs sm:text-sm font-medium hover:bg-[#3B1A0B] transition-colors whitespace-nowrap shrink-0"
              >
                Schedule a Consultation
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center min-h-[38px] px-4 sm:px-5 py-1.5 rounded-full border border-[#542713]/25 text-[#542713] text-xs sm:text-sm font-medium hover:bg-[#FDFBF2] transition-colors whitespace-nowrap shrink-0"
              >
                View Clinical Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
