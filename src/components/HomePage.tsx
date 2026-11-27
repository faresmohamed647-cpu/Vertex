import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Handshake,
  Info,
  Layers,
  MessageSquareQuote,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import { HeroSection } from './HeroSection';
import { EditorialMarquee } from './EditorialMarquee';
import { EditorialServicesSection } from './EditorialServicesSection';
import { WhyVertexSection } from './WhyVertexSection';
import { OrbitalShowcaseSection } from './OrbitalShowcaseSection';
import { LearningExperienceSection } from './LearningExperienceSection';
import { TestimonialsSection } from './TestimonialsSection';
import { ContactCtaSection } from './ContactCtaSection';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { UI_COPY } from '../data/translations';
import {
  ACADEMY_SCHOOLS,
  HOME_ACHIEVEMENTS,
  HOME_MESSAGES,
  HOME_OBJECTIVES,
  INTERNATIONAL_ACCREDITATIONS_SLOTS,
  LATEST_NEWS,
  LEADERSHIP_PROFILES,
  SHORT_COURSES,
  SUCCESS_PARTNERS_SLOTS,
} from '../data/platformData';

interface HomePageProps {
  onOpenApply: (programTitle?: string) => void;
}

export function HomePage({ onOpenApply }: HomePageProps) {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const identity = UI_COPY[lang].homeIdentity;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const founderProfile = LEADERSHIP_PROFILES.find((p) => p.id === 'prof-dr-rania');

  const serviceActions = [
    () => navigateTo('courses', { coursesTab: 'schools' }),
    () => navigateTo('courses', { coursesTab: 'short-courses' }),
    () => navigateTo('courses', { coursesTab: 'services', serviceTab: 'workshops' }),
    () => navigateTo('guidelines'),
  ];

  const additionalServiceQuickLinks = [
    {
      id: 'workshops' as const,
      code: '01',
      title: { en: 'Hands-on Workshops', ar: 'ورش العمل التطبيقية' },
      desc: {
        en: 'Practical AST plate reading, QC chart modeling & LIS rule testing.',
        ar: 'تطبيق عملي لقراءة الحساسية ومخططات الجودة واختبار LIS.',
      },
    },
    {
      id: 'webinars' as const,
      code: '02',
      title: { en: 'Experts Free Webinars', ar: 'ندوات الخبراء المجانية' },
      desc: {
        en: 'Open interactive seminars led by domain educators across the 4 Schools.',
        ar: 'ندوات مفتوحة وتفاعلية يقودها الخبراء عبر المدارس الأربع.',
      },
    },
    {
      id: 'library' as const,
      code: '03',
      title: { en: 'Books & Scientific Materials', ar: 'الكتب والأدلة العلمية' },
      desc: {
        en: 'Searchable library of approved guidelines, references, and study packs.',
        ar: 'مكتبة قابلة للبحث للأدلة العلمية والكتب والمواد المعتمدة.',
      },
    },
    {
      id: 'support' as const,
      code: '04',
      title: { en: 'Accreditation Technical Support', ar: 'الدعم الفني للاعتماد' },
      desc: {
        en: 'Ask the Experts consultation for ISO 15189, safety & readiness.',
        ar: 'خدمة اسأل الخبراء لدعم الجاهزية لمعايير الجودة والاعتماد.',
      },
    },
  ];

  return (
    <>
      <HeroSection />
      <EditorialMarquee />

      {/* ================================================================= */}
      {/* 1 & 2. WHO WE ARE · WHAT WE DO · VISION & MISSION · CORE SERVICES */}
      {/* ================================================================= */}
      <section
        id="institutional-identity"
        className="bg-[var(--v-surface)] border-b border-[var(--v-border)] py-20 lg:py-28"
      >
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {identity.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[46px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.08]">
              {identity.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <article className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Compass className="w-5 h-5 text-[var(--v-teal)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {identity.whatWeDoTitle}
                </h3>
              </div>
              <p className="text-sm lg:text-[15px] leading-[1.75] text-[var(--v-muted)]">
                {identity.whatWeDoText}
              </p>
            </article>

            <article className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-5 h-5 text-[var(--v-gold)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {identity.whoWeAreTitle}
                </h3>
              </div>
              <p className="text-sm lg:text-[15px] leading-[1.75] text-[var(--v-muted)]">
                {identity.whoWeAreText}
              </p>
            </article>

            <article className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <BookOpen className="w-5 h-5 text-[var(--v-teal)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {identity.missionTitle}
                </h3>
              </div>
              <p className="text-sm lg:text-[15px] leading-[1.75] text-[var(--v-muted)]">
                {identity.missionText}
              </p>
            </article>

            <article className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 lg:p-8">
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-5 h-5 text-[var(--v-gold)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {identity.visionTitle}
                </h3>
              </div>
              <p className="text-sm lg:text-[15px] leading-[1.75] text-[var(--v-muted)]">
                {identity.visionText}
              </p>
            </article>
          </div>

          {/* 3 & 4. FOUNDER'S MESSAGE & CEO'S MESSAGE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
            <article className="bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-xl p-7 lg:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--v-gold)]">
                    <MessageSquareQuote className="w-4 h-4" />
                    {lang === 'ar' ? 'كلمة المؤسس' : "Founder's Message"}
                  </span>
                  <span className="text-[11px] text-[var(--v-muted)]">
                    {HOME_MESSAGES.founder.status[lang]}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full overflow-hidden border border-[var(--v-gold)]/50 bg-[var(--v-surface)] shrink-0">
                    {founderProfile?.portraitUrl ? (
                      <ResilientImage
                        src={founderProfile.portraitUrl}
                        alt={HOME_MESSAGES.founder.speaker[lang]}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-display text-xl text-[var(--v-gold)]">
                        PR
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                      {HOME_MESSAGES.founder.heading[lang]}
                    </h3>
                    <p className="text-xs text-[var(--v-teal)] mt-0.5">
                      {HOME_MESSAGES.founder.role[lang]}
                    </p>
                  </div>
                </div>

                <blockquote className="text-sm leading-[1.85] text-[var(--v-muted)] border-s-2 border-[var(--v-gold)]/60 ps-4">
                  {HOME_MESSAGES.founder.quote[lang]}
                </blockquote>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('about', { anchorId: 'leadership-team' })}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--v-teal)] hover:text-[var(--v-accent)] transition-colors self-start"
              >
                <span>{lang === 'ar' ? 'عرض ملف القيادة الأكاديمية' : 'View Leadership Profile'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </article>

            <article className="bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-xl p-7 lg:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--v-teal)]">
                    <MessageSquareQuote className="w-4 h-4" />
                    {lang === 'ar' ? 'كلمة الرئيس التنفيذي' : "CEO's Message"}
                  </span>
                  <span className="text-[11px] text-[var(--v-muted)]">
                    {HOME_MESSAGES.ceo.status[lang]}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-5">
                  <div className="w-16 h-16 rounded-full border border-[var(--v-teal)]/50 bg-[var(--v-surface)] flex items-center justify-center font-display text-xl text-[var(--v-teal)] shrink-0">
                    DA
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                      {HOME_MESSAGES.ceo.heading[lang]}
                    </h3>
                    <p className="text-xs text-[var(--v-gold)] mt-0.5">
                      {HOME_MESSAGES.ceo.role[lang]}
                    </p>
                  </div>
                </div>

                <blockquote className="text-sm leading-[1.85] text-[var(--v-muted)] border-s-2 border-[var(--v-teal)]/60 ps-4">
                  {HOME_MESSAGES.ceo.quote[lang]}
                </blockquote>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('about', { anchorId: 'leadership-team' })}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--v-gold)] hover:text-[var(--v-teal)] transition-colors self-start"
              >
                <span>{lang === 'ar' ? 'تعرّف على فريق القيادة' : 'Meet Executive Leadership'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </button>
            </article>
          </div>

          {/* 5. OUR OBJECTIVES & 6. OUR ACHIEVEMENTS */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-7 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl p-7 lg:p-8">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[var(--v-border-subtle)]">
                <Target className="w-5 h-5 text-[var(--v-gold)]" />
                <h3 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                  {lang === 'ar' ? 'أهدافنا الاستراتيجية' : 'Our Objectives'}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {HOME_OBJECTIVES.map((obj) => (
                  <div
                    key={obj.index}
                    className="p-4 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-subtle)]"
                  >
                    <span className="font-mono text-xs text-[var(--v-gold)] block mb-1.5">
                      {obj.index}
                    </span>
                    <h4 className="font-display text-lg font-medium text-[var(--v-ink)] mb-1.5">
                      {obj.title[lang]}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--v-muted)]">
                      {obj.text[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl p-7 lg:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 pb-4 mb-6 border-b border-[var(--v-border-subtle)]">
                  <Trophy className="w-5 h-5 text-[var(--v-teal)]" />
                  <h3 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                    {lang === 'ar' ? 'إنجازاتنا الأكاديمية' : 'Our Achievements'}
                  </h3>
                </div>
                <div className="space-y-4">
                  {HOME_ACHIEVEMENTS.map((ach) => (
                    <div
                      key={ach.code}
                      className="p-4 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-subtle)]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-mono text-xs text-[var(--v-gold)]">{ach.code}</span>
                      </div>
                      <h4 className="font-display text-lg font-medium text-[var(--v-ink)] mb-1">
                        {ach.label[lang]}
                      </h4>
                      <p className="text-xs leading-relaxed text-[var(--v-muted)]">
                        {ach.detail[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Educational Services Strip */}
          <div className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 lg:p-9 mb-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[var(--v-border)]">
              <h3 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                {identity.servicesTitle}
              </h3>
              <button
                type="button"
                onClick={() => navigateTo('about')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--v-accent)] hover:text-[var(--v-teal)] transition-colors"
              >
                <span>{lang === 'ar' ? 'اقرأ المزيد عن الأكاديمية' : 'Read Full Academy Overview'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {identity.servicesItems.map((item, idx) => (
                <div
                  key={item.code}
                  className="flex flex-col justify-between p-5 bg-[var(--v-surface)] border border-[var(--v-border-subtle)] hover:border-[var(--v-border-strong)] rounded-md transition-colors"
                >
                  <div>
                    <span className="font-mono text-xs text-[var(--v-gold)] block mb-2">
                      {item.code}
                    </span>
                    <h4 className="font-display text-xl font-medium text-[var(--v-ink)] mb-2">
                      {item.name}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--v-muted)] mb-5">
                      {item.desc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={serviceActions[idx]}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--v-teal)] hover:text-[var(--v-accent)] transition-colors self-start"
                  >
                    <span>{item.action}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Additional Educational Services Hub Strip */}
            <div className="pt-6 border-t border-[var(--v-border-subtle)]">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--v-gold)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {lang === 'ar'
                    ? 'الخدمات التعليمية الإضافية'
                    : 'Additional Educational Services Hub'}
                </span>
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'services', serviceTab: 'workshops' })}
                  className="text-xs font-semibold text-[var(--v-accent)] hover:text-[var(--v-teal)]"
                >
                  {lang === 'ar' ? 'فتح بوابة الخدمات' : 'Open Services Hub'}
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {additionalServiceQuickLinks.map((svc) => (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() =>
                      navigateTo('courses', { coursesTab: 'services', serviceTab: svc.id })
                    }
                    className="text-start p-4 rounded-md bg-[var(--v-surface)] border border-[var(--v-border-subtle)] hover:border-[var(--v-teal)] transition-colors"
                  >
                    <span className="font-mono text-[11px] text-[var(--v-gold)]">{svc.code}</span>
                    <p className="font-display text-lg font-medium text-[var(--v-ink)] mt-1">
                      {svc.title[lang]}
                    </p>
                    <p className="text-xs text-[var(--v-muted)] mt-1 leading-relaxed">
                      {svc.desc[lang]}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 4 Official Schools Quick Access + Short Courses Snapshot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14">
            <div className="lg:col-span-7 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7">
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[var(--v-border-subtle)]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--v-gold)]">
                    {lang === 'ar' ? 'أربع مدارس أكاديمية مستقلة' : 'Four Official Independent Schools'}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)] mt-1">
                    {lang === 'ar' ? 'اختر المدرسة لاستعراض الأقسام والبرامج' : 'Select a School to Inspect Divisions & Programs'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'schools' })}
                  className="text-xs font-semibold text-[var(--v-accent)] hover:text-[var(--v-teal)] transition-colors whitespace-nowrap"
                >
                  {lang === 'ar' ? 'كل المدارس' : 'All Schools'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ACADEMY_SCHOOLS.map((school) => (
                  <button
                    key={school.id}
                    type="button"
                    onClick={() =>
                      navigateTo('courses', { coursesTab: 'schools', schoolId: school.id })
                    }
                    className="text-start p-4 bg-[var(--v-surface)] border border-[var(--v-border-subtle)] hover:border-[var(--v-teal)] rounded-md transition-colors group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-[11px] text-[var(--v-gold)]">
                        {school.index} · {school.code}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--v-teal)]">
                        {school.divisions.length} {lang === 'ar' ? 'أقسام' : 'Div.'}
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-medium text-[var(--v-ink)] group-hover:text-[var(--v-teal)] transition-colors leading-snug">
                      {school.shortName[lang]}
                    </h4>
                    <p className="text-xs text-[var(--v-muted)] line-clamp-2 mt-1">
                      {school.divisionTagline[lang]}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7">
              <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-[var(--v-border-subtle)]">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--v-gold)]">
                    {lang === 'ar' ? 'الدورات القصيرة (4 مسارات)' : 'Focused Short Courses (4 Categories)'}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)] mt-1">
                    {lang === 'ar'
                      ? 'المختبرات · الجودة · تقنية المعلومات · اقتصاديات الصحة'
                      : 'Lab · Quality · IT · Health Economics'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'short-courses' })}
                  className="text-xs font-semibold text-[var(--v-accent)] hover:text-[var(--v-teal)] transition-colors whitespace-nowrap"
                >
                  {lang === 'ar' ? 'عرض الكل' : 'View All'}
                </button>
              </div>

              <ul className="divide-y divide-[var(--v-border-subtle)]">
                {SHORT_COURSES.slice(0, 5).map((course) => (
                  <li key={course.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-[var(--v-ink)] truncate">
                        {course.title[lang]}
                      </p>
                      <p className="text-[11px] text-[var(--v-muted)]">
                        {course.subcategoryTag[lang]} · {course.duration[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateTo('courses', { coursesTab: 'short-courses' })}
                      className="text-[11px] font-semibold text-[var(--v-teal)] hover:text-[var(--v-accent)] shrink-0"
                    >
                      {lang === 'ar' ? 'تفاصيل' : 'Details'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7. LATEST NEWS */}
          <div className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl p-7 lg:p-8 mb-14">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-7 border-b border-[var(--v-border-subtle)]">
              <div className="flex items-center gap-3">
                <Newspaper className="w-5 h-5 text-[var(--v-gold)]" />
                <h3 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                  {lang === 'ar' ? 'أحدث الأخبار والإعلانات الأكاديمية' : 'Latest News & Academy Updates'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('courses', { coursesTab: 'webinars' })}
                className="text-xs font-semibold text-[var(--v-teal)] hover:text-[var(--v-accent)]"
              >
                {lang === 'ar' ? 'تصفح الندوات القادمة' : 'Browse Upcoming Sessions'}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {LATEST_NEWS.map((item) => (
                <article
                  key={item.id}
                  className="p-5 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-subtle)] space-y-2.5"
                >
                  <p className="font-mono text-[11px] text-[var(--v-gold)]">
                    {item.category[lang]} · {item.dateLabel[lang]}
                  </p>
                  <h4 className="font-display text-xl font-medium text-[var(--v-ink)] leading-snug">
                    {item.title[lang]}
                  </h4>
                  <p className="text-xs leading-relaxed text-[var(--v-muted)]">
                    {item.summary[lang]}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* 8. INTERNATIONAL ACCREDITATIONS & 9. SUCCESS PARTNERS (Transparent Slots) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl p-7 space-y-5">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[var(--v-gold)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {lang === 'ar' ? 'الاعتمادات الدولية' : 'International Accreditations'}
                </h3>
              </div>
              <div className="space-y-3">
                {INTERNATIONAL_ACCREDITATIONS_SLOTS.map((slot) => (
                  <div
                    key={slot.code}
                    className="p-4 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-subtle)]"
                  >
                    <p className="font-mono text-[11px] text-[var(--v-gold)] mb-1">{slot.code}</p>
                    <h4 className="font-display text-lg font-medium text-[var(--v-ink)] mb-1">
                      {slot.title[lang]}
                    </h4>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {slot.status[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl p-7 space-y-5">
              <div className="flex items-center gap-3">
                <Handshake className="w-5 h-5 text-[var(--v-teal)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {lang === 'ar' ? 'شركاء النجاح' : 'Success Partners'}
                </h3>
              </div>
              <div className="space-y-3">
                {SUCCESS_PARTNERS_SLOTS.map((partner) => (
                  <div
                    key={partner.code}
                    className="p-4 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-subtle)]"
                  >
                    <p className="font-mono text-[11px] text-[var(--v-teal)] mb-1">{partner.code}</p>
                    <h4 className="font-display text-lg font-medium text-[var(--v-ink)] mb-1">
                      {partner.name[lang]}
                    </h4>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {partner.note[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] text-xs text-[var(--v-muted)]">
            <Info className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
            <p>
              {lang === 'ar'
                ? 'التزام الشفافية المؤسسية: تُعرض الاعتمادات الرسمية، وشعارات شركاء النجاح، ونصوص القيادة الكاملة، والإحصائيات الرقمية فور تزويدها واعتمادها رسمياً من إدارة الأكاديمية.'
                : 'Institutional Transparency Commitment: External accreditations, named success partners, full official leadership addresses, and audited graduate counts are published only upon formal academy verification.'}
            </p>
          </div>
        </div>
      </section>

      <EditorialServicesSection />
      <WhyVertexSection />
      <OrbitalShowcaseSection />
      <LearningExperienceSection />
      <TestimonialsSection />
      <ContactCtaSection onOpenApply={() => onOpenApply()} />
    </>
  );
}
