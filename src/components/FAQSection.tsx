import { useState } from 'react';
import { Baby, HeartPulse, MessageCircleQuestion, Plus, Stethoscope } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AnimatedWords,
  ButtonArrow,
  Container,
  EASE,
  Eyebrow,
  Reveal,
  buttonClass,
} from './ui';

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

  const tabs: { id: FaqCategoryId | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: totalCount },
    ...FAQ_CATEGORIES.map((c) => ({ id: c.id, label: c.title, count: c.items.length })),
  ];

  return (
    <section
      id="faqs"
      className={`relative overflow-hidden bg-sand/50 ${
        isStandalone ? 'pb-10 pt-1 sm:pb-12 sm:pt-2' : 'pb-6 pt-6 sm:pb-8 sm:pt-7 lg:pb-8 lg:pt-8'
      }`}
    >
      <Container>
        <div>
          {/* Header: heading left, description right */}
          <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div>
              <Reveal>
                <Eyebrow>FAQs</Eyebrow>
              </Reveal>
              <h2 className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.6rem)] font-medium leading-[1.04] text-cocoa">
                <AnimatedWords text="Questions," immediate={isStandalone} />{' '}
                <AnimatedWords
                  text="answered gently."
                  immediate={isStandalone}
                  delay={0.15}
                  wordClassName="italic font-normal text-clay"
                />
              </h2>
            </div>
            <Reveal delay={0.15}>
              <p className="text-base leading-relaxed text-taupe sm:text-lg lg:max-w-md lg:pb-2">
                Answers to common questions across pregnancy, gynaecology, and visiting Dr.
                Harshitha.
              </p>
            </Reveal>
          </div>

          {/* Tabs + accordion */}
          <div>
            <Reveal>
              <div
                role="tablist"
                aria-label="Filter frequently asked questions by category"
                className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
              >
                {tabs.map((tab) => {
                  const isSelected = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 cursor-pointer ${
                        isSelected
                          ? 'text-cream'
                          : 'bg-white/70 text-cocoa ring-1 ring-line hover:ring-clay/40'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="faq-tab"
                          className="absolute inset-0 rounded-full bg-cocoa"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">
                        {tab.label}{' '}
                        <span className={isSelected ? 'text-gold' : 'text-taupe/60'}>
                          {tab.count}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </Reveal>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EASE }}
                className="mt-5 space-y-6"
              >
                {visibleCategories.map((category) => {
                  const Icon = category.icon;
                  const renderItem = (item: FAQItem, index: number) => {
                    const isOpen = openId === item.id;
                    const num = String(index + 1).padStart(2, '0');
                    const panelId = `faq-panel-${item.id}`;
                    return (
                      <div
                        key={item.id}
                        style={{ order: index }}
                        className={`relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                          isOpen
                            ? 'border-clay/30 bg-white shadow-[0_18px_40px_-28px_rgba(84,39,19,0.45)]'
                            : 'border-line bg-white/70 hover:border-clay/25 hover:bg-white'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute inset-y-0 left-0 w-[3px] bg-clay transition-transform duration-300 origin-top ${
                            isOpen ? 'scale-y-100' : 'scale-y-0'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => toggleItem(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left cursor-pointer sm:px-5"
                        >
                          <span className="flex min-w-0 items-baseline gap-3">
                            <span className="w-5 shrink-0 font-serif text-sm italic tabular-nums text-clay">
                              {num}
                            </span>
                            <span className="font-serif text-[17px] font-medium leading-snug text-cocoa sm:text-lg">
                              {item.question}
                            </span>
                          </span>
                          <span
                            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                              isOpen ? 'bg-clay text-cream' : 'bg-sand text-cocoa'
                            }`}
                          >
                            <Plus
                              className={`h-4 w-4 transition-transform duration-300 ${
                                isOpen ? 'rotate-45' : ''
                              }`}
                            />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.35, ease: EASE }}
                              className="overflow-hidden"
                            >
                              <p className="pb-4 pl-12 pr-5 text-[15px] leading-relaxed text-taupe sm:pl-[3.25rem] sm:pr-14">
                                {item.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  };
                  const indexed = category.items.map((item, index) => ({ item, index }));
                  const left = indexed.filter((x) => x.index % 2 === 0);
                  const right = indexed.filter((x) => x.index % 2 === 1);
                  return (
                    <div key={category.id}>
                      <div className="mb-3 flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-clay ring-1 ring-line">
                          <Icon className="h-4 w-4 stroke-[1.6]" />
                        </span>
                        <h3 className="font-serif text-xl font-medium text-cocoa sm:text-2xl">
                          {category.title}
                        </h3>
                        <span className="text-xs tabular-nums text-taupe/60">
                          {category.items.length} questions
                        </span>
                      </div>

                      {/* Two independent columns on desktop, so opening one card never leaves a gap beside it.
                          On mobile the columns dissolve (display: contents) and `order` keeps 01, 02, 03… */}
                      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-start lg:gap-3">
                        <div className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-2.5">
                          {left.map(({ item, index }) => renderItem(item, index))}
                        </div>
                        <div className="contents lg:flex lg:flex-1 lg:flex-col lg:gap-2.5">
                          {right.map(({ item, index }) => renderItem(item, index))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Still have a question */}
          <Reveal className="mt-7">
            <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-cocoa px-6 py-5 text-cream sm:flex-row sm:items-center sm:px-8">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <MessageCircleQuestion className="h-6 w-6" />
                </span>
                <p className="font-serif text-2xl leading-snug">
                  Still have a question? No question is too small.
                </p>
              </div>
              <a href="#contact" className={buttonClass('light', 'md')}>
                Ask Dr. Harshitha
                <ButtonArrow />
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
