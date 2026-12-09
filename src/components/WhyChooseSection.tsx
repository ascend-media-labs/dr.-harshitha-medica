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
      className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24"
    >

      <Container className="relative">
        <SectionHeader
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
          className="grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_CHOOSE_ITEMS.map((item) => (
            <motion.article
              key={item.id}
              variants={fadeUpChild}
              onMouseMove={handleSpotlight}
              className="spotlight group relative flex flex-col bg-white p-6 transition-colors duration-500 hover:bg-sand sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-5xl font-light italic leading-none text-cocoa/15 transition-colors duration-500 group-hover:text-cocoa/30">
                  {item.number}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl font-medium leading-tight text-cocoa">
                {item.title}
              </h3>
              <span
                aria-hidden="true"
                className="mt-4 block h-px w-10 bg-gold/60 transition-all duration-500 group-hover:w-20"
              />
              <p className="mt-3 text-sm leading-relaxed text-taupe">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
