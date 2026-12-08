import { ArrowUpRight, MessageSquareHeart } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ButtonArrow,
  Container,
  SectionHeader,
  buttonClass,
  fadeUpChild,
  handleSpotlight,
  staggerParent,
} from './ui';

interface CareStageCard {
  id: string;
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
}

const CARE_STAGE_CARDS: CareStageCard[] = [
  {
    id: 'pregnancy-care',
    title: 'Pregnancy Care',
    description: 'You’re pregnant, or planning a pregnancy.',
    iconSrc: '/assets/care_pregnancy_3d.png',
    iconAlt: '3D sculptural icon representing Pregnancy Care',
  },
  {
    id: 'normal-delivery-vbac',
    title: 'Normal Delivery & VBAC',
    description: 'You’d like a normal delivery, even after a previous C-section.',
    iconSrc: '/assets/care_normal_delivery_3d.png',
    iconAlt: '3D render icon representing Normal Delivery & VBAC',
  },
  {
    id: 'high-risk-pregnancy',
    title: 'High-Risk Pregnancy',
    description: 'Your pregnancy needs a little extra care and attention.',
    iconSrc: '/assets/care_high_risk_3d.png',
    iconAlt: '3D medical icon representing High-Risk Pregnancy care',
  },
  {
    id: 'postnatal-care',
    title: 'Postnatal Care',
    description: 'You need support after your baby arrives.',
    iconSrc: '/assets/care_postnatal_3d.png',
    iconAlt: '3D sculptural icon representing Postnatal Care',
  },
  {
    id: 'womens-health',
    title: "Women's Health",
    description:
      'Your periods are painful or irregular, or you’ve been told you have endometriosis or fibroids.',
    iconSrc: '/assets/care_womens_health_3d.png',
    iconAlt: "3D anatomical icon representing Women's Health",
  },
  {
    id: 'health-checkups',
    title: 'Health Checkups',
    description: 'It’s time for a checkup, screening or vaccine.',
    iconSrc: '/assets/care_health_checkups_3d.png',
    iconAlt: '3D medical icon representing Health Checkups',
  },
];

export default function CareForEveryStageSection() {
  return (
    <section id="care-stages" className="relative overflow-hidden bg-cream py-10 sm:py-12 lg:py-14">
      <Container>
        <SectionHeader
          eyebrow="Care for Every Stage"
          title="Whatever brings you here,"
          accent="you’re welcome."
          singleLine
          description="Whether you’re expecting a baby, hoping to start a family, or simply have a question about your health, you deserve a doctor who listens, explains things simply and makes you feel at ease."
          action={
            <a href="#contact" className={buttonClass('dark', 'md')}>
              <MessageSquareHeart className="h-4 w-4 text-gold" />
              Talk to Dr. Harshitha
              <ButtonArrow />
            </a>
          }
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 pt-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {CARE_STAGE_CARDS.map((card, index) => (
            <motion.a
              key={card.id}
              href="#contact"
              variants={fadeUpChild}
              onMouseMove={handleSpotlight}
              className="spotlight group relative flex w-[46vw] max-w-[200px] shrink-0 snap-start flex-col overflow-hidden rounded-[22px] border border-line bg-white/70 p-4 transition-all duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:border-clay/30 hover:bg-white hover:shadow-[0_24px_48px_-26px_rgba(84,39,19,0.35)] sm:w-[30vw] lg:w-auto lg:max-w-none xl:p-5"
            >
              <div className="flex items-start justify-between">
                <div className="relative grid h-16 w-16 place-items-center xl:h-[72px] xl:w-[72px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-1.5 rounded-full bg-blush/80 blur-lg transition-all duration-500 group-hover:scale-125 group-hover:bg-tan/60"
                  />
                  <motion.img
                    src={card.iconSrc}
                    alt={card.iconAlt}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.35,
                    }}
                    className="relative h-16 w-16 max-w-none object-contain drop-shadow-[0_10px_14px_rgba(84,39,19,0.22)] xl:h-[72px] xl:w-[72px] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                  />
                </div>
                <span className="font-serif text-xs italic text-taupe/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-lg font-medium leading-tight text-cocoa xl:text-xl">
                {card.title}
              </h3>
              <p className="mt-1.5 flex-1 text-[13px] leading-snug text-taupe">
                {card.description}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="text-xs font-medium text-cocoa">Talk to doctor</span>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-line text-cocoa transition-all duration-500 group-hover:rotate-45 group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
