import { ClipboardCheck, MessageCircleHeart, Stethoscope, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { ButtonArrow, Container, EASE, Reveal, SectionHeader, buttonClass } from './ui';

const FIRST_VISIT_STEPS = [
  {
    number: '01',
    title: 'We talk',
    description: 'Tell me what’s on your mind, at your pace. Everything stays private.',
    icon: MessageCircleHeart,
  },
  {
    number: '02',
    title: 'We find out',
    description:
      'If needed, a gentle examination, ultrasound or tests to understand what’s going on, or how your pregnancy is progressing.',
    icon: Stethoscope,
  },
  {
    number: '03',
    title: 'We plan',
    description:
      'I’ll explain what I’ve found and walk you through your options, step by step.',
    icon: ClipboardCheck,
  },
];

export default function FirstVisitSection() {
  return (
    <section id="first-visit" className="relative overflow-hidden bg-white pb-8 pt-6 sm:pb-8 sm:pt-7 lg:pb-10 lg:pt-8">
      <Container>
        <SectionHeader
          align="center"
          eyebrow="Your First Visit"
          title="Nervous about your first visit?"
          accent="That’s okay."
          singleLine
          description="A calm, three-step consultation designed to put you at ease."
        />

        <div className="relative">
          {/* Connecting line (desktop) */}
          <svg
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-[44px] hidden h-2 w-[66.66%] md:block"
            viewBox="0 0 100 2"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="1"
              x2="100"
              y2="1"
              stroke="#C9A96E"
              strokeWidth="1"
              strokeDasharray="1.5 1.5"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
            />
          </svg>

          <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
            {FIRST_VISIT_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.25, ease: EASE }}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="relative">
                    <motion.span
                      aria-hidden="true"
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 + index * 0.25, ease: EASE }}
                      className="absolute -inset-3 rounded-full border border-dashed border-gold/50 transition-transform duration-[1.5s] group-hover:rotate-180"
                    />
                    <span className="relative grid h-[88px] w-[88px] place-items-center rounded-full bg-cocoa text-gold shadow-[0_20px_40px_-15px_rgba(46,20,8,0.6)] transition-all duration-500 group-hover:bg-clay group-hover:text-cream">
                      <Icon className="h-8 w-8 stroke-[1.4]" />
                    </span>
                    <span className="absolute -right-2 -top-1 grid h-8 w-8 place-items-center rounded-full bg-cream text-xs font-semibold tabular-nums text-clay ring-1 ring-line">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-8 font-serif text-3xl font-medium text-cocoa">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-taupe">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <Reveal className="mt-8 sm:mt-10">
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 rounded-[28px] border border-line bg-sand/60 px-6 py-6 sm:flex-row sm:px-8">
            <div className="flex items-center gap-4 text-center sm:text-left">
              <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-clay sm:grid">
                <Users className="h-5 w-5" />
              </span>
              <p className="font-serif text-xl italic text-cocoa sm:text-2xl">
                You’re welcome to bring your partner, mother or a friend along.
              </p>
            </div>
            <a href="#contact" className={buttonClass('primary', 'md')}>
              Book an appointment
              <ButtonArrow />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
