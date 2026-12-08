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
import { Container, SectionHeader, SoftBlob, fadeUpChild, handleSpotlight, staggerParent } from './ui';

function WhyIcon({ iconName }: { iconName: WhyChooseItem['iconName'] }) {
  const cls = 'h-6 w-6 stroke-[1.5]';
  switch (iconName) {
    case 'heart-handshake':
      return <HeartHandshake className={cls} />;
    case 'clipboard-list':
      return <ClipboardList className={cls} />;
    case 'flower':
      return <Flower className={cls} />;
    case 'activity':
      return <Activity className={cls} />;
    case 'armchair':
      return <Armchair className={cls} />;
    case 'message-circle-heart':
      return <MessageCircleHeart className={cls} />;
  }
}

export default function WhyChooseSection() {
  return (
    <section
      id="approach"
      className="grain relative overflow-hidden bg-cocoa-deep py-10 text-cream sm:py-12 lg:py-14"
    >
      <SoftBlob className="-left-32 top-10 h-[420px] w-[420px] opacity-25" color="bg-clay" />
      <SoftBlob className="-right-32 bottom-0 h-[420px] w-[420px] opacity-15" color="bg-gold" duration={18} />

      <Container className="relative">
        <SectionHeader
          tone="dark"
          split
          eyebrow="Why Patients Choose Her"
          title="Care you can"
          accent="trust."
          description="Specialist credentials, paired with an approach built on listening — so you always understand your options."
        />

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-px overflow-hidden rounded-[32px] border border-cream/10 bg-cream/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_CHOOSE_ITEMS.map((item) => (
            <motion.article
              key={item.id}
              variants={fadeUpChild}
              onMouseMove={handleSpotlight}
              className="spotlight group relative flex flex-col bg-cocoa-deep p-6 transition-colors duration-500 hover:bg-[#3a1a0c] sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-gold/30 text-gold transition-all duration-500 group-hover:scale-110 group-hover:bg-gold group-hover:text-cocoa-deep">
                  <WhyIcon iconName={item.iconName} />
                </span>
                <span className="font-serif text-5xl font-light italic leading-none text-cream/10 transition-colors duration-500 group-hover:text-gold/30">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl font-medium leading-tight text-cream">
                {item.title}
              </h3>
              <span
                aria-hidden="true"
                className="mt-4 block h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-20"
              />
              <p className="mt-3 text-sm leading-relaxed text-cream/65">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
