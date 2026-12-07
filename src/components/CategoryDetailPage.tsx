import { ArrowLeft, ArrowRight, CalendarCheck, CheckCircle2 } from 'lucide-react';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/clinicData';
import { CategoryHeaderIcon, ServiceLineIcon } from './ServiceIcons';

interface CategoryDetailPageProps {
  categoryId: ServiceCategoryId;
  onBackToServices: () => void;
  onBookConsultation: (serviceTitle: string) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

const CATEGORY_IMAGES: Record<
  ServiceCategoryId,
  { src: string; alt: string }
> = {
  'periods-pain-hormones': {
    src: '/src/assets/images/service_menstrual_health.jpg',
    alt: 'Doctor discussing menstrual and hormonal care calmly with a patient',
  },
  'pregnancy-care': {
    src: '/src/assets/images/service_pregnancy_care.jpg',
    alt: 'Expectant mother smiling during a reassuring antenatal consultation',
  },
  'minimally-invasive-surgery': {
    src: '/src/assets/images/service_laparoscopic_surgery.jpg',
    alt: 'Modern minimally invasive laparoscopic surgical suite',
  },
  'wellness-prevention': {
    src: '/src/assets/images/service_preventive_healthcare.jpg',
    alt: 'Physician reviewing preventive wellness and screening plans with a patient',
  },
};

export default function CategoryDetailPage({
  categoryId,
  onBackToServices,
  onBookConsultation,
  onSelectServiceDetail,
}: CategoryDetailPageProps) {
  const category = SERVICE_CATEGORIES.find((c) => c.id === categoryId);
  if (!category) return null;

  const categoryServices = CLINIC_SERVICES.filter((s) => s.categoryId === category.id);
  const catImage = CATEGORY_IMAGES[category.id];

  return (
    <div className="bg-[#FDFBF2]">
      {/* Breadcrumb & Back Bar */}
      <div className="bg-white border-b border-[#542713]/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 py-2.5 flex flex-wrap items-center justify-between gap-3">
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
            <span className="text-[#542713] font-medium">
              {category.number}. {category.title}
            </span>
          </nav>
        </div>
      </div>

      {/* Category Hero Banner */}
      <section className="py-5 sm:py-6 bg-white border-b border-[#542713]/10">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 lg:gap-10 items-stretch">
            <div className="flex flex-col justify-center">
              <div className="inline-flex items-center gap-2.5 self-start mb-3">
                <div className="w-11 h-11 rounded-full bg-[#EADCC8] border border-[#D8AE88]/80 flex items-center justify-center shrink-0">
                  <CategoryHeaderIcon categoryId={category.id} />
                </div>
                <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#8E4E34]">
                  Speciality Overview · {category.number}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl lg:text-[2.4rem] font-semibold text-[#542713] leading-tight mb-3">
                {category.title}
              </h1>

              <p className="text-sm sm:text-base text-[#542713]/90 leading-relaxed mb-5">
                {category.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookConsultation(category.title)}
                  className="inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 rounded-full bg-[#B4654A] text-[#FAF6EF] text-sm font-medium shadow-sm hover:bg-[#9E533A] transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book an Appointment</span>
                </button>
                <button
                  type="button"
                  onClick={onBackToServices}
                  className="inline-flex items-center justify-center min-h-[42px] px-5 py-2 rounded-full border border-[#542713]/25 text-[#542713] text-sm font-medium hover:bg-[#FDFBF2] transition-colors cursor-pointer"
                >
                  View All Services
                </button>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="relative h-[230px] sm:h-[280px] md:h-auto md:flex-1 rounded-xl overflow-hidden border border-[#542713]/12 bg-[#F7F2E4]">
                <img
                  src={catImage.src}
                  alt={catImage.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full md:absolute md:inset-0 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Only This Category's Treatments & Consultations in Detail */}
      <section className="py-5 sm:py-7 bg-[#FAF6EF]/55">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="mb-4 sm:mb-5">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#542713]">
              Included Treatments &amp; Consultations
            </h2>
            <p className="text-xs sm:text-sm text-[#6E4B3A] mt-0.5">
              Detailed care options under {category.title}. Select any service for full
              consultation guidance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
            {categoryServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between p-5 rounded-2xl bg-white border border-[#D8AE88]/65 shadow-[0_6px_22px_rgba(94,59,46,0.05)]"
              >
                <div>
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#EADCC8]/75 border border-[#D8AE88]/70 flex items-center justify-center shrink-0">
                      <ServiceLineIcon serviceId={service.id} />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542713] leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs text-[#6E4B3A] mt-0.5 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#542713]/90 leading-relaxed mb-3.5">
                    {service.overview}
                  </p>

                  {service.whatToExpect.length > 0 && (
                    <ul className="space-y-1.5 mb-4 border-t border-[#542713]/10 pt-3">
                      {service.whatToExpect.slice(0, 2).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs text-[#6E4B3A] leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#B4654A] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectServiceDetail(service)}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B4654A] text-[#FAF6EF] text-xs font-semibold hover:bg-[#9E533A] transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookConsultation(service.title)}
                    className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[#542713]/20 text-[#542713] text-xs font-medium hover:bg-[#FAF6EF] transition-colors cursor-pointer"
                  >
                    Book Consultation
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
