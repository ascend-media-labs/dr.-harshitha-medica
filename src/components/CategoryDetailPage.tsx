import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/clinicData';
import PageBreadcrumb from './PageBreadcrumb';
import { CategoryHeaderIcon, ServiceLineIcon } from './ServiceIcons';
import { CATEGORY_IMAGES } from './ServicesSection';
import {
  AnimatedWords,
  ButtonArrow,
  Container,
  EASE,
  Reveal,
  buttonClass,
  fadeUpChild,
  handleSpotlight,
  staggerParent,
} from './ui';

interface CategoryDetailPageProps {
  categoryId: ServiceCategoryId;
  onBackToServices: () => void;
  onBookConsultation: (serviceTitle: string) => void;
  onSelectServiceDetail: (service: ServiceItem) => void;
}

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
    <div className="bg-cream">
      <PageBreadcrumb onBack={onBackToServices} trail={category.title} />

      {/* Immersive hero */}
      <section className="pt-5 sm:pt-6">
        <Container>
          <motion.div
            initial={{ clipPath: 'inset(8% 6% 8% 6% round 36px)', opacity: 0 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0% round 36px)', opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
            className="relative isolate overflow-hidden rounded-[36px] bg-cocoa"
          >
            <motion.img
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: EASE }}
              src={catImage.src}
              alt={catImage.alt}
              referrerPolicy="no-referrer"
              className={`absolute inset-0 -z-10 h-full w-full ${catImage.src.endsWith('.png') ? 'object-contain object-right-bottom pt-8' : 'object-cover object-[center_25%]'}`}
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cocoa-deep/95 via-cocoa-deep/70 to-cocoa-deep/20" />

            <div className="grid min-h-[460px] grid-cols-1 items-end gap-8 p-7 sm:min-h-[520px] sm:p-12 lg:grid-cols-12 lg:p-16">
              <div className="lg:col-span-8">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
                  className="flex items-center gap-3"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-cream/90">
                    <CategoryHeaderIcon categoryId={category.id} />
                  </span>
                  <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                    Speciality {category.number} · {categoryServices.length} services
                  </span>
                </motion.div>
                <h1 className="mt-6 font-serif text-[clamp(2.4rem,6vw,5rem)] font-medium leading-[1] text-cream">
                  <AnimatedWords text={category.title} immediate delay={0.5} />
                </h1>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
                  className="mt-6 max-w-2xl text-lg leading-relaxed text-cream/75"
                >
                  {category.intro}
                </motion.p>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.95, ease: EASE }}
                className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end"
              >
                <button
                  type="button"
                  onClick={() => onBookConsultation(category.title)}
                  className={buttonClass('light', 'lg')}
                >
                  Book an appointment
                </button>
                <button type="button" onClick={onBackToServices} className={buttonClass('ghost', 'lg')}>
                  View all services
                </button>
              </motion.div>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Services */}
      <section className="py-10 sm:py-12">
        <Container>
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-cocoa">
                Treatments &amp; <span className="italic text-clay">consultations</span>
              </h2>
              <p className="mt-3 text-lg text-taupe">
                Care options under {category.title}. Select any service for full consultation
                guidance.
              </p>
            </div>
          </Reveal>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {categoryServices.map((service, i) => (
              <motion.article
                key={service.id}
                variants={fadeUpChild}
                onMouseMove={handleSpotlight}
                className="spotlight group flex flex-col rounded-[28px] border border-line bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-clay/30 hover:shadow-[0_30px_60px_-30px_rgba(84,39,19,0.4)] sm:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blush/70 transition-transform duration-500 group-hover:scale-110">
                    <ServiceLineIcon serviceId={service.id} />
                  </span>
                  <span className="font-serif text-sm italic text-taupe/50">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-6 font-serif text-[1.75rem] font-medium leading-tight text-cocoa">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-taupe">{service.overview}</p>

                {service.whatToExpect.length > 0 && (
                  <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                    {service.whatToExpect.slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-taupe">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex flex-col items-start gap-4 pt-7 sm:flex-row sm:items-center sm:gap-6">
                  <button
                    type="button"
                    onClick={() => onSelectServiceDetail(service)}
                    className={buttonClass('outline', 'sm')}
                  >
                    Learn more
                    <ButtonArrow />
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookConsultation(service.title)}
                    className={`${buttonClass('primary', 'sm')} order-first`}
                  >
                    Book an appointment
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>

          {/* Other specialities */}
          <Reveal className="mt-10">
            <h3 className="mb-6 text-[11px] font-medium uppercase tracking-[0.22em] text-clay">
              Other specialities
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SERVICE_CATEGORIES.filter((c) => c.id !== category.id).map((c) => (
                <a
                  key={c.id}
                  href={`#category/${c.id}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/70 px-5 py-5 transition-all duration-300 hover:border-clay/40 hover:bg-white"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-serif text-lg italic text-clay">{c.number}</span>
                    <span className="font-serif text-xl font-medium leading-tight text-cocoa">
                      {c.title}
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-taupe transition-transform duration-300 group-hover:rotate-45 group-hover:text-clay" />
                </a>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
