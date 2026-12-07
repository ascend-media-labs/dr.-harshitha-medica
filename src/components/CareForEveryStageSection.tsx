import { ArrowRight, MessageSquareHeart } from 'lucide-react';
import { motion } from 'motion/react';

type CareStageId =
  | 'pregnancy-care'
  | 'normal-delivery-vbac'
  | 'high-risk-pregnancy'
  | 'postnatal-care'
  | 'womens-health'
  | 'health-checkups';

interface CareStageCard {
  id: CareStageId;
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
    <section
      id="care-stages"
      className="py-3 sm:py-3.5 lg:py-4 bg-[#FDFBF2] border-b border-[#542713]/10"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header + Primary CTA */}
        <div className="mb-4 sm:mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
                <span>Care for Every Stage</span>
              </div>
              <h2 className="font-serif text-[clamp(2rem,2.5vw,2.5rem)] font-medium text-[#542713] leading-tight sm:whitespace-nowrap">
                Whatever brings you here, you&apos;re welcome.
              </h2>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#3B1A0B] border border-[#C9A96E]/60 text-[#FDFBF2] text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#542713] transition-colors self-start sm:self-auto shrink-0 whitespace-nowrap"
            >
              <MessageSquareHeart className="w-4 h-4 text-[#EFE8D8]" />
              <span>Talk to Dr. Harshitha</span>
            </a>
          </div>

          <p className="mt-1.5 text-xs sm:text-[13px] text-[#6E4B3A] leading-relaxed lg:whitespace-nowrap">
            Whether you&apos;re expecting a baby, hoping to start a family, or simply have a
            question about your health, you deserve a doctor who listens, explains things
            simply and makes you feel at ease.
          </p>
        </div>

        {/* 6 Horizontal Cards with Transparent 3D PNG Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {CARE_STAGE_CARDS.map((card, index) => {
            const cardNumber = String(index + 1).padStart(2, '0');
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                className="group h-full"
              >
                <div className="relative h-full flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-[#FCF6EE] to-[#F8ECE0] border border-[#542713]/14 shadow-[0_6px_24px_rgba(84,39,19,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_16px_36px_rgba(84,39,19,0.11)] group-hover:border-[#8E4E34]/35 transition-all duration-300 overflow-hidden">
                {/* Top-Right Editorial Number */}
                <span className="absolute top-3 right-3.5 text-[10px] font-semibold tabular-nums tracking-wider text-[#8E4E34]/60">
                  {cardNumber}
                </span>

                {/* Left Column: Floating Transparent 3D PNG */}
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.35,
                  }}
                  className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 shrink-0"
                >
                  <div
                    aria-hidden="true"
                    className="absolute w-18 h-18 rounded-full bg-[#EADCC8]/70 blur-lg"
                  />
                  <img
                    src={card.iconSrc}
                    alt={card.iconAlt}
                    className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 object-contain drop-shadow-[0_10px_18px_rgba(94,59,46,0.18)] transition-transform duration-300 group-hover:scale-105 select-none"
                  />
                </motion.div>

                {/* Right Column: Title, Description & Talk to Dr. Harshitha Pill */}
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542713] leading-snug mb-1">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#6E4B3A] leading-relaxed mb-3 text-justify">
                    {card.description}
                  </p>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#542713]/12 text-xs font-semibold text-[#542713] shadow-sm group-hover:bg-[#542713] group-hover:text-[#FDFBF2] group-hover:border-[#542713] transition-colors duration-200 self-start whitespace-nowrap"
                  >
                    <span>Talk to Dr. Harshitha</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
