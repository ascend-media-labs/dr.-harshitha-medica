import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { CLINIC_CONTACT } from '../data/clinicData';
import { buttonClass } from './ui';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import Modal from './Modal';
import { WhatsAppModalBody } from './HeroCarousel';

/** Floating WhatsApp launcher, back-to-top button and top scroll-progress bar. */
export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-cocoa/60"
      />

      <div className="fixed bottom-24 right-4 z-40 flex flex-col items-center gap-3 md:bottom-7 md:right-7">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white/90 text-cocoa shadow-[0_10px_30px_-10px_rgba(84,39,19,0.4)] backdrop-blur-md transition-colors hover:bg-cocoa hover:text-cream cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 1.6 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          aria-label="WhatsApp clinic contact"
          className="relative hidden h-14 w-14 place-items-center rounded-full bg-accent text-cream shadow-[0_14px_34px_-10px_rgba(180,101,74,0.6)] cursor-pointer md:grid"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-accent/40 animate-ping-soft"
          />
          <svg viewBox="0 0 32 32" className="relative h-7 w-7 fill-current" aria-hidden="true">
            <path d="M16.004 3.2C8.94 3.2 3.2 8.938 3.2 16c0 2.256.59 4.458 1.71 6.398L3.09 28.8l6.558-1.72A12.74 12.74 0 0 0 16.004 28.8C23.066 28.8 28.8 23.06 28.8 16S23.066 3.2 16.004 3.2Zm0 23.438a10.6 10.6 0 0 1-5.406-1.482l-.388-.23-3.892 1.02 1.04-3.794-.252-.4A10.58 10.58 0 0 1 5.362 16c0-5.876 4.77-10.646 10.642-10.646 5.874 0 10.644 4.77 10.644 10.646 0 5.874-4.77 10.638-10.644 10.638Zm5.838-7.972c-.32-.16-1.894-.934-2.186-1.04-.294-.106-.508-.16-.72.16-.214.32-.826 1.04-1.014 1.254-.186.214-.374.24-.694.08-.32-.16-1.352-.498-2.576-1.59-.952-.85-1.594-1.898-1.78-2.218-.188-.32-.02-.492.14-.652.144-.144.32-.374.48-.56.16-.186.214-.32.32-.534.106-.214.054-.4-.026-.56-.08-.16-.72-1.734-.988-2.374-.26-.624-.524-.54-.72-.55-.186-.01-.4-.01-.614-.01-.214 0-.56.08-.854.4-.294.32-1.12 1.094-1.12 2.668s1.146 3.094 1.306 3.308c.16.214 2.256 3.446 5.466 4.832.764.33 1.36.526 1.824.674.766.244 1.464.21 2.016.128.614-.092 1.894-.774 2.16-1.522.266-.746.266-1.386.186-1.52-.08-.134-.294-.214-.614-.374Z" />
          </svg>
        </motion.button>
      </div>

      {/* Mobile: small sticky Call / WhatsApp bar */}
      <motion.div
        initial={{ y: 80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/90 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden"
      >
        <div className="grid grid-cols-2 gap-3">
          <a href={CLINIC_CONTACT.telHref} className={`${buttonClass('primary', 'sm')} w-full`}>
            <Phone className="h-4 w-4" />
            Call
          </a>
          <a
            href={CLINIC_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass('primary', 'sm')} w-full`}
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        </div>
      </motion.div>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        subtitle="Direct Clinic Messaging"
        title="WhatsApp clinic desk"
      >
        <WhatsAppModalBody onClose={() => setIsOpen(false)} />
      </Modal>
    </>
  );
}
