import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from 'react';

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10 xl:max-w-[1440px] xl:px-12 2xl:max-w-[1600px] ${className}`}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Typography                                                          */
/* ------------------------------------------------------------------ */

export function Eyebrow({
  children,
  tone = 'light',
  className = '',
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const toneClass = tone === 'dark' ? 'text-cream/60' : 'text-taupe';
  return (
    <span
      className={`inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.24em] ${toneClass} ${className}`}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-50" />
      {children}
    </span>
  );
}

const wordItem: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.75, ease: EASE } },
};

/** Splits text into words that rise into view one after another. */
export function AnimatedWords({
  text,
  className = '',
  wordClassName = '',
  immediate = false,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  immediate?: boolean;
  delay?: number;
}) {
  const words = text.split(' ');
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(immediate);

  // Observe the enclosing block (h1/h2/...) rather than this inline span:
  // inline elements report unreliable intersection sizes in some browsers.
  useEffect(() => {
    if (immediate || !ref.current) return;
    const target = ref.current.closest('h1,h2,h3,h4,p,div') ?? ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <motion.span
      ref={ref}
      className={`inline ${className}`}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06, delayChildren: delay } },
      }}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
        >
          <motion.span variants={wordItem} className={`inline-block ${wordClassName}`}>
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  align = 'left',
  tone = 'light',
  action,
  className = '',
  singleLine = false,
  split = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  action?: ReactNode;
  className?: string;
  /** Keep the title on one line at every width (scales the font to fit). */
  singleLine?: boolean;
  /** Desktop: heading on the left, description on the right (no empty space). */
  split?: boolean;
}) {
  const centered = align === 'center';
  const titleColor = tone === 'dark' ? 'text-cream' : 'text-cocoa';
  const descColor = tone === 'dark' ? 'text-cream/70' : 'text-taupe';
  const actionNode = action ? (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
      className="shrink-0"
    >
      {action}
    </motion.div>
  ) : null;
  const heading = (
    <h2
      className={`font-serif font-medium leading-[1.04] ${
        singleLine
          ? 'min-w-0 whitespace-nowrap text-[clamp(1.1rem,5.1vw,3.4rem)] lg:text-[clamp(2rem,4.2vw,3.65rem)]'
          : 'mt-5 text-[clamp(2.1rem,4.4vw,3.6rem)]'
      } ${titleColor}`}
    >
      <AnimatedWords text={title} />
      {accent && (
        <>
          {' '}
          <AnimatedWords
            text={accent}
            delay={0.15}
            wordClassName={`italic font-normal ${tone === 'dark' ? 'text-gold' : 'text-clay'}`}
          />
        </>
      )}
    </h2>
  );
  return (
    <div
      className={`mb-7 sm:mb-9 flex flex-col gap-6 ${
        centered ? 'items-center text-center' : singleLine ? '' : 'lg:flex-row lg:items-end lg:justify-between'
      } ${className}`}
    >
      <div className={singleLine ? 'min-w-0' : 'max-w-3xl'}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        </motion.div>
        {singleLine ? (
          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            {heading}
            {actionNode}
          </div>
        ) : (
          heading
        )}
        {description && !split && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            className={`mt-5 text-base sm:text-lg leading-relaxed ${descColor} ${
              centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {description}
          </motion.p>
        )}
      </div>
      {split && description && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className={`text-base leading-relaxed sm:text-lg lg:max-w-md lg:pb-2 ${descColor}`}
        >
          {description}
        </motion.p>
      )}
      {!singleLine && actionNode}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Motion helpers                                                      */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  delay = 0,
  y = 20,
  x = 0,
  className = '',
  amount = 0.1,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  className?: string;
  amount?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export const fadeUpChild: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

/** Tracks the cursor so `.spotlight` cards can draw a soft glow under it. */
export function handleSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

