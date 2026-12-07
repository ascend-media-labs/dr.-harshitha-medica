import { ArrowUpRight, CalendarCheck, Clock, FileText, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_CONTACT, CLINIC_SERVICES, type ServiceItem } from '../data/clinicData';
import PageBreadcrumb from './PageBreadcrumb';
import { ServiceLineIcon } from './ServiceIcons';
import {
  AnimatedWords,
  ButtonArrow,
  Container,
  EASE,
  Eyebrow,
  Reveal,
  buttonClass,
  fadeUpChild,
  staggerParent,
} from './ui';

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
  const sameCategory = CLINIC_SERVICES.filter(
    (s) => s.id !== service.id && s.categoryId === service.categoryId
  );
  const others = CLINIC_SERVICES.filter(
    (s) => s.id !== service.id && s.categoryId !== service.categoryId
  );
  const otherServices = [...sameCategory, ...others].slice(0, 3);

  return (
    <div className="bg-cream">
      <PageBreadcrumb onBack={onBackToServices} trail={service.title} />

      {/* Hero */}
      <section className="pb-10 pt-6 sm:pb-12 sm:pt-8">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <Eyebrow>{service.categoryLabel}</Eyebrow>
              </motion.div>
              <h1 className="mt-6 font-serif text-[clamp(2.4rem,5.5vw,4.5rem)] font-medium leading-[1.02] text-cocoa">
                <AnimatedWords text={service.title} immediate delay={0.15} />
              </h1>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
                className="mt-6 text-lg leading-relaxed text-taupe"
              >
                {service.overview}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55, ease: EASE }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <button
                  type="button"
                  onClick={() => onBookConsultation(service.title)}
                  className={buttonClass('primary', 'lg')}
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book this consultation
                </button>
                <button type="button" onClick={onBackToServices} className={buttonClass('outline', 'lg')}>
                  View all services
                </button>
              </motion.div>
            </div>

            <div className="relative lg:col-span-6">
              <motion.div
                initial={{ clipPath: 'inset(12% 12% 12% 12% round 32px)', opacity: 0 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0% round 32px)', opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
                className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-sand"
              >
                <motion.img
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, delay: 0.2, ease: EASE }}
                  src={service.image}
                  alt={service.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
                className="absolute -bottom-6 left-4 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(84,39,19,0.5)] backdrop-blur-xl sm:left-8"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-blush">
                  <ServiceLineIcon serviceId={service.id} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-taupe">
                    With Dr. P. Harshitha
                  </span>
                  <span className="block text-sm font-semibold text-cocoa">MBBS, MS (OBG), FMAS</span>
                </span>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>

      {/* Details */}
      <section className="bg-white py-10 sm:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-tight text-cocoa">
                  What to expect during your <span className="italic text-clay">consultation</span>
                </h2>
              </Reveal>
              <motion.ol
                variants={staggerParent}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="mt-10 space-y-4"
              >
                {service.whatToExpect.map((point, idx) => (
                  <motion.li
                    key={point}
                    variants={fadeUpChild}
                    className="group flex items-start gap-5 rounded-[24px] border border-line bg-cream/50 p-5 transition-all duration-500 hover:border-clay/30 hover:bg-white hover:shadow-[0_24px_50px_-30px_rgba(84,39,19,0.4)] sm:p-6"
                  >
                    <span className="font-serif text-4xl font-light italic leading-none text-clay/70 transition-colors group-hover:text-clay">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="pt-1 text-[16px] leading-relaxed text-cocoa">{point}</span>
                  </motion.li>
                ))}
              </motion.ol>

              <Reveal delay={0.1}>
                <div className="mt-10 flex items-start gap-5 rounded-[24px] bg-sand/70 p-6 sm:p-8">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-clay">
                    <ShieldCheck className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-cocoa">
                      Patient-centred care approach
                    </h3>
                    <p className="mt-2 leading-relaxed text-taupe">
                      Every consultation with Dr. Harshitha is conducted in a private, unhurried
                      environment. Bring prior medical reports, ultrasound scans, or a list of
                      questions so every aspect of your care plan is explained clearly.
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sticky booking card */}
            <div className="lg:col-span-5">
              <Reveal delay={0.15} className="lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-[32px] bg-cocoa p-8 text-cream sm:p-10">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-clay/40 blur-3xl" />
                  <p className="relative text-[11px] font-medium uppercase tracking-[0.22em] text-gold">
                    Ready to schedule?
                  </p>
                  <h3 className="relative mt-3 font-serif text-3xl font-medium leading-tight">
                    Book a private consultation
                    <span className="mt-1 block italic text-gold">{service.title}</span>
                  </h3>
                  <ul className="relative mt-7 space-y-4 text-[15px] text-cream/80">
                    <li className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-gold" />
                      {CLINIC_CONTACT.hours}
                    </li>
                    <li className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-gold" />
                      Bring previous reports &amp; scans
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => onBookConsultation(service.title)}
                    className={`${buttonClass('light', 'lg')} relative mt-8 w-full`}
                  >
                    Request appointment
                    <ButtonArrow />
                  </button>
                  <a
                    href={CLINIC_CONTACT.telHref}
                    className="relative mt-4 block text-center text-sm tabular-nums text-cream/60 hover:text-cream"
                  >
                    or call {CLINIC_CONTACT.phone}
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Related */}
      <section className="bg-cream py-10 sm:py-12">
        <Container>
          <Reveal>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium text-cocoa">
                Explore <span className="italic text-clay">related care</span>
              </h2>
              <button
                type="button"
                onClick={onBackToServices}
                className="group inline-flex items-center gap-2 text-sm font-medium text-cocoa cursor-pointer"
              >
                View all {CLINIC_SERVICES.length} services
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
              </button>
            </div>
          </Reveal>

          <motion.div
            variants={staggerParent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {otherServices.map((item) => (
              <motion.button
                key={item.id}
                variants={fadeUpChild}
                type="button"
                onClick={() => onSelectOtherService(item)}
                className="group flex flex-col overflow-hidden rounded-[28px] border border-line bg-white text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(84,39,19,0.45)] cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-[1.07]"
                  />
                  <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-cocoa opacity-0 transition-all duration-500 group-hover:rotate-45 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-clay">
                    {item.categoryLabel}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-cocoa">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-taupe">
                    {item.shortDescription}
                  </p>
                </div>
              </motion.button>
            ))}
          </motion.div>
        </Container>
      </section>
    </div>
  );
}
