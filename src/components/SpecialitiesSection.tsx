import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_SPECIALITIES, type SpecialityItem } from '../data/clinicData';

interface SpecialitiesSectionProps {
  isStandalone?: boolean;
}

function renderAnimatedIllustration(iconName: SpecialityItem['iconName'], index: number) {
  const floatTransition = {
    duration: 4.5,
    repeat: Infinity,
    ease: 'easeInOut' as const,
    delay: index * 0.45,
  };

  switch (iconName) {
    case 'stethoscope':
      return (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={floatTransition}
          className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#FBF1E6] to-[#F3DFCE]/70 border border-[#8E4E34]/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] shrink-0 overflow-hidden"
        >
          {/* Ambient breathing halo */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.4, 0.75, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-16 h-16 rounded-full bg-[#F2D5BF]/60 blur-md"
          />

          <svg
            viewBox="0 0 120 96"
            className="relative z-10 w-22 h-18 sm:w-24 sm:h-20"
            fill="none"
            aria-hidden="true"
          >
            {/* Left & Right Ovaries */}
            <motion.ellipse
              cx="24"
              cy="38"
              rx="9"
              ry="6.5"
              fill="#F6E4D8"
              stroke="#8E4E34"
              strokeWidth="1.6"
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
            />
            <motion.ellipse
              cx="96"
              cy="38"
              rx="9"
              ry="6.5"
              fill="#F6E4D8"
              stroke="#8E4E34"
              strokeWidth="1.6"
              initial={{ scale: 0.7, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
            />
            {/* Fallopian Tubes & Fimbriae */}
            <motion.path
              d="M44 26C36 20 22 18 16 24C12 28 13 33 16 35M43 32C35 27 24 25 18 29"
              stroke="#8E4E34"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
            <motion.path
              d="M76 26C84 20 98 18 104 24C108 28 107 33 104 35M77 32C85 27 96 25 102 29"
              stroke="#8E4E34"
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
            {/* Uterus Body & Cervix */}
            <motion.path
              d="M43 26C48 22 72 22 77 26C79 34 73 48 66 57L64 76C64 79 56 79 56 76L54 57C47 48 41 34 43 26Z"
              fill="#F6E4D8"
              stroke="#8E4E34"
              strokeWidth="1.7"
              strokeLinejoin="round"
              initial={{ pathLength: 0, fillOpacity: 0 }}
              whileInView={{ pathLength: 1, fillOpacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
            {/* Inner Uterine Cavity */}
            <path
              d="M50 31C54 29 66 29 70 31C68 38 64 47 60 54C56 47 52 38 50 31Z"
              fill="#FDF8F2"
              stroke="#8E4E34"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <path
              d="M60 54V74"
              stroke="#8E4E34"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>
      );

    case 'baby':
      return (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={floatTransition}
          className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#FBF1E6] to-[#F3DFCE]/70 border border-[#8E4E34]/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] shrink-0 overflow-hidden"
        >
          {/* Warm Maternal Pulse Halo */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [0.9, 1.12, 0.9], opacity: [0.45, 0.8, 0.45] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-16 h-16 rounded-full bg-[#F2D5BF]/65 blur-md"
          />

          <svg
            viewBox="0 0 110 120"
            className="relative z-10 w-22 h-22 sm:w-24 sm:h-24"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="preg-tint" x1="25%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#FCEEE4" />
                <stop offset="100%" stopColor="#F2D4C0" />
              </linearGradient>
            </defs>

            {/* Body & Hair Soft Fill */}
            <motion.path
              d="M53 12C43 12 36 20 35 30C34 38 30 43 29 49C28 54 32 58 37 60C36 66 35 73 36 80C37 87 40 93 38 106H72C73 99 81 92 84 82C86 73 83 64 76 59C73 57 70 56 69 54C73 51 74 46 71 42C68 38 62 35 61 31C61 28 65 27 66 24C67 21 65 18 64 15C62 13 58 12 53 12Z"
              fill="url(#preg-tint)"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.2 }}
            />

            {/* Outer Hair Silhouette Sweeping to Back */}
            <motion.path
              d="M64 16C61 12 55 11 49 12C40 14 35 22 35 32C35 39 30 44 29 50C28 55 32 59 37 60"
              stroke="#9A583D"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />

            {/* Inner Hairline Wave & Ear */}
            <motion.path
              d="M64 16C59 19 56 22 50 23C46 24 44 27 45 30C46 31.5 47 32 48 31.5"
              stroke="#9A583D"
              strokeWidth="1.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
            />

            {/* Facial Profile (Forehead, Nose, Chin, Neck) & Bust */}
            <motion.path
              d="M64 16C65 18.5 65.5 21 67 23C67.5 23.8 67 24.6 66 25C66 26.8 65.5 28.5 64 29.5C62 30.5 60.5 30.5 59.5 30C59.5 33 60.5 35.5 63 37.5C68 41.5 73 45 73.5 49.5C74 53 71 55.5 68.5 56"
              stroke="#9A583D"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
            />

            {/* Shoulder & Back of Arm to Hip */}
            <motion.path
              d="M46 37C39 40 36 47 36 56V76C36 81 39 84 44 86L68 92"
              stroke="#9A583D"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
            />

            {/* Lower Back / Hip Cut */}
            <motion.path
              d="M43 86C41 92 39 99 38 106"
              stroke="#9A583D"
              strokeWidth="1.7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
            />

            {/* Inner Arm & Lower Hand Cradling Bump */}
            <motion.path
              d="M49 52V71C49 74 51 76 54 77L69 81C73 82 75 84 74 87C73 89.5 70 91 67 91.5"
              stroke="#9A583D"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.25, ease: 'easeOut' }}
            />

            {/* Upper Hand Resting Above Bump & Belly Curve */}
            <motion.path
              d="M71 58C75 59 77 61.5 75.5 64C74 66 71.5 65.5 70 64.5"
              stroke="#9A583D"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.35 }}
            />
            <motion.path
              d="M75 61C82 66 86 74 84 83C82 91 75 97 72 101C71 102.5 70.5 104.5 70.5 106"
              stroke="#9A583D"
              strokeWidth="1.7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
            />
          </svg>
        </motion.div>
      );

    case 'microscope':
      return (
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={floatTransition}
          className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-[#FBF1E6] to-[#F3DFCE]/70 border border-[#8E4E34]/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] shrink-0 overflow-hidden"
        >
          {/* Ambient breathing halo */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.4, 0.75, 0.4] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-16 h-16 rounded-full bg-[#F2D5BF]/60 blur-md"
          />

          <motion.svg
            viewBox="0 0 120 96"
            className="relative z-10 w-22 h-18 sm:w-24 sm:h-20"
            fill="none"
            aria-hidden="true"
            whileHover={{ rotate: 4 }}
            transition={{ type: 'spring', stiffness: 200, damping: 16 }}
          >
            <g transform="rotate(-32 60 48)">
              {/* Ergonomic Handle */}
              <motion.path
                d="M12 44H28L33 41H40V55H33L28 52H12C9.5 52 8 50 8 48C8 46 9.5 44 12 44Z"
                fill="#F6E4D8"
                stroke="#8E4E34"
                strokeWidth="1.6"
                strokeLinejoin="round"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                whileInView={{ pathLength: 1, fillOpacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: 'easeOut' }}
              />
              {/* Insufflation Valve Port */}
              <motion.path
                d="M40 43H52V53H40V43Z"
                fill="#F6E4D8"
                stroke="#8E4E34"
                strokeWidth="1.6"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              />
              <motion.path
                d="M46 53V64L53 69"
                stroke="#8E4E34"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.25 }}
              />
              <circle
                cx="54"
                cy="70"
                r="2.5"
                fill="#F6E4D8"
                stroke="#8E4E34"
                strokeWidth="1.5"
              />
              {/* Precision Shaft & Tip */}
              <motion.path
                d="M52 46H96L106 48L96 50H52"
                fill="#F6E4D8"
                stroke="#8E4E34"
                strokeWidth="1.6"
                strokeLinejoin="round"
                initial={{ pathLength: 0, fillOpacity: 0 }}
                whileInView={{ pathLength: 1, fillOpacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.95, delay: 0.15, ease: 'easeOut' }}
              />
            </g>
          </motion.svg>
        </motion.div>
      );
  }
}

const SPECIALITY_SERVICE_LINKS: Record<string, string> = {
  'gynaecology-care': '#services',
  'pregnancy-care': '#services',
  'laparoscopic-surgery': '#services',
};

export default function SpecialitiesSection({
  isStandalone = false,
}: SpecialitiesSectionProps) {
  return (
    <section
      id="specialities"
      className={`bg-[#FDFBF2] border-b border-[#542713]/10 ${
        isStandalone
          ? 'py-5 sm:py-6 lg:py-8 min-h-[calc(100svh-66px)] lg:min-h-[calc(100svh-78px)] flex flex-col justify-center'
          : 'py-2.5 sm:py-3 lg:py-4'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Single-Line Section Heading & Subheading */}
        <div className="mb-2.5 sm:mb-3">
          <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A] mb-1">
            Core Pillars of Practice
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] font-semibold text-[#542713] leading-tight sm:whitespace-nowrap">
            Our Specialities
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6E4B3A] leading-relaxed lg:whitespace-nowrap">
            Focused clinical expertise across gynaecology, maternity support, and minimally
            invasive laparoscopic surgical care.
          </p>
        </div>

        {/* Three Animated Editorial Line-Art Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {CLINIC_SPECIALITIES.map((item, index) => {
            const detailHref = SPECIALITY_SERVICE_LINKS[item.id] ?? '#services';
            const cardNumber = String(index + 1).padStart(2, '0');
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.5, delay: index * 0.12, ease: 'easeOut' }}
                className="group h-full"
              >
                <div className="relative h-full flex items-center gap-4 sm:gap-5 p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FFFDF9] via-[#FCF6EE] to-[#F8ECE0] border border-[#542713]/14 shadow-[0_6px_24px_rgba(84,39,19,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_16px_36px_rgba(84,39,19,0.11)] group-hover:border-[#8E4E34]/35 transition-all duration-300 overflow-hidden">
                {/* Top-Right Subtle Editorial Number */}
                <span className="absolute top-3 right-3.5 text-[10px] font-semibold tabular-nums tracking-wider text-[#8E4E34]/60">
                  {cardNumber}
                </span>

                {/* Left Column: Animated Editorial Illustration Medallion */}
                <div className="transition-transform duration-300 group-hover:scale-[1.04]">
                  {renderAnimatedIllustration(item.iconName, index)}
                </div>

                {/* Right Column: Title, Concise Summary & Learn More Pill */}
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#542713] leading-snug mb-1 lg:whitespace-nowrap">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#6E4B3A] leading-relaxed mb-3 line-clamp-3 text-left">
                    {item.description}
                  </p>

                  <a
                    href={detailHref}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#542713]/12 text-xs font-semibold text-[#542713] shadow-sm group-hover:bg-[#542713] group-hover:text-[#FDFBF2] group-hover:border-[#542713] transition-colors duration-200 self-start"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </div>
                </div>
              </motion.article>
            );
          })}
        </div>
        {/* Extra Standalone Content: Clinical Focus Breakdown */}
        {isStandalone && (
          <div className="mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
            {CLINIC_SPECIALITIES.map((item) => (
              <div
                key={`${item.id}-highlights`}
                className="p-4 sm:p-5 rounded-2xl bg-white border border-[#542713]/12 shadow-[0_4px_16px_rgba(84,39,19,0.04)]"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E4E34] mb-2">
                  {item.title} · Key Focus
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-[#542713]/90">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#8E4E34] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
