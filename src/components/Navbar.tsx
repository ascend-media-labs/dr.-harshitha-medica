import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { MONOGRAM_PATH } from '../data/clinicData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'faqs', label: 'FAQs', href: '#faqs' },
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
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF6EF]/75 backdrop-blur-xl border-b border-[#D8AE88]/60 shadow-[0_8px_28px_-4px_rgba(94,59,46,0.12)]'
          : 'bg-[#FAF6EF]/85 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10 h-[72px] lg:h-[84px] flex items-center justify-between gap-4">
        {/* Left Zone: Separate Monogram Mark + Horizontal Doctor Name */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="shrink-0 flex items-center gap-2.5 sm:gap-3.5 focus-visible:rounded-md transition-opacity duration-200 hover:opacity-90"
          aria-label="Dr. P. Harshitha Home"
        >
          <img
            src={MONOGRAM_PATH}
            alt="Dr. Harshitha Monogram"
            className="h-11 sm:h-12 lg:h-14 w-auto object-contain block shrink-0"
          />
          <span className="font-serif text-2xl sm:text-[26px] lg:text-[30px] font-medium text-[#542713] tracking-[-0.01em] whitespace-nowrap leading-none">
            Dr. P. Harshitha
          </span>
        </a>

        {/* Center Zone: Balanced Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex flex-1 items-center justify-center gap-8 xl:gap-12"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`group relative py-1.5 text-base xl:text-[17px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#542713]'
                    : 'text-[#6E4B3A] hover:text-[#542713]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#B4654A] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Zone: Pill CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={() => handleLinkClick('contact')}
            className="hidden sm:inline-flex items-center justify-center px-6 lg:px-7 py-3 text-sm lg:text-base font-medium rounded-full bg-gradient-to-r from-[#B4654A] to-[#9E533A] text-[#FAF6EF] shadow-[0_4px_14px_rgba(180,101,74,0.28)] hover:from-[#9E533A] hover:to-[#88442E] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0"
          >
            Meet Dr. Harshitha
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#D8AE88]/70 text-[#542713] bg-white shadow-sm hover:bg-[#EADCC8]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#FAF6EF]/98 backdrop-blur-md border-t border-[#D8AE88]/40 px-4 sm:px-6 py-4 shadow-[0_12px_30px_rgba(94,59,46,0.12)]"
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
                      ? 'bg-[#EADCC8]/70 text-[#542713] border-l-2 border-[#B4654A]'
                      : 'text-[#6E4B3A] hover:bg-[#EADCC8]/40 hover:text-[#542713]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#B4654A]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 min-h-[44px] px-5 py-3 rounded-full bg-gradient-to-r from-[#B4654A] to-[#9E533A] text-[#FAF6EF] text-sm font-medium inline-flex items-center justify-center shadow-sm hover:from-[#9E533A] hover:to-[#88442E] transition-colors"
            >
              Meet Dr. Harshitha
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
