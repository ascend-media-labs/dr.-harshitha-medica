import { useState } from 'react';
import { ArrowUpRight, Baby, CalendarHeart, Flower2, HeartPulse } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Container, EASE, Reveal, SectionHeader } from './ui';

interface ConditionLink {
  label: string;
  href: string;
}

interface ConditionGroup {
  id: string;
  number: string;
  title: string;
  icon: typeof Baby;
  conditions: ConditionLink[];
}

const CONDITION_GROUPS: ConditionGroup[] = [
  {
    id: 'pregnancy-maternity',
    number: '01',
    title: 'Pregnancy & Maternity',
    icon: Baby,
    conditions: [
      { label: 'Pregnancy care', href: '#service/antenatal-care' },
      { label: 'High-risk pregnancy', href: '#service/high-risk-obstetrics' },
      { label: 'Normal delivery and VBAC', href: '#service/tolac-vbac' },
      { label: 'Ectopic pregnancy', href: '#service/ectopic-pregnancy-management' },
    ],
  },
  {
    id: 'periods-hormonal',
    number: '02',
    title: 'Periods & Hormonal Health',
    icon: CalendarHeart,
    conditions: [
      { label: 'PCOS / PCOD', href: '#service/pcos-pcod-care' },
      { label: 'Painful periods (dysmenorrhoea)', href: '#service/fibroids-cysts-menstrual-disorders' },
      { label: 'Irregular periods', href: '#service/fibroids-cysts-menstrual-disorders' },
      { label: 'Heavy menstrual bleeding', href: '#service/fibroids-cysts-menstrual-disorders' },
      { label: 'Hormonal imbalance', href: '#service/hormonal-imbalance' },
      { label: 'Perimenopause and menopause symptoms', href: '#service/menopause-care' },
    ],
  },
  {
    id: 'gynaecological-conditions',
    number: '03',
    title: 'Gynaecological Conditions',
    icon: HeartPulse,
    conditions: [
      { label: 'Endometriosis', href: '#service/endometriosis-care' },
      { label: 'Adenomyosis', href: '#service/endometriosis-care' },
      { label: 'Fibroids', href: '#service/fibroids-cysts-menstrual-disorders' },
      { label: 'Ovarian cysts', href: '#service/ovarian-cystectomy' },
      { label: 'Chronic pelvic pain', href: '#service/endometriosis-care' },
      { label: 'Uterine polyps', href: '#service/diagnostic-operative-hysteroscopy' },
    ],
  },
  {
    id: 'womens-health-wellness',
    number: '04',
    title: "Women's Health & Wellness",
    icon: Flower2,
    conditions: [
      { label: 'Premarital counselling', href: '#service/premarital-counselling' },
      { label: 'Vaginal infections and discharge', href: '#service/sexual-reproductive-health' },
      { label: 'Abnormal Pap smear results', href: '#service/cervical-cancer-screening' },
    ],
  },
];

export default function ConditionsSection() {
  const [activeId, setActiveId] = useState(CONDITION_GROUPS[0].id);
  const active = CONDITION_GROUPS.find((g) => g.id === activeId) ?? CONDITION_GROUPS[0];

  return (
    <section id="conditions" className="relative overflow-hidden bg-cream pb-6 pt-10 sm:pb-8 sm:pt-12 lg:pb-8 lg:pt-14">
      <Container>
        <SectionHeader
          eyebrow="Conditions She Treats"
          title="Conditions"
          accent="we care for."
          split
          description="Search by what you’re experiencing — each condition links straight to the matching service."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch lg:gap-6">
          {/* Group selector */}
          <Reveal className="lg:col-span-5">
            <div
              role="tablist"
              aria-label="Condition groups"
              className="no-scrollbar -mx-5 -my-4 flex gap-3 overflow-x-auto px-5 py-4 sm:mx-0 sm:px-0 lg:mx-0 lg:my-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:py-0"
            >
              {CONDITION_GROUPS.map((group) => {
                const Icon = group.icon;
                const isActive = group.id === activeId;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(group.id)}
                    className={`relative flex shrink-0 items-center gap-4 rounded-2xl border px-4 py-3 text-left transition-colors duration-300 cursor-pointer lg:w-full lg:px-5 lg:py-3 ${
                      isActive
                        ? 'border-transparent text-cream'
                        : 'border-line bg-white/70 text-cocoa hover:border-clay/40'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="condition-active"
                        className="absolute inset-0 rounded-2xl bg-cocoa shadow-[0_20px_40px_-20px_rgba(46,20,8,0.7)]"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span
                      className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                        isActive ? 'bg-gold/20 text-gold' : 'bg-blush/70 text-clay'
                      }`}
                    >
                      <Icon className="h-5 w-5 stroke-[1.6]" />
                    </span>
                    <span className="relative min-w-0 flex-1 whitespace-nowrap font-serif text-lg font-medium lg:whitespace-normal lg:text-xl">
                      {group.title}
                    </span>
                    <span
                      className={`relative hidden text-xs tabular-nums lg:block ${
                        isActive ? 'text-gold' : 'text-taupe/60'
                      }`}
                    >
                      {group.conditions.length} conditions
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Condition list */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:h-full">
            <div className="relative h-full overflow-hidden rounded-[28px] border border-line bg-white p-5 sm:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-4 -top-10 font-serif text-[8rem] font-light italic leading-none text-blush/60"
              >
                {active.number}
              </span>
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="relative"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-clay">
                    {active.number} · Select a condition
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-medium text-cocoa sm:text-3xl">
                    {active.title}
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                    {active.conditions.map((condition, i) => (
                      <motion.li
                        key={condition.label}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.05 * i, ease: EASE }}
                      >
                        <a
                          href={condition.href}
                          className="group flex items-center justify-between gap-3 border-b border-line py-3 text-[15px] font-medium text-cocoa transition-colors duration-300 hover:text-clay"
                        >
                          <span>{condition.label}</span>
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-clay transition-all duration-300 group-hover:bg-clay group-hover:text-cream">
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                          </span>
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
