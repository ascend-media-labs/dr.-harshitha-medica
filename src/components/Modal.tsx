import { useEffect, useId, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE } from './ui';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, title, subtitle, children }: ModalProps) {
  const titleId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="modal"
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-cocoa-deep/55 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="relative w-full max-w-xl max-h-[90svh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] border border-white/60 bg-cream text-cocoa shadow-[0_40px_100px_-20px_rgba(46,20,8,0.55)]"
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-blush/70 blur-3xl" />
            <div className="relative p-6 sm:p-9">
              <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-cocoa/15 sm:hidden" />
              <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  {subtitle && (
                    <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.22em] text-clay">
                      {subtitle}
                    </p>
                  )}
                  <h3
                    id={titleId}
                    className="font-serif text-3xl sm:text-4xl font-medium leading-tight text-cocoa"
                  >
                    {title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="group shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/15 bg-white text-cocoa transition-all duration-300 hover:rotate-90 hover:bg-cocoa hover:text-cream cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="pt-6">{children}</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
