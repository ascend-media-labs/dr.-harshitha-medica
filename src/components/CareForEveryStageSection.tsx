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
}

const CARE_STAGE_CARDS: CareStageCard[] = [
  {
    id: 'pregnancy-care',
    title: 'Pregnancy Care',
    description: 'You’re pregnant, or planning a pregnancy.',
  },
  {
    id: 'normal-delivery-vbac',
    title: 'Normal Delivery & VBAC',
    description: 'You’d like a normal delivery, even after a previous C-section.',
  },
  {
    id: 'high-risk-pregnancy',
    title: 'High-Risk Pregnancy',
    description: 'Your pregnancy needs a little extra care and attention.',
  },
  {
    id: 'postnatal-care',
    title: 'Postnatal Care',
    description: 'You need support after your baby arrives.',
  },
  {
    id: 'womens-health',
    title: "Women's Health",
    description:
      'Your periods are painful or irregular, or you’ve been told you have endometriosis or fibroids.',
  },
  {
    id: 'health-checkups',
    title: 'Health Checkups',
    description: 'It’s time for a checkup, screening or vaccine.',
  },
];

function renderStageIllustration(id: CareStageId, index: number) {
  const floatTransition = {
    duration: 4.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: index * 0.35,
  };

  return (
    <motion.div
      animate={{ y: [0, -4, 0] }}
      transition={floatTransition}
      className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#FBF1E6] to-[#F3DFCE]/70 border border-[#8E4E34]/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] shrink-0 overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute w-16 h-16 rounded-full bg-[#F2D5BF]/60 blur-md"
      />

      {id === 'pregnancy-care' && (
        <svg
          viewBox="0 0 110 120"
          className="relative z-10 w-22 h-22 sm:w-24 sm:h-24"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="care-preg-tint" x1="25%" y1="10%" x2="85%" y2="90%">
              <stop offset="0%" stopColor="#FCEEE4" />
              <stop offset="100%" stopColor="#F2D4C0" />
            </linearGradient>
          </defs>
          <motion.path
            d="M53 12C43 12 36 20 35 30C34 38 30 43 29 49C28 54 32 58 37 60C36 66 35 73 36 80C37 87 40 93 38 106H72C73 99 81 92 84 82C86 73 83 64 76 59C73 57 70 56 69 54C73 51 74 46 71 42C68 38 62 35 61 31C61 28 65 27 66 24C67 21 65 18 64 15C62 13 58 12 53 12Z"
            fill="url(#care-preg-tint)"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          />
          <motion.path
            d="M64 16C61 12 55 11 49 12C40 14 35 22 35 32C35 39 30 44 29 50C28 55 32 59 37 60"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />
          <motion.path
            d="M64 16C65 18.5 65.5 21 67 23C67.5 23.8 67 24.6 66 25C66 26.8 65.5 28.5 64 29.5C62 30.5 60.5 30.5 59.5 30C59.5 33 60.5 35.5 63 37.5C68 41.5 73 45 73.5 49.5C74 53 71 55.5 68.5 56"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />
          <motion.path
            d="M46 37C39 40 36 47 36 56V76C36 81 39 84 44 86L68 92M49 52V71C49 74 51 76 54 77L69 81C73 82 75 84 74 87C73 89.5 70 91 67 91.5M75 61C82 66 86 74 84 83C82 91 75 97 72 101"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />
        </svg>
      )}

      {id === 'normal-delivery-vbac' && (
        <svg
          viewBox="0 0 110 110"
          className="relative z-10 w-20 h-20 sm:w-24 sm:h-24"
          fill="none"
          aria-hidden="true"
        >
          {/* Swaddled Newborn & Protective Hands */}
          <motion.ellipse
            cx="55"
            cy="35"
            rx="14"
            ry="13"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          />
          <motion.path
            d="M49 34C50 35.5 51.5 35.5 52.5 34M57.5 34C58.5 35.5 60 35.5 61 34"
            stroke="#9A583D"
            strokeWidth="1.4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />
          <motion.path
            d="M39 46C35 55 37 73 43 83C47 89 63 89 67 83C73 73 75 55 71 46C67 48 61 50 55 50C49 50 43 48 39 46Z"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />
          <motion.path
            d="M40 58L69 70M70 57L42 71"
            stroke="#9A583D"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.7"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          />
        </svg>
      )}

      {id === 'high-risk-pregnancy' && (
        <svg
          viewBox="0 0 110 110"
          className="relative z-10 w-20 h-20 sm:w-24 sm:h-24"
          fill="none"
          aria-hidden="true"
        >
          {/* Protective Heart with Maternal Pulse Line */}
          <motion.path
            d="M55 88C55 88 22 67 22 42C22 29 32 20 43 20C49.5 20 53 23.5 55 27C57 23.5 60.5 20 67 20C78 20 88 29 88 42C88 67 55 88 55 88Z"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95 }}
          />
          <motion.path
            d="M27 50H41L46 39L53 60L59 44L64 50H83"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          />
        </svg>
      )}

      {id === 'postnatal-care' && (
        <svg
          viewBox="0 0 110 110"
          className="relative z-10 w-20 h-20 sm:w-24 sm:h-24"
          fill="none"
          aria-hidden="true"
        >
          {/* Mother Holding Newborn */}
          <motion.circle
            cx="48"
            cy="28"
            r="11"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          />
          <motion.circle
            cx="68"
            cy="43"
            r="7.5"
            fill="#FCEEE4"
            stroke="#9A583D"
            strokeWidth="1.6"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          />
          <motion.path
            d="M32 88C32 68 37 48 48 45C56 43 62 50 67 57C74 58 80 65 78 75C76 83 70 88 62 88H32Z"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95 }}
          />
          <motion.path
            d="M44 58C48 67 57 71 68 69"
            stroke="#9A583D"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          />
        </svg>
      )}

      {id === 'womens-health' && (
        <svg
          viewBox="0 0 120 96"
          className="relative z-10 w-22 h-18 sm:w-24 sm:h-20"
          fill="none"
          aria-hidden="true"
        >
          <motion.ellipse
            cx="24"
            cy="38"
            rx="9"
            ry="6.5"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.6"
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          />
          <motion.ellipse
            cx="96"
            cy="38"
            rx="9"
            ry="6.5"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.6"
            initial={{ scale: 0.7, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          />
          <motion.path
            d="M44 26C36 20 22 18 16 24C12 28 13 33 16 35M76 26C84 20 98 18 104 24C108 28 107 33 104 35"
            stroke="#9A583D"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          />
          <motion.path
            d="M43 26C48 22 72 22 77 26C79 34 73 48 66 57L64 76C64 79 56 79 56 76L54 57C47 48 41 34 43 26Z"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.95 }}
          />
          <path
            d="M50 31C54 29 66 29 70 31C68 38 64 47 60 54C56 47 52 38 50 31Z"
            fill="#FDF8F2"
            stroke="#9A583D"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {id === 'health-checkups' && (
        <svg
          viewBox="0 0 110 110"
          className="relative z-10 w-20 h-20 sm:w-24 sm:h-24"
          fill="none"
          aria-hidden="true"
        >
          {/* Preventive Medical Shield & Stethoscope Check */}
          <motion.path
            d="M55 18L82 29V52C82 70 70 84 55 91C40 84 28 70 28 52V29L55 18Z"
            fill="#F6E4D8"
            stroke="#9A583D"
            strokeWidth="1.7"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          />
          <motion.path
            d="M43 54L51 62L68 45"
            stroke="#9A583D"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.25 }}
          />
        </svg>
      )}
    </motion.div>
  );
}

