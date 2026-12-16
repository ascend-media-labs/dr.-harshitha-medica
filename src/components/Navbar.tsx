import { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_CONTACT, MONOGRAM_PATH } from '../data/clinicData';
import { EASE, buttonClass, ButtonArrow } from './ui';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  forcedActiveTab?: string | null;
}

export default function Navbar({ forcedActiveTab = null }: NavbarProps) {
  const [scrollActiveSection, setScrollActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const activeSection = forcedActiveTab ?? scrollActiveSection;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (forcedActiveTab !== null) return;

    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setScrollActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [forcedActiveTab]);

  const handleLinkClick = (id: string) => {
    if (forcedActiveTab === null) setScrollActiveSection(id);
    setMobileMenuOpen(false);
  };

  const pillTarget = hovered ?? activeSection;

  return (
    <>
      <header className="sticky top-0 z-50 w-full px-3 sm:px-5 pt-3">
        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
          className={`mx-auto flex max-w-[1280px] xl:max-w-[1440px] 2xl:max-w-[1600px] items-center justify-between gap-4 rounded-full border px-3 sm:px-4 transition-all duration-500 ease-[var(--ease-premium)] ${
            isScrolled || mobileMenuOpen
              ? 'h-[64px] border-white/70 bg-cream/80 shadow-[0_18px_50px_-18px_rgba(84,39,19,0.35)] backdrop-blur-xl'
              : 'h-[72px] border-transparent bg-cream/40 backdrop-blur-md'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={() => handleLinkClick('home')}
            className="group flex shrink-0 items-center gap-2.5 pl-1"
            aria-label="Dr. P. Harshitha — Home"
          >
            <span className="relative grid shrink-0 place-items-center bg-transparent transition-transform duration-500 group-hover:scale-105">
              <img src={MONOGRAM_PATH} alt="" className="h-10 w-auto max-w-none object-contain sm:h-11" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-[22px] sm:text-2xl font-medium text-cocoa">
                Dr. P. Harshitha
              </span>
              <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.16em] text-clay sm:block">
                Obstetrician &amp; Gynaecologist · Laparoscopic Surgeon
              </span>
            </span>
          </a>

          {/* Desktop navigation with sliding pill */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 rounded-full bg-white/60 p-1 ring-1 ring-line/80"
            onMouseLeave={() => setHovered(null)}
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  onMouseEnter={() => setHovered(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-5 py-2 text-[14px] font-medium transition-colors duration-300 ${
                    pillTarget === item.id ? 'text-cream' : 'text-taupe hover:text-cocoa'
                  }`}
                >
                  {pillTarget === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-cocoa shadow-[0_6px_16px_-6px_rgba(46,20,8,0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right */}
          <div className="flex shrink-0 items-center gap-2">
            <a
              href={CLINIC_CONTACT.telHref}
              aria-label={`Call ${CLINIC_CONTACT.phone}`}
              className="hidden md:inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-cocoa transition-all duration-300 hover:border-clay hover:text-clay xl:hidden"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={CLINIC_CONTACT.telHref}
              className="hidden xl:flex flex-col items-end pr-2 leading-tight"
            >
              <span className="text-[10px] uppercase tracking-[0.2em] text-taupe">Appointments</span>
              <span className="text-sm font-medium tabular-nums text-cocoa">{CLINIC_CONTACT.phone}</span>
            </a>
            <span className="hidden sm:inline-flex">
              <a
                href="#contact"
                onClick={() => handleLinkClick('contact')}
                className={`${buttonClass('primary', 'sm')} !min-h-[44px] !px-5`}
              >
                Book an appointment
                <ButtonArrow />
              </a>
            </span>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-cocoa text-cream cursor-pointer"
            >
              <span className="sr-only">Menu</span>
              <span className="relative block h-3 w-5">
                <span
                  className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-all duration-300 ${
                    mobileMenuOpen ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] bg-current transition-all duration-300 ${
                    mobileMenuOpen
                      ? 'top-1/2 w-5 -translate-y-1/2 -rotate-45'
                      : 'bottom-0 w-3.5'
                  }`}
                />
              </span>
            </button>
          </div>
        </motion.div>
      </header>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="absolute inset-0 bg-cocoa-deep"
              initial={{ clipPath: 'circle(0% at 92% 6%)' }}
              animate={{ clipPath: 'circle(150% at 92% 6%)' }}
              exit={{ clipPath: 'circle(0% at 92% 6%)' }}
              transition={{ duration: 0.7, ease: EASE }}
            />
            <div className="relative flex h-full flex-col justify-between px-6 pb-10 pt-28 sm:px-10">
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_ITEMS.map((item, i) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={item.href}
                      onClick={() => handleLinkClick(item.id)}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: EASE }}
                      className="group flex items-baseline justify-between border-b border-cream/10 py-4"
                    >
                      <span
                        className={`font-serif text-[clamp(2.4rem,9vw,3.5rem)] leading-none transition-colors ${
                          isActive ? 'italic text-gold' : 'text-cream group-hover:text-gold'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="text-xs tabular-nums text-cream/40">0{i + 1}</span>
                    </motion.a>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: EASE }}
                className="space-y-5"
              >
                <a
                  href="#contact"
                  onClick={() => handleLinkClick('contact')}
                  className={`${buttonClass('primary', 'lg')} w-full`}
                >
                  Book an appointment
                  <ButtonArrow />
                </a>
                <div className="flex items-center justify-between text-sm text-cream/60">
                  <a href={CLINIC_CONTACT.telHref} className="tabular-nums hover:text-cream">
                    {CLINIC_CONTACT.phone}
                  </a>
                  <span>Mon – Sat · 10 – 6</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
