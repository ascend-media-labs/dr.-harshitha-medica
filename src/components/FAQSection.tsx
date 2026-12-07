import { useState } from 'react';
import { Baby, ChevronDown, HeartPulse, Stethoscope } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

type FaqCategoryId = 'pregnancy' | 'gynaecology' | 'visiting';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface FAQCategory {
  id: FaqCategoryId;
  title: string;
  icon: typeof Baby;
  items: FAQItem[];
}

const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: 'pregnancy',
    title: 'Pregnancy',
    icon: Baby,
    items: [
      {
        id: 'positive-pregnancy-test',
        question: 'When should I see a doctor after a positive pregnancy test?',
        answer:
          'As soon as you can, ideally within the first few weeks. An early visit confirms the pregnancy, checks that it’s growing in the right place, and starts the care and supplements that help your baby develop well.',
      },
      {
        id: 'checkups-frequency',
        question: 'How often will I need check-ups during pregnancy?',
        answer:
          'Usually about once a month at first, then more often as your due date gets closer. If your pregnancy needs extra care, visits may be more frequent. You’ll always know what to expect at each stage.',
      },
      {
        id: 'vbac-normal-delivery',
        question: 'Can I have a normal delivery after a C-section?',
        answer:
          'Many women can. This is called VBAC (vaginal birth after caesarean), attempted through a planned trial of labour (TOLAC). Whether it’s safe for you depends on things like why you had the C-section and how your previous surgery was done. Dr. Harshitha will go through this with you in detail.',
      },
      {
        id: 'high-risk-pregnancy',
        question: 'What makes a pregnancy “high-risk”?',
        answer:
          'Conditions such as high blood pressure, diabetes, thyroid problems, twins, or complications in a previous pregnancy may need closer monitoring. It doesn’t mean something will go wrong. It just means extra care to keep you and your baby safe.',
      },
    ],
  },
  {
    id: 'gynaecology',
    title: 'Gynaecology',
    icon: HeartPulse,
    items: [
      {
        id: 'period-pain-normal',
        question: 'Is period pain normal?',
        answer:
          'Mild cramps are common, but pain that stops you from working, studying or sleeping deserves a check-up. It can be linked to conditions like endometriosis or fibroids, which can be treated.',
      },
      {
        id: 'what-is-endometriosis',
        question: 'What is endometriosis, and how common is it?',
        answer:
          'Endometriosis is when tissue similar to the lining of the uterus grows outside it, often causing painful periods, pelvic pain or pain during intimacy. It’s common, affecting around 1 in 10 women of reproductive age, yet it often takes years to be diagnosed. Medicines manage it well for many women, and keyhole surgery helps when needed.',
      },
      {
        id: 'fibroids-problems',
        question: 'Do fibroids always cause problems?',
        answer:
          'No. Many fibroids are small and cause no symptoms. Others can cause heavy periods, pain or pressure. Treatment depends on your symptoms and plans, from simple monitoring and medicines to keyhole removal that keeps the uterus.',
      },
      {
        id: 'what-is-pcos',
        question: 'What is PCOS, and can it be cured?',
        answer:
          'PCOS (polycystic ovary syndrome) is a common hormonal condition that can cause irregular periods, acne and weight changes. It can’t be cured permanently, but it can be managed very well with the right mix of lifestyle changes and, when needed, medicines.',
      },
      {
        id: 'laparoscopic-surgery',
        question: 'What is laparoscopic (keyhole) surgery?',
        answer:
          'It’s surgery done through a few small cuts using a camera and fine instruments, instead of one large cut. Most women have less pain, smaller scars and a quicker recovery than with open surgery.',
      },
      {
        id: 'surgery-for-fibroids-cysts',
        question: 'Will I always need surgery for fibroids or cysts?',
        answer:
          'No. Many fibroids and cysts only need monitoring or medicines. Surgery is recommended only when it’s the best option for you, and Dr. Harshitha will explain why before any decision.',
      },
      {
        id: 'laparoscopy-recovery',
        question: 'How long does recovery take after laparoscopic surgery?',
        answer:
          'It depends on the procedure, but many women go home within a day or two and return to light daily activities within one to two weeks. Your recovery plan will be explained in detail before surgery.',
      },
    ],
  },
  {
    id: 'visiting',
    title: 'Visiting Dr. Harshitha',
    icon: Stethoscope,
    items: [
      {
        id: 'first-time-gynaecologist',
        question: 'When should I see a gynaecologist for the first time?',
        answer:
          'Any time you have a concern, and ideally for a routine check by your early twenties, or before marriage or pregnancy. You don’t need to wait for a problem.',
      },
      {
        id: 'feeling-shy',
        question: 'I feel shy talking about these things. Is that okay?',
        answer:
          'Completely. Many women feel the same way. Everything you share stays private, and there is no question that’s too small or too personal. Take your time.',
      },
      {
        id: 'bring-someone',
        question: 'Can I bring someone with me?',
        answer:
          'Yes. You’re welcome to bring your partner, mother or a friend to your consultation.',
      },
      {
        id: 'what-to-bring',
        question: 'What should I bring to my first visit?',
        answer:
          'Any previous reports, scans and a list of medicines you take. It also helps to note the date of your last period.',
      },
      {
        id: 'languages-spoken',
        question: 'Which languages does Dr. Harshitha speak?',
        answer: 'English, Telugu, Hindi and Marathi.',
      },
      {
        id: 'consult-location-hours',
        question: 'Where does Dr. Harshitha consult, and when?',
        answer:
          'At KIMS Cuddles, Kondapur, Monday to Saturday, 10 am to 6 pm. Booking ahead is recommended.',
      },
    ],
  },
];

