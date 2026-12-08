import { ClipboardCheck, MessageCircleHeart, Stethoscope, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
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
  const stepsRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stepsRef, { once: true, amount: 0.4 });
  const [active, setActive] = useState(-1);
  const [hovering, setHovering] = useState(false);

  // Highlight the steps one after another (01 → 02 → 03) once visible; hover pauses it.
  useEffect(() => {
    if (!inView || hovering) return;
    const first = window.setTimeout(() => setActive((a) => (a < 0 ? 0 : a)), 1200);
    const loop = window.setInterval(() => setActive((a) => (a + 1) % FIRST_VISIT_STEPS.length), 2400);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(loop);
    };
  }, [inView, hovering]);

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

        <div ref={stepsRef} className="relative">
          {/* Journey line (desktop): track + progress fill + travelling glow */}
          <div
            aria-hidden="true"
            className="absolute left-[16.66%] right-[16.66%] top-[44px] hidden h-[2px] md:block"
          >
            <div className="absolute inset-0 rounded-full bg-line" />
            <motion.div
              className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-gold via-clay to-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: inView ? 1 : 0 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
            />
            {inView && (
              <motion.span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold shadow-[0_0_0_4px_rgba(201,169,110,0.25),0_0_18px_4px_rgba(201,169,110,0.55)]"
                initial={{ left: '0%', opacity: 0 }}
                animate={{ left: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 4.2,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatDelay: 0.6,
                  delay: 1.9,
                  opacity: { duration: 4.2, times: [0, 0.1, 0.9, 1], repeat: Infinity, repeatDelay: 0.6, delay: 1.9 },
                }}
              />
            )}
          </div>

          <ol className="relative grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
            {FIRST_VISIT_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isActive = active === index;
              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, delay: 0.2 + index * 0.25, ease: EASE }}
                  onMouseEnter={() => {
                    setHovering(true);
                    setActive(index);
                  }}
                  onMouseLeave={() => setHovering(false)}
                  className="flex flex-col items-center text-center"
                >
                  <motion.div
                    className="relative"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.6 }}
                  >
                    {/* slowly rotating dashed ring */}
                    <span
                      aria-hidden="true"
                      className={`absolute -inset-3 rounded-full border border-dashed animate-spin-slow transition-colors duration-500 ${
                        isActive ? 'border-clay/70' : 'border-gold/50'
                      }`}
                    />
                    {/* pulse when active */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-clay/40 animate-ping-soft"
                      />
                    )}
                    <motion.span
                      animate={{ scale: isActive ? 1.08 : 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className={`relative grid h-[88px] w-[88px] place-items-center rounded-full shadow-[0_20px_40px_-15px_rgba(46,20,8,0.6)] transition-colors duration-500 ${
                        isActive ? 'bg-clay text-cream' : 'bg-cocoa text-gold'
                      }`}
                    >
                      <motion.span
                        key={isActive ? `on-${index}` : `off-${index}`}
                        animate={isActive ? { rotate: [0, -12, 10, -6, 0], scale: [1, 1.12, 1] } : { rotate: 0, scale: 1 }}
                        transition={{ duration: 0.8, ease: 'easeInOut' }}
                        className="grid place-items-center"
                      >
                        <Icon className="h-8 w-8 stroke-[1.4]" />
                      </motion.span>
                    </motion.span>
                    <motion.span
                      animate={{ scale: isActive ? 1.15 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                      className={`absolute -right-2 -top-1 grid h-8 w-8 place-items-center rounded-full text-xs font-semibold tabular-nums ring-1 transition-colors duration-500 ${
                        isActive ? 'bg-cocoa text-gold ring-cocoa' : 'bg-cream text-clay ring-line'
                      }`}
                    >
                      {step.number}
                    </motion.span>
                  </motion.div>
                  <h3
                    className={`mt-8 font-serif text-3xl font-medium transition-colors duration-500 ${
                      isActive ? 'text-clay' : 'text-cocoa'
                    }`}
                  >
                    {step.title}
                  </h3>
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
