import {
  ArrowRight,
  ClipboardCheck,
  MessageCircleHeart,
  Stethoscope,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';

const FIRST_VISIT_STEPS = [
  {
    number: '01',
    title: 'We Talk',
    description:
      'Tell me what’s on your mind, at your pace. Everything stays private.',
    icon: MessageCircleHeart,
  },
  {
    number: '02',
    title: 'We Find Out',
    description:
      'If needed, a gentle examination, ultrasound or tests to understand what’s going on, or how your pregnancy is progressing.',
    icon: Stethoscope,
  },
  {
    number: '03',
    title: 'We Plan',
    description:
      'I’ll explain what I’ve found and walk you through your options, step by step.',
    icon: ClipboardCheck,
  },
];

export default function FirstVisitSection() {
  return (
    <section
      id="first-visit"
      className="py-3 sm:py-3.5 lg:py-4 bg-[#FAF6EF] border-b border-[#D8AE88]/40"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header */}
        <div className="mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>Your First Visit</span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,2.5vw,2.5rem)] font-medium text-[#5E3B2E] leading-tight sm:whitespace-nowrap">
            Nervous about your first visit? That&apos;s okay.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5E3B2E]/80 leading-relaxed lg:whitespace-nowrap">
            A calm, three-step consultation designed to ease first-visit nerves and put you at
            ease.
          </p>
        </div>

        {/* Three-Step Horizontal Timeline */}
        <div className="relative">
          {/* Desktop Connecting Timeline Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-10 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-[#D8AE88]/40 via-[#B4654A]/60 to-[#D8AE88]/40"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 relative z-10">
            {FIRST_VISIT_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.article
                  key={step.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group h-full"
                >
                  <div className="h-full flex flex-col rounded-2xl p-5 sm:p-6 bg-white border border-[#D8AE88]/65 shadow-[0_6px_22px_rgba(94,59,46,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_14px_32px_rgba(94,59,46,0.10)] group-hover:border-[#B4654A]/50 transition-all duration-300">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-[#EADCC8] border-2 border-white shadow-[0_4px_12px_rgba(180,101,74,0.18)] flex items-center justify-center group-hover:bg-[#B4654A] transition-colors duration-300">
                      <Icon className="w-5 h-5 stroke-[1.7] text-[#B4654A] group-hover:text-[#FAF6EF] transition-colors duration-300" />
                    </div>
                    <span className="px-3 py-0.5 rounded-full bg-[#FAF6EF] border border-[#D8AE88]/70 text-xs font-bold tabular-nums text-[#B4654A]">
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#5E3B2E] mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5E3B2E]/85 leading-relaxed text-justify">
                    {step.description}
                  </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Reassuring Closing Note & CTA */}
        <div className="mt-5 sm:mt-6 rounded-2xl px-5 py-4 sm:px-6 sm:py-4 bg-gradient-to-r from-[#EADCC8]/75 via-[#FAF6EF] to-[#EADCC8]/65 border border-[#D8AE88]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white border border-[#D8AE88] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-[#B4654A]" />
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#5E3B2E] text-justify">
              You&apos;re welcome to bring your partner, mother or a friend along.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full bg-[#B4654A] text-[#FAF6EF] text-xs sm:text-sm font-semibold shadow-sm hover:bg-[#9E533A] transition-colors shrink-0 self-start sm:self-auto"
          >
            <span>Book an appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