interface FAQSectionProps {
  isStandalone?: boolean;
}

export default function FAQSection({ isStandalone = false }: FAQSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FaqCategoryId | 'all'>('all');
  const [openId, setOpenId] = useState<string>('positive-pregnancy-test');

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const visibleCategories =
    activeCategory === 'all'
      ? FAQ_CATEGORIES
      : FAQ_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const totalCount = FAQ_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <section
      id="faqs"
      className={`bg-[#FFFFFF] border-b border-[#D8AE88]/40 ${
        isStandalone
          ? 'py-4 sm:py-5 lg:py-6 min-h-[calc(100svh-66px)] lg:min-h-[calc(100svh-78px)]'
          : 'py-3 sm:py-3.5 lg:py-4'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        {/* Section Header */}
        <div className="mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>FAQs</span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,2.5vw,2.5rem)] font-medium text-[#5E3B2E] leading-tight sm:whitespace-nowrap">
            Frequently Asked Questions.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#5E3B2E]/80 leading-relaxed lg:whitespace-nowrap">
            Answers to common questions across pregnancy, gynaecology, and visiting Dr.
            Harshitha.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter frequently asked questions by category"
          className="flex flex-wrap items-center gap-2 mb-5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
              activeCategory === 'all'
                ? 'bg-[#B4654A] text-[#FAF6EF] border-[#B4654A]'
                : 'bg-[#FAF6EF] text-[#5E3B2E] border-[#D8AE88]/70 hover:bg-[#EADCC8]'
            }`}
          >
            All ({totalCount})
          </button>

          {FAQ_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-[#B4654A] text-[#FAF6EF] border-[#B4654A]'
                    : 'bg-[#FAF6EF] text-[#5E3B2E] border-[#D8AE88]/70 hover:bg-[#EADCC8]'
                }`}
              >
                {cat.title} ({cat.items.length})
              </button>
            );
          })}
        </div>

        {/* Three Accordion Categories */}
        <div className="space-y-6">
          {visibleCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div key={category.id} className="space-y-2.5">
                <div className="flex items-center gap-2.5 pb-2 border-b border-[#D8AE88]/45">
                  <div className="w-8 h-8 rounded-full bg-[#EADCC8] border border-[#D8AE88]/80 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 stroke-[1.7] text-[#B4654A]" />
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#5E3B2E]">
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-2">
                  {category.items.map((item, index) => {
                    const isOpen = openId === item.id;
                    const num = String(index + 1).padStart(2, '0');
                    return (
                      <div
                        key={item.id}
                        className="rounded-2xl bg-gradient-to-br from-[#FAF6EF] to-[#EADCC8]/35 border border-[#D8AE88]/65 overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="text-[11px] font-bold tabular-nums text-[#B4654A] shrink-0">
                              {num}
                            </span>
                            <span className="font-serif text-base sm:text-lg font-semibold text-[#5E3B2E] leading-snug">
                              {item.question}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-4 h-4 text-[#B4654A] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.24, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <div className="px-4 sm:px-5 pb-4 pt-0.5 pl-11 sm:pl-12 border-t border-[#D8AE88]/35">
                                <p className="pt-2.5 text-xs sm:text-sm text-[#5E3B2E]/85 leading-relaxed text-justify">
                                  {item.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
