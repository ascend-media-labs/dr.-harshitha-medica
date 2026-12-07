import {
  Activity,
  Armchair,
  ClipboardList,
  Flower,
  HeartHandshake,
  MessageCircleHeart,
} from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_CHOOSE_ITEMS, type WhyChooseItem } from '../data/clinicData';

function renderWhyIcon(iconName: WhyChooseItem['iconName']) {
  const iconClass =
    'w-5 h-5 stroke-[1.6] text-[#542713] group-hover:text-[#FDFBF2] transition-colors duration-300';
  switch (iconName) {
    case 'heart-handshake':
      return <HeartHandshake className={iconClass} />;
    case 'clipboard-list':
      return <ClipboardList className={iconClass} />;
    case 'flower':
      return <Flower className={iconClass} />;
    case 'activity':
      return <Activity className={iconClass} />;
    case 'armchair':
      return <Armchair className={iconClass} />;
    case 'message-circle-heart':
      return <MessageCircleHeart className={iconClass} />;
  }
}

export default function WhyChooseSection() {
  return (
    <section
      id="approach"
      className="py-2.5 sm:py-3 lg:py-3.5 bg-[#FDFBF2] border-b border-[#542713]/10"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-3 sm:mb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADCC8]/85 border border-[#D8AE88]/80 text-xs font-medium tracking-[0.2em] uppercase text-[#5E3B2E] shadow-2xs mb-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#B4654A]" />
            <span>Why Patients Choose Her</span>
          </div>
          <h2 className="font-serif text-[clamp(2rem,2.5vw,2.5rem)] font-medium text-[#542713] leading-tight sm:whitespace-nowrap">
            Care You Can Trust.
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6E4B3A] leading-relaxed lg:whitespace-nowrap">
            Credentials and approach, building trust.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {WHY_CHOOSE_ITEMS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group h-full"
            >
              <div className="h-full flex flex-col rounded-2xl p-2 bg-gradient-to-br from-[#FBF7EE] via-[#F7EFE1] to-[#EFE2CE] border border-[#C9B393]/55 shadow-[0_6px_22px_rgba(84,39,19,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_16px_34px_rgba(84,39,19,0.12)] group-hover:border-[#C9B393] transition-all duration-300">
              <div className="flex-1 rounded-xl border border-[#C9B393]/65 p-1 flex flex-col">
                <div className="relative flex-1 rounded-lg border border-[#C9B393]/40 bg-[#FFFDF9]/75 p-4 sm:p-5 flex flex-col overflow-hidden">
                  <div className="flex items-center justify-between mb-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#FBF7EE] to-[#F3E5D0] border border-[#C9B393]/75 shadow-[0_4px_12px_rgba(84,39,19,0.08)] flex items-center justify-center group-hover:scale-105 group-hover:from-[#3B1A0B] group-hover:to-[#542713] group-hover:border-[#3B1A0B] transition-all duration-300">
                      {renderWhyIcon(item.iconName)}
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FBF7EE] border border-[#C9B393]/70 text-[11px] font-semibold tabular-nums text-[#8E4E34]">
                      Pillar {item.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-base sm:text-[18px] font-semibold text-[#3B1A0B] leading-snug lg:whitespace-nowrap">
                    {item.title}
                  </h3>

                  {/* Warm Gold Editorial Divider */}
                  <div
                    aria-hidden="true"
                    className="my-2.5 h-[1px] w-full bg-gradient-to-r from-[#C9B393]/80 via-[#C9B393]/40 to-transparent"
                  />

                  <p className="relative z-10 text-xs sm:text-sm text-[#542713]/85 leading-relaxed text-justify">
                    {item.description}
                  </p>

                  {/* Subtle Editorial Watermark Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-2 right-3 font-serif text-5xl font-semibold text-[#C9B393]/25 tabular-nums leading-none"
                  >
                    {item.number}
                  </span>
                </div>
              </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
