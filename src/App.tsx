import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import AboutDoctor from './components/AboutDoctor';
import CareForEveryStageSection from './components/CareForEveryStageSection';
import CategoryDetailPage from './components/CategoryDetailPage';
import ConditionsSection from './components/ConditionsSection';
import ContactSection from './components/ContactSection';
import FAQSection from './components/FAQSection';
import FirstVisitSection from './components/FirstVisitSection';
import Footer from './components/Footer';
import HeroCarousel from './components/HeroCarousel';
import Navbar from './components/Navbar';
import ServiceDetailPage from './components/ServiceDetailPage';
import ServicesSection from './components/ServicesSection';
import WhatsAppButton from './components/WhatsAppButton';
import WhyChooseSection from './components/WhyChooseSection';
import {
  CLINIC_SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
  type ServiceItem,
} from './data/clinicData';

export type IndividualSection =
  | 'about'
  | 'services'
  | 'faqs'
  | 'contact';

export type ActiveView =
  | { kind: 'home' }
  | { kind: 'section'; section: IndividualSection }
  | { kind: 'categoryDetail'; categoryId: ServiceCategoryId }
  | { kind: 'serviceDetail'; serviceId: string };

const INDIVIDUAL_SECTIONS: ReadonlySet<string> = new Set([
  'about',
  'services',
  'faqs',
  'contact',
]);

function getViewFromHash(): ActiveView {
  const hash = window.location.hash;
  if (hash.startsWith('#category/')) {
    const id = hash.slice('#category/'.length) as ServiceCategoryId;
    if (SERVICE_CATEGORIES.some((c) => c.id === id)) {
      return { kind: 'categoryDetail', categoryId: id };
    }
  }
  if (hash.startsWith('#service/')) {
    const id = hash.slice('#service/'.length);
    if (CLINIC_SERVICES.some((s) => s.id === id)) {
      return { kind: 'serviceDetail', serviceId: id };
    }
  }
  const key = hash.startsWith('#') ? hash.slice(1) : hash;
  if (INDIVIDUAL_SECTIONS.has(key)) {
    return { kind: 'section', section: key as IndividualSection };
  }
  return { kind: 'home' };
}

export default function App() {
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [activeView, setActiveView] = useState<ActiveView>(() => getViewFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      const nextView = getViewFromHash();
      setActiveView(nextView);
      if (nextView.kind === 'home' && window.location.hash === '#approach') {
        window.requestAnimationFrame(() => {
          document.getElementById('approach')?.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const activeService =
    activeView.kind === 'serviceDetail'
      ? CLINIC_SERVICES.find((s) => s.id === activeView.serviceId) ?? null
      : null;

  const handleOpenServiceDetail = (service: ServiceItem) => {
    window.location.hash = `#service/${service.id}`;
    setActiveView({ kind: 'serviceDetail', serviceId: service.id });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategoryDetail = (categoryId: ServiceCategoryId) => {
    window.location.hash = `#category/${categoryId}`;
    setActiveView({ kind: 'categoryDetail', categoryId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToServices = () => {
    window.location.hash = '#services';
    setActiveView({ kind: 'section', section: 'services' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceForAppointment = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    window.location.hash = '#contact';
    setActiveView({ kind: 'section', section: 'contact' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navbarActiveTab =
    activeView.kind === 'home'
      ? null
      : activeView.kind === 'serviceDetail' || activeView.kind === 'categoryDetail'
      ? 'services'
      : activeView.section;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FDFBF2] text-[#542713]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#542713] focus:text-[#FDFBF2] focus:text-sm"
      >
        Skip to main content
      </a>

      <Navbar forcedActiveTab={navbarActiveTab} />

      <main id="main-content" className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait">
          <motion.div
            key={
              activeService
                ? `service-${activeService.id}`
                : activeView.kind === 'categoryDetail'
                ? `category-${activeView.categoryId}`
                : activeView.kind === 'section'
                ? `section-${activeView.section}`
                : 'home'
            }
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeService ? (
              <ServiceDetailPage
                service={activeService}
                onBackToServices={handleBackToServices}
                onBookConsultation={handleSelectServiceForAppointment}
                onSelectOtherService={handleOpenServiceDetail}
              />
            ) : activeView.kind === 'categoryDetail' ? (
              <CategoryDetailPage
                categoryId={activeView.categoryId}
                onBackToServices={handleBackToServices}
                onBookConsultation={handleSelectServiceForAppointment}
                onSelectServiceDetail={handleOpenServiceDetail}
              />
            ) : activeView.kind === 'section' ? (
              <>
                {activeView.section === 'about' && <AboutDoctor isStandalone />}
                {activeView.section === 'services' && (
                  <ServicesSection
                    onSelectServiceDetail={handleOpenServiceDetail}
                    onSelectCategoryDetail={handleOpenCategoryDetail}
                    onBookService={handleSelectServiceForAppointment}
                  />
                )}
                {activeView.section === 'faqs' && <FAQSection isStandalone />}
                {activeView.section === 'contact' && (
                  <ContactSection preselectedService={preselectedService} />
                )}
              </>
            ) : (
              <>
                <HeroCarousel />
                <CareForEveryStageSection />
                <AboutDoctor />
                <ServicesSection
                  onSelectServiceDetail={handleOpenServiceDetail}
                  onSelectCategoryDetail={handleOpenCategoryDetail}
                  onBookService={handleSelectServiceForAppointment}
                />
                <WhyChooseSection />
                <ConditionsSection />
                <FirstVisitSection />
                <FAQSection />
                <ContactSection preselectedService={preselectedService} />
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}
