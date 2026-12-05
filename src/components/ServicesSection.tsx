import {
  ArrowRight,
  Baby,
  Calendar,
  CalendarHeart,
  CheckCircle2,
  Flower2,
  HeartPulse,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
} from 'lucide-react';
import { CLINIC_SERVICES, type ServiceItem } from '../data/clinicData';

interface ServicesSectionProps {
  onSelectServiceDetail: (service: ServiceItem) => void;
}

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  const iconClass = 'w-5 h-5 stroke-[1.6] text-[#542713]';
  switch (iconName) {
    case 'stethoscope':
      return <Stethoscope className={iconClass} />;
    case 'shield-check':
      return <ShieldCheck className={iconClass} />;
    case 'calendar-heart':
      return <CalendarHeart className={iconClass} />;
    case 'sparkles':
      return <Sparkles className={iconClass} />;
    case 'baby':
      return <Baby className={iconClass} />;
    case 'microscope':
      return <Microscope className={iconClass} />;
    case 'heart-pulse':
      return <HeartPulse className={iconClass} />;
    case 'sun':
      return <Sun className={iconClass} />;
    case 'flower-2':
      return <Flower2 className={iconClass} />;
  }
}

export default function ServicesSection({
  onSelectServiceDetail,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-2.5 sm:py-3 lg:py-4 bg-[#FFFFFF] border-b border-[#542713]/10"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Single-Line Section Heading & Subheading */}
        <div className="mb-3 sm:mb-4">
          <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A] mb-1">
            Our Services
          </p>
          <h2 className="font-serif text-[clamp(1.25rem,2.1vw,2.15rem)] font-semibold text-[#542713] leading-tight lg:whitespace-nowrap">
            Comprehensive Care Across Every Stage of Women&apos;s Health
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6E4B3A] leading-relaxed lg:whitespace-nowrap">
            From preventive check-ups and menstrual care to pregnancy support and laparoscopic
            surgery, each consultation is tailored to you.
          </p>
        </div>

        {/* 9 Clinical Services — Alternating Side-by-Side Editorial Rows */}
        <div className="space-y-4 lg:space-y-5">
          {CLINIC_SERVICES.map((service, index) => {
            const serviceNumber = String(index + 1).padStart(2, '0');
            const isReversed = index % 2 === 1;

            return (
              <article
                key={service.id}
                onClick={() => onSelectServiceDetail(service)}
                className="relative grid grid-cols-1 md:grid-cols-2 items-stretch rounded-2xl overflow-hidden bg-gradient-to-br from-[#FFFDF8] via-[#FCF7EC] to-[#F6ECDB] border border-[#C9B393]/70 shadow-[0_8px_28px_rgba(84,39,19,0.07)] hover:shadow-[0_16px_38px_rgba(84,39,19,0.13)] hover:border-[#C9A96E] transition-all duration-300 group cursor-pointer"
              >
                {/* Equal-Size Image Column with Curved Gold Seam */}
                <div
                  className={`relative h-[220px] sm:h-[260px] md:h-auto md:min-h-[275px] overflow-hidden bg-[#F7F2E4] ${
                    isReversed ? 'md:order-2' : 'md:order-1'
                  }`}
                >
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full md:absolute md:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#241007]/30 via-transparent to-transparent"
                  />

                  {/* Curved Gold & Cream Seam Divider (Desktop) */}
                  <svg
                    viewBox="0 0 40 300"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className={`hidden md:block pointer-events-none absolute top-0 bottom-0 h-full w-9 z-10 ${
                      isReversed ? 'left-[-1px] -scale-x-100' : 'right-[-1px]'
                    }`}
                  >
                    <path
                      d="M0,0 C28,75 28,225 0,300 L40,300 L40,0 Z"
                      fill="#FCF7EC"
                    />
                    <path
                      d="M0,0 C28,75 28,225 0,300"
                      fill="none"
                      stroke="#C9A96E"
                      strokeWidth="3.5"
                    />
                  </svg>

                  {/* Top Numbered Pill */}
                  <span
                    className={`absolute top-3.5 ${
                      isReversed ? 'right-3.5' : 'left-3.5'
                    } z-20 px-3 py-1 rounded-full bg-[#FDFBF2]/95 backdrop-blur-md border border-[#C9B393]/60 text-[11px] font-bold tabular-nums text-[#3B1A0B] shadow-sm`}
                  >
                    {serviceNumber}
                  </span>

                  {/* Floating Icon Medallion */}
                  <div
                    className={`absolute bottom-3.5 ${
                      isReversed ? 'right-3.5' : 'left-3.5'
                    } z-20 w-10 h-10 rounded-xl bg-[#FDFBF2]/95 backdrop-blur-md border border-[#C9B393]/60 flex items-center justify-center shadow-[0_4px_12px_rgba(84,39,19,0.14)] group-hover:scale-105 transition-transform duration-300`}
                  >
                    {renderServiceIcon(service.iconName)}
                  </div>
                </div>

                {/* Equal-Size Text Column */}
                <div
                  className={`relative p-5 sm:p-6 lg:p-8 flex flex-col justify-center overflow-hidden bg-[#FCF7EC] ${
                    isReversed ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  {/* Delicate Botanical Leaf Accent */}
                  <svg
                    viewBox="0 0 120 90"
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-0 ${
                      isReversed ? 'left-0 -scale-x-100' : 'right-0'
                    } w-24 h-20 text-[#C9B393]/55`}
                    fill="none"
                  >
                    <path
                      d="M118 4C92 14 70 30 52 54M88 18C86 8 92 2 102 2C98 10 94 16 88 18ZM72 30C66 20 70 10 80 8C80 18 77 25 72 30ZM94 28C104 24 114 28 116 36C106 38 99 35 94 28ZM62 42C52 38 44 42 42 50C52 52 58 49 62 42ZM78 44C88 42 96 47 98 55C88 56 82 52 78 44Z"
                      stroke="currentColor"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#8E4E34] mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EFE0C9]/80 border border-[#C9B393]/50 text-[#3B1A0B]">
                      Service {serviceNumber}
                    </span>
                    <span aria-hidden="true" className="text-[#C9B393]">
                      |
                    </span>
                    <span>Clinical Care</span>
                  </div>

                  <h3 className="relative z-10 font-serif text-[clamp(1.2rem,1.65vw,1.65rem)] font-bold text-[#3B1A0B] leading-snug mb-1.5 lg:whitespace-nowrap">
                    {service.title}
                  </h3>

                  {/* Short Gold Accent Underline */}
                  <div
                    aria-hidden="true"
                    className="w-14 h-[2px] bg-gradient-to-r from-[#C9A96E] to-[#E5D3B3] mb-3"
                  />

                  <p className="relative z-10 text-xs sm:text-sm text-[#542713]/85 leading-relaxed mb-3">
                    {service.overview}
                  </p>

                  <ul className="relative z-10 space-y-1.5 mb-4 text-xs text-[#542713]/90">
                    {service.whatToExpect.slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8E4E34] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative z-10 pt-3 border-t border-[#C9B393]/45 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6E4B3A]">
                      <Calendar className="w-3.5 h-3.5 text-[#8E4E34]" />
                      <span>Private Consultation Available</span>
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectServiceDetail(service);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#3B1A0B] border border-[#C9A96E]/65 text-[#FDFBF2] text-xs font-semibold shadow-sm group-hover:bg-[#542713] transition-colors duration-200 cursor-pointer"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
