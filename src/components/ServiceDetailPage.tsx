import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CLINIC_SERVICES, type ServiceItem } from '../data/clinicData';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBackToServices: () => void;
  onBookConsultation: (serviceTitle: string) => void;
  onSelectOtherService: (service: ServiceItem) => void;
}

export default function ServiceDetailPage({
  service,
  onBackToServices,
  onBookConsultation,
  onSelectOtherService,
}: ServiceDetailPageProps) {
  const otherServices = CLINIC_SERVICES.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <div className="bg-[#FDFBF2]">
      {/* Breadcrumb & Back Bar */}
      <div className="bg-white border-b border-[#542713]/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-2 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToServices}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#542713] hover:text-[#3B1A0B] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>

          <nav aria-label="Breadcrumb" className="text-xs text-[#6E4B3A] flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToServices}
              className="hover:text-[#542713] transition-colors cursor-pointer"
            >
              Our Services
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#542713] font-medium">{service.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Split: Service Overview + Editorial Image */}
      <section className="py-3 sm:py-4 bg-white border-b border-[#542713]/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10 items-stretch">
            <div className="flex flex-col justify-center">
              <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A] mb-1.5">
                Clinical Service Details
              </p>
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold text-[#542713] leading-tight mb-3">
                {service.title}
              </h1>
              <p className="text-sm sm:text-base text-[#542713]/90 leading-relaxed mb-3">
                {service.overview}
              </p>
              <p className="text-xs sm:text-sm text-[#6E4B3A] leading-relaxed mb-5">
                {service.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookConsultation(service.title)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-full bg-[#542713] text-[#FDFBF2] text-sm font-medium shadow-sm hover:bg-[#3B1A0B] transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book This Consultation</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToServices}
                  className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-[#542713]/25 text-[#542713] text-sm font-medium hover:bg-[#FDFBF2] transition-colors cursor-pointer"
                >
                  View All Services
                </button>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="relative h-[240px] sm:h-[300px] md:h-auto md:flex-1 rounded-xl overflow-hidden border border-[#542713]/12 bg-[#F7F2E4]">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full md:absolute md:inset-0 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Clinical Breakdown */}
      <section className="py-3 sm:py-4 bg-[#FDFBF2] border-b border-[#542713]/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-7">
            {/* What to Expect */}
            <div className="p-5 sm:p-6 rounded-xl bg-white border border-[#542713]/12">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-lg bg-[#FDFBF2] border border-[#542713]/12 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#542713]" />
                </div>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542713]">
                  What to Expect During Consultation
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-[#542713]/90 leading-relaxed">
                {service.whatToExpect.map((point, idx) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F7F2E4] text-[#542713] text-xs font-semibold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Care Philosophy & Preparing for Your Visit */}
            <div className="p-5 sm:p-6 rounded-xl bg-white border border-[#542713]/12 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FDFBF2] border border-[#542713]/12 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-[#542713]" />
                  </div>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542713]">
                    Patient-Centered Care Approach
                  </h2>
                </div>
                <p className="text-sm text-[#6E4B3A] leading-relaxed mb-4">
                  Every consultation with Dr. Harshitha is conducted in a private, unhurried
                  environment. We encourage you to bring prior medical reports, ultrasound scans,
                  or a list of questions so every aspect of your care plan is explained clearly.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#FDFBF2] border border-[#542713]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#542713]">
                    Ready to Schedule?
                  </p>
                  <p className="text-xs text-[#6E4B3A] mt-0.5">
                    Select your preferred date and consultation time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onBookConsultation(service.title)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#542713] text-[#FDFBF2] text-xs font-medium hover:bg-[#3B1A0B] transition-colors cursor-pointer shrink-0"
                >
                  <span>Request Appointment</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="py-3 sm:py-4 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542713]">
              Explore Other Services
            </h2>
            <button
              type="button"
              onClick={onBackToServices}
              className="text-xs sm:text-sm font-medium text-[#542713] hover:text-[#3B1A0B] transition-colors cursor-pointer"
            >
              View All {CLINIC_SERVICES.length} Services →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherServices.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectOtherService(item)}
                className="text-left flex flex-col overflow-hidden rounded-xl bg-[#FDFBF2] border border-[#542713]/12 hover:border-[#542713]/30 transition-colors cursor-pointer group"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F7F2E4] border-b border-[#542713]/10">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-base font-semibold text-[#542713] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#6E4B3A] line-clamp-2">{item.shortDescription}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