export default function CareForEveryStageSection() {
  return (
    <section
      id="care-stages"
      className="py-3 sm:py-4 lg:py-5 bg-[#FDFBF2] border-b border-[#542713]/10"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header + Primary CTA */}
        <div className="mb-4 sm:mb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-semibold tracking-[0.12em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
                <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
                <span>Care for Every Stage</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-[#542713] leading-tight sm:whitespace-nowrap">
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

        {/* 6 Horizontal Animated Line-Art Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {CARE_STAGE_CARDS.map((card, index) => {
            const cardNumber = String(index + 1).padStart(2, '0');
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
                whileHover={{ y: -4 }}
                className="relative flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-[#FCF6EE] to-[#F8ECE0] border border-[#542713]/14 shadow-[0_6px_24px_rgba(84,39,19,0.05)] hover:shadow-[0_16px_36px_rgba(84,39,19,0.11)] hover:border-[#8E4E34]/35 transition-shadow duration-300 group overflow-hidden"
              >
                {/* Top-Right Editorial Number */}
                <span className="absolute top-3 right-3.5 text-[10px] font-semibold tabular-nums tracking-wider text-[#8E4E34]/60">
                  {cardNumber}
                </span>

                {/* Left Column: Animated Editorial Illustration Medallion */}
                <div className="transition-transform duration-300 group-hover:scale-[1.04]">
                  {renderStageIllustration(card.id, index)}
                </div>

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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
