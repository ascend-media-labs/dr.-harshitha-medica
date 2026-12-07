import { ArrowUpRight, Baby, CalendarHeart, Flower2, HeartPulse } from 'lucide-react';
import { motion } from 'motion/react';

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
      {
        label: 'Painful periods (dysmenorrhoea)',
        href: '#service/fibroids-cysts-menstrual-disorders',
      },
      {
        label: 'Irregular periods',
        href: '#service/fibroids-cysts-menstrual-disorders',
      },
      {
        label: 'Heavy menstrual bleeding',
        href: '#service/fibroids-cysts-menstrual-disorders',
      },
      { label: 'Hormonal imbalance', href: '#service/hormonal-imbalance' },
      {
        label: 'Perimenopause and menopause symptoms',
        href: '#service/menopause-care',
      },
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
      {
        label: 'Uterine polyps',
        href: '#service/diagnostic-operative-hysteroscopy',
      },
    ],
  },
  {
    id: 'womens-health-wellness',
    number: '04',
    title: "Women's Health & Wellness",
    icon: Flower2,
    conditions: [
      { label: 'Premarital counselling', href: '#service/premarital-counselling' },
      {
        label: 'Vaginal infections and discharge',
        href: '#service/sexual-reproductive-health',
      },
      {
        label: 'Abnormal Pap smear results',
        href: '#service/cervical-cancer-screening',
      },
    ],
  },
];

export default function ConditionsSection() {
  return (
    <section
      id="conditions"
      className="py-3 sm:py-3.5 lg:py-4 bg-[#FFFFFF] border-b border-[#D8AE88]/40"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header */}
        <div className="mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>Conditions She Treats</span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,2.5vw,2.5rem)] font-medium text-[#5E3B2E] leading-tight sm:whitespace-nowrap">
            Conditions We Care For.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5E3B2E]/80 leading-relaxed lg:whitespace-nowrap">
            A scannable list for patients who search by condition or need. Each links to the
            matching service.
          </p>
        </div>

        {/* 4 Category Condition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
          {CONDITION_GROUPS.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl p-4 sm:p-5 bg-gradient-to-br from-[#FAF6EF] via-[#FAF6EF] to-[#EADCC8]/55 border border-[#D8AE88]/65 shadow-[0_6px_22px_rgba(94,59,46,0.05)] hover:border-[#B4654A]/45 transition-colors duration-200 flex flex-col"
              >
                <div className="flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-[#D8AE88]/45">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#EADCC8] border border-[#D8AE88]/80 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 stroke-[1.7] text-[#B4654A]" />
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#5E3B2E]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold tabular-nums text-[#B4654A]/80">
                    {group.number}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.conditions.map((condition) => (
                    <a
                      key={condition.label}
                      href={condition.href}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#D8AE88]/70 text-xs font-medium text-[#5E3B2E] shadow-2xs hover:bg-[#B4654A] hover:text-[#FAF6EF] hover:border-[#B4654A] transition-all duration-200 group/tag"
                    >
                      <span>{condition.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B4654A] group-hover/tag:text-[#FAF6EF] transition-colors" />
                    </a>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
