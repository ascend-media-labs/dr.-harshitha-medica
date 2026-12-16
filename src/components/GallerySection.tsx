import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/clinicData';
import { Container, EASE, SectionHeader, fadeUpChild, staggerParent } from './ui';

export default function GallerySection({ isStandalone = false }: { isStandalone?: boolean }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const count = GALLERY_PHOTOS.length;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : GALLERY_PHOTOS[openIndex];

  return (
    <section
      id="gallery"
      className={`relative bg-cream ${isStandalone ? 'pb-10 pt-3 sm:pb-12 sm:pt-4' : 'py-6 sm:py-8 lg:py-10'}`}
    >
      <Container>
        {isStandalone && (
          <a
            href="#about"
            className="group mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium text-cocoa transition-all duration-300 hover:border-clay/40 hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            About Dr. Harshitha
          </a>
        )}
        <SectionHeader
          split
          eyebrow="Gallery"
          title="In the theatre"
          accent="& beyond."
          description="Moments from the operating room, the labour ward and the conference stage."
        />

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
        >
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.li key={photo.src} variants={fadeUpChild}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-sand text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-clay"
                aria-label={`View photo: ${photo.caption}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: photo.position ?? 'center' }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-cocoa-deep/75 to-transparent" />
                <p className="absolute inset-x-4 bottom-4 text-[13px] font-medium leading-snug text-cream sm:text-sm">
                  {photo.caption}
                </p>
              </button>
            </motion.li>
          ))}
        </motion.ul>
      </Container>

      {createPortal(
        <AnimatePresence>
          {active && (
            <motion.div
              key="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={active.caption}
              className="fixed inset-0 z-[70] flex items-center justify-center bg-cocoa-deep/90 p-4 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={close}
            >
              <figure className="relative flex max-h-full max-w-5xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
                <img
                  src={active.src}
                  alt={active.alt}
                  className="max-h-[80svh] w-auto rounded-2xl object-contain shadow-2xl"
                />
                <figcaption className="mt-3 text-center text-sm text-cream/90">{active.caption}</figcaption>
              </figure>

              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
              >
                <X className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(-1); }}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); step(1); }}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/25"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
