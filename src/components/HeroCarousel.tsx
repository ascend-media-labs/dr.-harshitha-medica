import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/clinicData';

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || HERO_SLIDES.length <= 1) return;

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const activeSlide = HERO_SLIDES[currentIndex];
  const slideNumber = String(currentIndex + 1).padStart(2, '0');
  const totalSlides = String(HERO_SLIDES.length).padStart(2, '0');

  return (
    <section
      id="home"
      aria-label="Dr. Harshitha Medical hero showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[calc(100svh-66px)] lg:h-[calc(100svh-78px)] min-h-[400px] flex flex-col justify-center gap-7 sm:gap-9 py-6 overflow-hidden bg-[#241007]"
    >
      {/* Full-Bleed Background Image Carousel */}
      {HERO_SLIDES.map((slide, index) => {
        const isCurrent = index === currentIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isCurrent ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover object-center transition-transform duration-[5500ms] ease-out ${
                isCurrent ? 'scale-100' : 'scale-105'
              }`}
            />
          </div>
        );
      })}

      {/* Layered Warm Chocolate Contrast Scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#241007]/88 via-[#241007]/58 to-[#241007]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#241007]/80 via-transparent to-[#241007]/25"
      />

      {/* Subtle Luxury Architectural Inset Frame */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-2.5 sm:inset-3 lg:inset-5 z-10 rounded-xl border border-[#FDFBF2]/18 pointer-events-none"
      />

      {/* Foreground Editorial Typography */}
      <div className="relative z-20 w-full px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="max-w-5xl">
          <div className="flex items-center gap-2.5 mb-1.5 sm:mb-2">
            <span aria-hidden="true" className="w-7 h-[1px] bg-[#EFE8D8]/75 shrink-0" />
            <p className="text-[11px] sm:text-xs font-medium tracking-[0.15em] uppercase text-[#EFE8D8]">
              Dr. Harshitha · Gynaecologist &amp; Laparoscopic Surgeon
            </p>
          </div>

          <h1 className="font-serif text-[clamp(2rem,4.2vw,3.75rem)] font-semibold text-[#FDFBF2] leading-[1.08] tracking-[-0.01em] mb-2.5 sm:mb-3">
            Compassionate Care.
            <br />
            <span className="italic font-medium text-[#F7F2E4]">
              Confident Women&apos;s Health.
            </span>
          </h1>

          <p className="text-sm sm:text-[15px] lg:text-base text-[#F7F2E4]/92 leading-relaxed max-w-xl mb-4 sm:mb-5">
            Dedicated to women&apos;s health with personalized care, advanced laparoscopic
            expertise and compassionate medical guidance.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] sm:min-h-[44px] px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-[#FDFBF2] text-[#542713] text-sm font-semibold hover:bg-white transition-colors duration-200 whitespace-nowrap shrink-0 shadow-sm"
            >
              <span>Book an Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center min-h-[42px] sm:min-h-[44px] px-5 sm:px-6 py-2 sm:py-2.5 rounded-full border border-[#FDFBF2]/45 bg-[#241007]/35 backdrop-blur-sm text-[#FDFBF2] text-sm font-medium hover:bg-[#FDFBF2]/15 transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Integrated Editorial Slide Bar & Controls */}
      <div className="relative z-20 w-full px-5 sm:px-8 lg:px-10 xl:px-12">
        <div className="pt-3 border-t border-[#FDFBF2]/18 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 pr-16 sm:pr-20">
          {/* Active Slide Caption + Counter */}
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="text-xs font-medium tabular-nums text-[#EFE8D8] shrink-0">
              {slideNumber} / {totalSlides}
            </span>
            <span aria-hidden="true" className="w-[1px] h-4 bg-[#FDFBF2]/25 shrink-0" />
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-[#FDFBF2] truncate">
                {activeSlide.caption}
              </p>
              <p className="hidden sm:block text-xs text-[#EFE8D8]/80 truncate">
                {activeSlide.subcaption}
              </p>
            </div>
          </div>

          {/* Pagination Indicators & Arrow Controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
            <div
              className="flex items-center gap-1"
              role="tablist"
              aria-label="Choose hero slide"
            >
              {HERO_SLIDES.map((slide, index) => {
                const isSelected = index === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                    onClick={() => setCurrentIndex(index)}
                    className="min-w-[32px] min-h-[40px] inline-flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isSelected
                          ? 'w-7 bg-[#FDFBF2]'
                          : 'w-2.5 bg-[#FDFBF2]/40 hover:bg-[#FDFBF2]/75'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#241007]/45 backdrop-blur-sm border border-[#FDFBF2]/25 text-[#FDFBF2] hover:bg-[#FDFBF2] hover:text-[#542713] transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous slide"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#241007]/45 backdrop-blur-sm border border-[#FDFBF2]/25 text-[#FDFBF2] hover:bg-[#FDFBF2] hover:text-[#542713] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#241007]/45 backdrop-blur-sm border border-[#FDFBF2]/25 text-[#FDFBF2] hover:bg-[#FDFBF2] hover:text-[#542713] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
