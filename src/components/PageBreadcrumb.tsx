import { ArrowLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Container, EASE } from './ui';

export default function PageBreadcrumb({
  onBack,
  trail,
}: {
  onBack: () => void;
  trail: string;
}) {
  return (
    <Container className="pt-3 sm:pt-4">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-4 py-2 text-sm font-medium text-cocoa transition-all duration-300 hover:border-clay/40 hover:bg-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          All services
        </button>
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm text-taupe">
          <button type="button" onClick={onBack} className="hover:text-cocoa cursor-pointer">
            Services
          </button>
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-taupe/50" />
          <span className="truncate font-medium text-cocoa">{trail}</span>
        </nav>
      </motion.div>
    </Container>
  );
}
