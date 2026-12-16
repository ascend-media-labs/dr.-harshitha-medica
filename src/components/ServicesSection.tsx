import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/clinicData';
import { CategoryHeaderIcon, ServiceLineIcon } from './ServiceIcons';
import {
  ButtonArrow,
  Container,
  EASE,
  Reveal,
  SectionHeader,
  SoftBlob,
  buttonClass,
  handleSpotlight,
} from './ui';

interface ServicesSectionProps {
  onSelectServiceDetail: (service: ServiceItem) => void;
  onSelectCategoryDetail?: (categoryId: ServiceCategoryId) => void;
  onBookService?: (serviceTitle: string) => void;
  /** Home page: four compact cards in one row that open each category page. */
  compact?: boolean;
}

/** Photos fill their frame; cut-out portraits (PNG) are shown whole, standing on the bottom edge. */
/**
 * Where each portrait photo is anchored when cropped into a wide card, so the
 * people stay in frame: the doctor and the baby, or the doctor at the podium.
 */
const PHOTO_CROP: Record<string, string> = {
  '/assets/gallery/newborn-delivery.jpg': 'object-[center_45%]',
  '/assets/gallery/fibroid-summit-2026.jpg': 'object-[center_50%]',
  '/assets/gallery/laparoscopy-team.jpg': 'object-[center_40%]',
};

export function photoFit(src: string) {
  if (src.endsWith('.png')) return 'object-contain object-bottom pt-4';
  return `object-cover ${PHOTO_CROP[src] ?? 'object-[center_35%]'}`;
}

export const CATEGORY_IMAGES: Record<ServiceCategoryId, { src: string; alt: string }> = {
  'periods-pain-hormones': {
    src: '/assets/gallery/fibroid-summit-2026.jpg',
    alt: 'Dr. P. Harshitha speaking at the Fibroid Asian Leadership Summit 2026',
  },
  'pregnancy-care': {
    src: '/assets/gallery/newborn-delivery.jpg',
    alt: 'Dr. P. Harshitha smiling while holding a newborn baby',
  },
  'minimally-invasive-surgery': {
    src: '/assets/gallery/laparoscopy-3d-monitor.jpg',
    alt: 'Dr. P. Harshitha performing laparoscopic surgery while watching the 3D monitor',
  },
  'wellness-prevention': {
    src: '/assets/doctor_harshitha_cutout.png',
    alt: 'Dr. P. Harshitha, Obstetrician & Gynaecologist, in her clinic scrubs',
  },
};