/** Wraps children so they drift gently toward the cursor (desktop only). */
export function Magnetic({
  children,
  strength = 0.25,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      className={`inline-flex ${className}`}
      onMouseMove={(e) => {
        if (!ref.current || window.matchMedia('(hover: none)').matches) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Counts up to a number when scrolled into view. */
export function CountUp({
  to,
  suffix = '',
  prefix = '',
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

/** Image that slowly pans vertically as the page scrolls past it. */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  distance = 40,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        style={{ y }}
        className={`absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Buttons                                                             */
/* ------------------------------------------------------------------ */

type ButtonVariant = 'primary' | 'dark' | 'outline' | 'light' | 'ghost';

const BUTTON_BASE =
  'group/btn inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-all duration-300 ease-[var(--ease-premium)] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed';

const BUTTON_SIZES = {
  sm: 'min-h-[40px] px-4 text-[13px]',
  md: 'min-h-[48px] px-6 text-sm',
  lg: 'min-h-[54px] px-7 text-[15px]',
};

// One button style everywhere (accent fill). 'outline' renders as a quiet text link
// so secondary actions never compete with the main 'Book an appointment' button.
const ONE_BUTTON =
  'btn-shine bg-accent text-cream shadow-[0_10px_28px_-12px_rgba(180,101,74,0.6)] hover:bg-accent-dark hover:-translate-y-0.5';
const TEXT_LINK =
  '!min-h-0 !px-0 !rounded-none text-cocoa underline decoration-cocoa/25 underline-offset-[6px] hover:decoration-cocoa';
const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: ONE_BUTTON,
  dark: ONE_BUTTON,
  light: ONE_BUTTON,
  ghost: ONE_BUTTON,
  outline: TEXT_LINK,
};

export function buttonClass(variant: ButtonVariant = 'primary', size: keyof typeof BUTTON_SIZES = 'md') {
  return `${BUTTON_BASE} ${BUTTON_SIZES[size]} ${BUTTON_VARIANTS[variant]}`;
}

export function ButtonArrow({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-4 w-4 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 16 16"
        className="absolute inset-0 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-[140%]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        className="absolute inset-0 h-4 w-4 -translate-x-[140%] transition-transform duration-300 group-hover/btn:translate-x-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 8h10M9 4l4 4-4 4" />
      </svg>
    </span>
  );
}

export function WhatsAppGlyph({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="#25D366" />
      <path
        d="M17.1 14.3c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.1.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.6-1.5-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.6-.7 1.9-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function PrideFlagGlyph({ className = 'h-[1.05em] w-[1.25em]' }: { className?: string }) {
  const uid = useId();
  const clipId = `pride-flag-wave-${uid}`;
  const shadeId = `pride-flag-shade-${uid}`;
  return (
    <svg
      viewBox="0 0 28 22"
      className={`shrink-0 ${className}`}
      role="img"
      aria-label="LGBTQIA+ friendly"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M2 2.5C7 0.5 11.5 4.2 16.5 2.5C20 1.3 23.2 1.8 26 2.8V19.2C23.2 18.2 20 17.7 16.5 18.9C11.5 20.6 7 16.9 2 18.9Z" />
        </clipPath>
        <linearGradient id={shadeId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.1" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="58%" stopColor="#000000" stopOpacity="0.12" />
          <stop offset="84%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="28" height="4.4" fill="#E40303" />
        <rect x="0" y="4.4" width="28" height="3.1" fill="#FF8C00" />
        <rect x="0" y="7.5" width="28" height="3.1" fill="#FFED00" />
        <rect x="0" y="10.6" width="28" height="3.1" fill="#008026" />
        <rect x="0" y="13.7" width="28" height="3.1" fill="#24408E" />
        <rect x="0" y="16.8" width="28" height="5.2" fill="#732982" />
        <rect x="0" y="0" width="28" height="22" fill={`url(#${shadeId})`} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Decorative                                                          */
/* ------------------------------------------------------------------ */

export function SoftBlob({
  className = '',
  color = 'bg-blush',
  duration = 14,
}: {
  className?: string;
  color?: string;
  duration?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ x: [0, 30, -20, 0], y: [0, -25, 15, 0], scale: [1, 1.08, 0.96, 1] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
      className={`pointer-events-none absolute rounded-full blur-3xl ${color} ${className}`}
    />
  );
}

export function Divider({ className = '' }: ComponentPropsWithoutRef<'div'>) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease: EASE }}
      className={`hairline origin-left ${className}`}
    />
  );
}
