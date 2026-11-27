import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS, GUIDELINES_CATEGORIES } from '../data/platformData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';

export function GuidelinesPage() {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="bg-[var(--v-bg)] border-b border-[var(--v-border)]">
      {/* Header */}
      <section className="border-b border-[var(--v-border)] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
            {lang === 'ar' ? 'مركز الإرشادات الأكاديمية · VERTEX' : 'Structured Academic Resource Center'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.06] max-w-4xl mb-6">
            {lang === 'ar'
              ? 'الإرشادات والضوابط التعليمية للطلاب'
              : 'Student, Registration & Academic Guidelines.'}
          </h1>
          <p className="text-base lg:text-lg leading-[1.75] text-[var(--v-muted)] max-w-3xl">
            {lang === 'ar'
              ? 'دليل منظم يوضح تعليمات الطلاب، وخطوات التسجيل في الدورات، وإرشادات الدراسة، وأطر التقييم والشهادات، والأسئلة الشائعة.'
              : 'Clear operational standards covering student expectations, course registration steps, learning workflows, assessment orientation, certificate policies, and frequently asked questions.'}
          </p>
        </div>
      </section>

      {/* 6 Structured Guideline Categories */}
      <section className="py-16 lg:py-20 bg-[var(--v-surface)] border-b border-[var(--v-border)]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDELINES_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-[var(--v-border-subtle)]">
                    <span className="font-mono text-xs text-[var(--v-gold)]">{cat.index}</span>
                    <BookOpen className="w-4 h-4 text-[var(--v-teal)]" />
                  </div>
                  <h2 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-3">
                    {cat.title[lang]}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--v-muted)] mb-5">
                    {cat.summary[lang]}
                  </p>
                  <ul className="space-y-3">
                    {cat.items[lang].map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--v-ink)]/90"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions (FAQ) Accordion */}
      <section className="py-16 lg:py-24 bg-[var(--v-bg)]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>{lang === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}</span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)] leading-[1.12] mb-4">
                {lang === 'ar'
                  ? 'إجابات واضحة حول المدارس والشهادات والتسجيل'
                  : 'Answers on Schools, Certificates & Enrollment'}
              </h2>
              <p className="text-sm text-[var(--v-muted)] leading-relaxed mb-6">
                {lang === 'ar'
                  ? 'هل تحتاج إلى استشارة إضافية أو تود استعراض الدورات المتاحة؟ انتقل مباشرة إلى الدورات التعليمية أو صفحة التقييم.'
                  : 'Need additional clarification before enrolling? Explore our Educational Courses or share direct questions via Evaluation & Advising.'}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'schools' })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
                >
                  <span>{lang === 'ar' ? 'الدورات التعليمية' : 'Educational Courses'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('evaluation')}
                  className="inline-flex items-center px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] rounded-md transition-colors"
                >
                  {lang === 'ar' ? 'صفحة التقييم' : 'Evaluation Hub'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-3">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full text-start px-6 py-5 flex items-center justify-between gap-4 hover:bg-[var(--v-elevated)] transition-colors"
                    >
                      <span className="font-display text-lg sm:text-xl font-medium text-[var(--v-ink)]">
                        {item.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[var(--v-gold)] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-1 text-sm leading-[1.75] text-[var(--v-muted)] border-t border-[var(--v-border-subtle)]">
                        {item.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
