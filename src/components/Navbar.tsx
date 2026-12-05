import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { LOGO_PATH } from '../data/clinicData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'specialities', label: 'Our Specialities', href: '#specialities' },
  { id: 'services', label: 'Our Services', href: '#services' },
  { id: 'education', label: 'Patient Education', href: '#education' },
];

interface NavbarProps {
  forcedActiveTab?: string | null;
}

export default function Navbar({ forcedActiveTab = null }: NavbarProps) {
  const [scrollActiveSection, setScrollActiveSection] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const activeSection = forcedActiveTab ?? scrollActiveSection;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (forcedActiveTab !== null) return;

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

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
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [forcedActiveTab]);

  const handleLinkClick = (id: string) => {
    if (forcedActiveTab === null) {
      setScrollActiveSection(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-t-2 border-t-[#542713] transition-all duration-300 backdrop-blur-md ${
        isScrolled
          ? 'bg-[#FDFBF2]/95 border-b border-b-[#542713]/15 shadow-[0_10px_28px_-4px_rgba(84,39,19,0.14)]'
          : 'bg-[#FDFBF2]/85 border-b border-b-[#542713]/10 shadow-[0_4px_16px_-2px_rgba(84,39,19,0.08)]'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-[64px] lg:h-[76px] flex items-center justify-between gap-3 lg:gap-6">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="shrink-0 flex items-center focus-visible:rounded-md transition-opacity duration-200 hover:opacity-90"
          aria-label="Dr. Harshitha Medical Home"
        >
          <img
            src={LOGO_PATH}
            alt="Dr. Harshitha — Gynaecologist & Laparoscopic Surgeon"
            className="h-11 sm:h-12 lg:h-[52px] w-auto object-contain block"
          />
        </a>

        {/* Zone 2: Centered Glassmorphic Pill Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full bg-[#542713]/[0.05] backdrop-blur-xl border border-[#542713]/12 p-1 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`px-3 xl:px-4 py-1.5 rounded-full text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FDFBF2]/45 backdrop-blur-md text-[#542713] border border-white/70 shadow-[0_6px_16px_-2px_rgba(84,39,19,0.16),inset_0_1px_1px_rgba(255,255,255,0.85)]'
                    : 'text-[#6E4B3A] border border-transparent hover:text-[#542713] hover:bg-[#FDFBF2]/25 hover:backdrop-blur-sm'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Appointment CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs lg:text-sm font-medium rounded-full bg-[#542713] text-[#FDFBF2] shadow-[0_4px_14px_rgba(84,39,19,0.20)] hover:bg-[#3B1A0B] hover:shadow-[0_6px_20px_rgba(84,39,19,0.28)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <span>Book Appointment</span>
            <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#542713]/15 text-[#542713] bg-white shadow-sm hover:bg-[#F7F2E4] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#FDFBF2]/98 backdrop-blur-md border-t border-[#542713]/12 px-4 sm:px-6 py-4 shadow-[0_12px_30px_rgba(84,39,19,0.12)]"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleLinkClick(item.id)}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-[#FDFBF2]/50 backdrop-blur-md text-[#542713] border border-white/70 shadow-[0_4px_14px_rgba(84,39,19,0.07),inset_0_1px_1px_rgba(255,255,255,0.8)]'
                      : 'text-[#6E4B3A] hover:bg-[#F7F2E4]/60 hover:text-[#542713]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#542713]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 min-h-[44px] px-5 py-3 rounded-full bg-[#542713] text-[#FDFBF2] text-sm font-medium inline-flex items-center justify-center gap-1.5 shadow-sm hover:bg-[#3B1A0B] transition-colors"
            >
              <span>Book Appointment</span>
              <ArrowUpRight className="w-4 h-4 stroke-[1.75]" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