export default function ServicesSection({
  onSelectServiceDetail,
  onSelectCategoryDetail,
  onBookService,
  compact = false,
}: ServicesSectionProps) {
  if (compact) {
    return <CompactServices onSelectCategoryDetail={onSelectCategoryDetail} onSelectServiceDetail={onSelectServiceDetail} />;
  }
  return (
    <section id="services" className="relative overflow-hidden bg-cream py-6 sm:py-8 lg:py-10">
      <Container>
        <SectionHeader
          eyebrow="Our Services"
          title="Comprehensive"
          accent="women’s healthcare."
          description="From periods to pregnancy, surgery to wellness: expert, compassionate care at every stage of your journey."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {SERVICE_CATEGORIES.map((category, catIndex) => {
            const categoryServices = CLINIC_SERVICES.filter((s) => s.categoryId === category.id);
            const catImage = CATEGORY_IMAGES[category.id];
            const primaryService = categoryServices[0];
            const openCategory = () => {
              if (onSelectCategoryDetail) onSelectCategoryDetail(category.id);
              else if (primaryService) onSelectServiceDetail(primaryService);
            };

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.9, delay: (catIndex % 2) * 0.12, ease: EASE }}
                className="group/card flex flex-col overflow-hidden rounded-[32px] border border-line bg-white shadow-[0_20px_60px_-40px_rgba(84,39,19,0.4)] transition-shadow duration-500 hover:shadow-[0_40px_80px_-40px_rgba(84,39,19,0.5)]"
              >
                {/* Image banner */}
                <button
                  type="button"
                  onClick={openCategory}
                  className="relative block aspect-[16/9] w-full overflow-hidden text-left cursor-pointer sm:aspect-[2/1]"
                  aria-label={`Explore ${category.title}`}
                >
                  <img
                    src={catImage.src}
                    alt={catImage.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full bg-sand ${photoFit(catImage.src)} transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover/card:scale-[1.06]`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-deep/85 via-cocoa-deep/25 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 sm:p-6">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-cream/90 backdrop-blur-sm">
                      <CategoryHeaderIcon categoryId={category.id} />
                    </span>
                    <span className="font-serif text-5xl font-light italic leading-none text-cream/80">
                      {category.number}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <h3 className="font-serif text-[clamp(1.6rem,3vw,2.3rem)] font-medium leading-tight text-cream">
                      {category.title}
                    </h3>
                  </div>
                </button>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <p className="text-[15px] leading-relaxed text-taupe">{category.intro}</p>

                  <ul className="mt-6 divide-y divide-line border-y border-line">
                    {categoryServices.map((service) => (
                      <li key={service.id}>
                        <button
                          type="button"
                          onClick={() => onSelectServiceDetail(service)}
                          className="group/row flex w-full items-center gap-4 py-3.5 text-left cursor-pointer"
                        >
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blush/60 transition-colors duration-300 group-hover/row:bg-blush">
                            <ServiceLineIcon serviceId={service.id} />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[15px] font-medium text-cocoa transition-colors duration-300 group-hover/row:text-clay">
                              {service.title}
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-taupe/80">
                              {service.shortDescription}
                            </span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-taupe/50 transition-all duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-clay" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col items-start gap-4 pt-6 sm:flex-row sm:items-center sm:gap-6">
                    <button type="button" onClick={openCategory} className={buttonClass('outline', 'sm')}>
                      Learn more
                      <ButtonArrow />
                    </button>
                    {onBookService ? (
                      <button
                        type="button"
                        onClick={() => onBookService(primaryService?.title ?? category.title)}
                        className={`${buttonClass('primary', 'sm')} order-first`}
                      >
                        Book an appointment
                      </button>
                    ) : (
                      <a href="#contact" className={`${buttonClass('primary', 'sm')} order-first`}>
                        Book an appointment
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* CTA banner */}
        <Reveal className="mt-10 sm:mt-14">
          <div
            onMouseMove={handleSpotlight}
            className="spotlight relative overflow-hidden rounded-[28px] border border-line bg-white px-6 py-10 sm:px-12 sm:py-12"
          >
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="flex items-start gap-5">
                <div>
                  <h3 className="font-serif text-3xl font-medium italic text-cocoa sm:text-4xl">
                    Your health. Our priority.
                  </h3>
                  <p className="mt-2 max-w-lg text-taupe">
                    Personalised, compassionate care, because every woman deserves the best.
                  </p>
                </div>
              </div>
              <a href="#contact" className={buttonClass('light', 'lg')}>
                Book an appointment
                <ButtonArrow />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function CompactServices({
  onSelectCategoryDetail,
  onSelectServiceDetail,
}: Pick<ServicesSectionProps, 'onSelectCategoryDetail' | 'onSelectServiceDetail'>) {
  return (
    <section id="services" className="relative overflow-hidden bg-cream py-6 sm:py-8 lg:py-10">
      <Container>
        <SectionHeader
          eyebrow="Our Services"
          title="Comprehensive"
          accent="women’s healthcare."
          description="From periods to pregnancy, surgery to wellness: expert, compassionate care at every stage of your journey."
          action={
            <a href="#services" className={buttonClass('outline', 'md')}>
              View all services
              <ButtonArrow />
            </a>
          }
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const count = CLINIC_SERVICES.filter((s) => s.categoryId === category.id).length;
            const img = CATEGORY_IMAGES[category.id];
            const open = () => {
              if (onSelectCategoryDetail) onSelectCategoryDetail(category.id);
              else {
                const first = CLINIC_SERVICES.find((s) => s.categoryId === category.id);
                if (first) onSelectServiceDetail(first);
              }
            };
            return (
              <motion.button
                key={category.id}
                type="button"
                onClick={open}
                aria-label={`Explore ${category.title}: ${count} services`}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
                }}
                className="group relative flex w-[72vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-[26px] border border-line bg-white text-left shadow-[0_18px_50px_-36px_rgba(84,39,19,0.45)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_34px_70px_-36px_rgba(84,39,19,0.55)] cursor-pointer sm:w-[42vw] lg:w-auto lg:max-w-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`absolute inset-0 h-full w-full bg-sand ${photoFit(img.src)} transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-[1.08]`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-deep/80 via-cocoa-deep/10 to-transparent" />
                  <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream/90 backdrop-blur-sm">
                    <CategoryHeaderIcon categoryId={category.id} />
                  </span>
                  <span className="absolute right-4 top-3 font-serif text-3xl font-light italic text-cream/85">
                    {category.number}
                  </span>
                  <span className="absolute bottom-3 left-4 rounded-full bg-cream/90 px-2.5 py-1 text-[11px] font-medium text-cocoa backdrop-blur-sm">
                    {count} services
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-serif text-[1.35rem] font-medium leading-tight text-cocoa">
                    {category.title}
                  </h3>
                  <div className="mt-2 flex-1">
                    <p className="line-clamp-3 text-[13px] leading-relaxed text-taupe">{category.intro}</p>
                  </div>
                  <span className="mt-4 flex items-center justify-between border-t border-line pt-3.5 text-sm font-medium text-cocoa">
                    Explore details
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-sand text-clay transition-all duration-500 group-hover:rotate-45 group-hover:bg-clay group-hover:text-cream">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
