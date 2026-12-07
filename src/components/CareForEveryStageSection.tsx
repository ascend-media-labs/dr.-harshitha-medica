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
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {CARE_STAGE_CARDS.map((card, index) => (
            <motion.a
              key={card.id}
              href="#contact"
              variants={fadeUpChild}
              onMouseMove={handleSpotlight}
              className="spotlight group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white/70 p-7 sm:p-8 transition-all duration-500 ease-[var(--ease-premium)] hover:-translate-y-1.5 hover:border-clay/30 hover:bg-white hover:shadow-[0_30px_60px_-28px_rgba(84,39,19,0.35)]"
            >
              <div className="flex items-start justify-between">
                <div className="relative grid h-24 w-24 place-items-center">
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full bg-blush/80 blur-xl transition-all duration-500 group-hover:scale-125 group-hover:bg-tan/60"
                  />
                  <motion.img
                    src={card.iconSrc}
                    alt={card.iconAlt}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: index * 0.35,
                    }}
                    className="relative h-24 w-24 object-contain drop-shadow-[0_14px_20px_rgba(84,39,19,0.22)] transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                  />
                </div>
                <span className="font-serif text-sm italic text-taupe/60">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-[1.7rem] font-medium leading-tight text-cocoa">
                {card.title}
              </h3>
              <p className="mt-3 flex-1 text-[15px] leading-relaxed text-taupe">
                {card.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-line pt-5">
                <span className="text-sm font-medium text-cocoa">Talk to Dr. Harshitha</span>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-cocoa transition-all duration-500 group-hover:rotate-45 group-hover:border-clay group-hover:bg-clay group-hover:text-cream">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
