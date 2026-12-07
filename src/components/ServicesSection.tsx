import { ArrowRight, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/clinicData';
import { CategoryHeaderIcon, ServiceLineIcon } from './ServiceIcons';

interface ServicesSectionProps {
  onSelectServiceDetail: (service: ServiceItem) => void;
  onSelectCategoryDetail?: (categoryId: ServiceCategoryId) => void;
  onBookService?: (serviceTitle: string) => void;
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

export default function ServicesSection({
  onSelectServiceDetail,
  onSelectCategoryDetail,
  onBookService,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="py-3 sm:py-3.5 lg:py-4 bg-[#FAF6EF] border-b border-[#D8AE88]/40"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Left-Aligned Section Header */}
        <div className="mb-3.5 sm:mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>Our Services</span>
          </div>

          <h2 className="font-serif text-[clamp(2rem,2.5vw,2.5rem)] font-medium text-[#5E3B2E] leading-tight sm:whitespace-nowrap">
            Comprehensive Women&apos;s Healthcare.
          </h2>

          <p className="mt-1.5 text-xs sm:text-sm text-[#5E3B2E]/80 leading-relaxed lg:whitespace-nowrap">
            From periods to pregnancy, surgery to wellness &mdash; get expert, compassionate
            care at every stage of your journey.
          </p>
        </div>

        {/* 2x2 Category Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {SERVICE_CATEGORIES.map((category, catIndex) => {
            const categoryServices = CLINIC_SERVICES.filter(
              (s) => s.categoryId === category.id
            );
            const catImage = CATEGORY_IMAGES[category.id];
            const primaryService = categoryServices[0];

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: catIndex * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col rounded-2xl overflow-hidden bg-white border border-[#D8AE88]/65 shadow-[0_8px_28px_rgba(94,59,46,0.06)] hover:shadow-[0_14px_36px_rgba(94,59,46,0.11)] transition-shadow duration-300"
              >
                {/* Top Category Banner with Blended Right-Side Image */}
                <div className="relative bg-gradient-to-r from-[#EADCC8]/75 via-[#FAF6EF] to-[#FAF6EF] border-b border-[#D8AE88]/45 min-h-[160px] sm:h-[190px] lg:h-[200px] flex items-center overflow-hidden">
                  {/* Right-Side Blended Photo */}
                  <div className="hidden sm:block absolute inset-y-0 right-0 w-[46%] pointer-events-none">
                    <img
                      src={catImage.src}
                      alt={catImage.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#FAF6EF] via-[#FAF6EF]/60 to-transparent"
                    />
                  </div>

                  {/* Left Title & Intro */}
                  <div className="relative z-10 p-4 sm:p-5 lg:p-6 sm:max-w-[64%]">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-12 h-12 rounded-full bg-[#EADCC8] border border-[#D8AE88]/80 flex items-center justify-center shrink-0 shadow-xs">
                        <CategoryHeaderIcon categoryId={category.id} />
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#5E3B2E] leading-tight">
                        {category.number}. {category.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-[13px] text-[#5E3B2E]/85 leading-relaxed text-justify">
                      {category.intro}
                    </p>
                  </div>
                </div>

                {/* Body: 2-Column Service Items with Complete Descriptions */}
                <div className="flex-1 p-4 sm:p-5 lg:p-6 bg-[#FAF6EF]/45">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
                    {categoryServices.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onSelectServiceDetail(service)}
                        className="flex items-start gap-3 text-left group cursor-pointer rounded-xl p-1.5 -m-1.5 hover:bg-[#EADCC8]/35 transition-colors"
                      >
                        <div className="w-9 h-9 rounded-full bg-[#EADCC8]/75 border border-[#D8AE88]/70 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#EADCC8] transition-colors">
                          <ServiceLineIcon serviceId={service.id} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[13px] font-semibold text-[#5E3B2E] group-hover:text-[#B4654A] leading-snug transition-colors text-left">
                            {service.title}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-[#5E3B2E]/80 leading-snug text-justify">
                            {service.shortDescription}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Card Footer Buttons */}
                <div className="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 pt-2 bg-[#FAF6EF]/45 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectCategoryDetail) {
                        onSelectCategoryDetail(category.id);
                      } else if (primaryService) {
                        onSelectServiceDetail(primaryService);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B4654A] text-[#FAF6EF] text-xs font-semibold shadow-sm hover:bg-[#9E533A] transition-colors cursor-pointer"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {onBookService ? (
                    <button
                      type="button"
                      onClick={() => onBookService(primaryService?.title ?? category.title)}
                      className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white border border-[#B4654A]/60 text-[#5E3B2E] text-xs font-semibold hover:bg-[#EADCC8]/50 transition-colors cursor-pointer"
                    >
                      Book an Appointment
                    </button>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center px-5 py-2 rounded-full bg-white border border-[#B4654A]/60 text-[#5E3B2E] text-xs font-semibold hover:bg-[#EADCC8]/50 transition-colors"
                    >
                      Book an Appointment
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Priority CTA Banner */}
        <div className="mt-4 rounded-2xl px-5 py-3.5 sm:px-7 sm:py-4 bg-gradient-to-r from-[#EADCC8]/85 via-[#FAF6EF] to-[#EADCC8]/75 border border-[#D8AE88]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-[#FAF6EF] border border-[#D8AE88] flex items-center justify-center shrink-0">
              <HeartPulse className="w-5 h-5 text-[#B4654A]" />
            </div>
            <div>
              <h3 className="font-serif italic text-xl sm:text-2xl font-semibold text-[#5E3B2E] leading-tight">
                Your Health. Our Priority.
              </h3>
              <p className="text-xs sm:text-sm text-[#5E3B2E]/80 mt-0.5 text-justify">
                Personalised, compassionate care &mdash; because every woman deserves the best.
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#B4654A] text-[#FAF6EF] text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#9E533A] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Book an Appointment</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
