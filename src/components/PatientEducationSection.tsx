import { useState } from 'react';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import {
  PATIENT_EDUCATION_ARTICLES,
  type EducationArticle,
} from '../data/clinicData';
import Modal from './Modal';

export default function PatientEducationSection() {
  const [activeArticle, setActiveArticle] = useState<EducationArticle | null>(null);

  const featuredArticle = PATIENT_EDUCATION_ARTICLES[0];
  const remainingArticles = PATIENT_EDUCATION_ARTICLES.slice(1);

  return (
    <section
      id="education"
      className="py-2.5 sm:py-3 lg:py-4 bg-[#FDFBF2] border-b border-[#542713]/10"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
        <div className="mb-2.5 sm:mb-3">
          <p className="text-[11px] font-medium tracking-wider uppercase text-[#6E4B3A] mb-1">
            Patient Education
          </p>
          <h2 className="font-serif text-xl sm:text-2xl lg:text-[2.25rem] font-semibold text-[#542713] leading-tight md:whitespace-nowrap">
            Trusted Health Guides for Informed Decisions
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-[#6E4B3A] leading-relaxed lg:whitespace-nowrap">
            Clear, accessible guides on routine screenings, menstrual health, hormonal care,
            pregnancy milestones, and minimally invasive options.
          </p>
        </div>

        {/* Featured Editorial Article */}
        <article
          onClick={() => setActiveArticle(featuredArticle)}
          className="grid grid-cols-1 md:grid-cols-2 items-stretch rounded-2xl overflow-hidden bg-[#F9F4EA] border border-[#C9B393]/55 shadow-[0_8px_30px_rgba(84,39,19,0.08)] hover:shadow-[0_16px_38px_rgba(84,39,19,0.13)] transition-all duration-300 mb-5 group cursor-pointer"
        >
          <div className="relative h-[240px] sm:h-[280px] md:h-auto md:min-h-[320px] bg-[#F7F2E4] overflow-hidden">
            {featuredArticle.image ? (
              <img
                src={featuredArticle.image}
                alt={featuredArticle.imageAlt ?? featuredArticle.title}
                referrerPolicy="no-referrer"
                className="w-full h-full md:absolute md:inset-0 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#6E4B3A]">
                <BookOpen className="w-10 h-10 stroke-[1.5]" />
              </div>
            )}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#241007]/25 via-transparent to-transparent"
            />
            <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-[#FDFBF2]/95 backdrop-blur-md border border-[#C9B393]/45 text-[11px] font-semibold tracking-wider uppercase text-[#3B1A0B] shadow-sm">
              Featured Guide
            </span>
          </div>

          {/* Framed Warm Parchment Content Panel */}
          <div className="p-2.5 sm:p-3.5 bg-gradient-to-br from-[#FBF7EE] via-[#F7EFE1] to-[#EFE2CE] flex flex-col">
            <div className="flex-1 rounded-xl border border-[#C9B393]/70 p-1 flex flex-col">
              <div className="relative flex-1 rounded-lg border border-[#C9B393]/45 p-4 sm:p-5 lg:p-6 flex flex-col justify-center overflow-hidden">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#6E4B3A] mb-3">
                  <span className="px-3 py-1 rounded-full bg-[#FBF7EE] border border-[#C9B393]/75 text-[#542713] font-medium text-[11px] shadow-[0_2px_6px_rgba(84,39,19,0.06)]">
                    {featuredArticle.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E4B3A]">
                    <Clock className="w-3.5 h-3.5 text-[#8E4E34]" />
                    {featuredArticle.readTime}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-[28px] lg:text-[31px] font-semibold text-[#3B1A0B] leading-[1.15]">
                  {featuredArticle.title}
                </h3>

                {/* Warm Gold Editorial Divider */}
                <div
                  aria-hidden="true"
                  className="my-3.5 h-[1px] w-full bg-gradient-to-r from-[#C9B393]/85 via-[#C9B393]/45 to-transparent"
                />

                <p className="text-xs sm:text-sm text-[#542713]/85 leading-relaxed mb-4 max-w-xl">
                  {featuredArticle.summary}
                </p>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveArticle(featuredArticle);
                  }}
                  className="inline-flex items-center gap-2 min-h-[40px] px-5 py-2 rounded-full bg-[#3B1A0B] border border-[#C9B393]/60 text-[#FDFBF2] text-xs sm:text-sm font-medium shadow-sm group-hover:bg-[#542713] transition-colors cursor-pointer self-start"
                >
                  <span>Read Full Guide</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Remaining 6 Educational Topics in Framed Editorial Parchment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
          {remainingArticles.map((article, index) => {
            const guideNumber = String(index + 1).padStart(2, '0');
            return (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group h-full cursor-pointer"
              >
                <div className="h-full flex flex-col rounded-2xl p-2 bg-gradient-to-br from-[#FBF7EE] via-[#F7EFE1] to-[#EFE2CE] border border-[#C9B393]/55 shadow-[0_6px_22px_rgba(84,39,19,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_16px_34px_rgba(84,39,19,0.12)] group-hover:border-[#C9B393] transition-all duration-300">
                <div className="flex-1 rounded-xl border border-[#C9B393]/65 p-1 flex flex-col">
                  <div className="flex flex-col flex-1 rounded-lg border border-[#C9B393]/40 bg-[#FFFDF9]/70 p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-0.5 rounded-full bg-[#FBF7EE] border border-[#C9B393]/75 text-[11px] font-semibold text-[#542713] shadow-[0_2px_6px_rgba(84,39,19,0.05)]">
                        {article.category}
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums text-[#8E4E34]/80">
                        {guideNumber}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg sm:text-[19px] font-semibold text-[#3B1A0B] leading-snug">
                      {article.title}
                    </h3>

                    {/* Warm Gold Editorial Divider */}
                    <div
                      aria-hidden="true"
                      className="my-3 h-[1px] w-full bg-gradient-to-r from-[#C9B393]/80 via-[#C9B393]/40 to-transparent"
                    />

                    <p className="text-xs sm:text-sm text-[#542713]/85 leading-relaxed flex-1">
                      {article.summary}
                    </p>

                    <div className="mt-4 pt-3 border-t border-[#C9B393]/45 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6E4B3A]">
                        <Clock className="w-3.5 h-3.5 text-[#8E4E34]" />
                        <span>{article.readTime}</span>
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveArticle(article);
                        }}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FBF7EE] border border-[#C9B393]/75 text-[#3B1A0B] text-xs font-semibold shadow-xs group-hover:bg-[#3B1A0B] group-hover:text-[#FDFBF2] group-hover:border-[#3B1A0B] transition-colors duration-200 cursor-pointer"
                      >
                        <span>Read Guide</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Article Reader Modal */}
      <Modal
        isOpen={activeArticle !== null}
        onClose={() => setActiveArticle(null)}
        subtitle={
          activeArticle ? `${activeArticle.category} · ${activeArticle.readTime}` : ''
        }
        title={activeArticle?.title ?? ''}
      >
        {activeArticle && (
          <div className="space-y-5 text-sm sm:text-base text-[#542713]/90 leading-relaxed">
            {activeArticle.image && (
              <div className="aspect-[16/9] rounded-lg overflow-hidden bg-[#F7F2E4] border border-[#542713]/10">
                <img
                  src={activeArticle.image}
                  alt={activeArticle.imageAlt ?? activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-3.5">
              {activeArticle.bodyParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="p-5 rounded-lg bg-white border border-[#542713]/12">
              <h4 className="font-serif text-xl font-semibold text-[#542713] mb-2.5">
                Key Takeaways
              </h4>
              <ul className="space-y-2 text-sm text-[#542713]/90">
                {activeArticle.keyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-[#542713] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs text-[#6E4B3A] pt-2 border-t border-[#542713]/10">
              Educational notice: This article provides general health awareness information and
              does not substitute for an individualized medical evaluation or clinical diagnosis.
            </p>
          </div>
        )}
      </Modal>
    </section>
  );
}
