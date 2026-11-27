import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cpu,
  FlaskConical,
  GraduationCap,
  Info,
  Layers,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { ACADEMY_SCHOOLS, SHORT_COURSES } from '../data/platformData';
import type { ShortCourse, ShortCourseCategoryKey } from '../types/academy';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { FreeWebinarsView } from './FreeWebinarsPage';
import { ResilientImage } from './ResilientImage';
import { SchoolEnrollmentForm } from './SchoolEnrollmentForm';
import { AdditionalServicesSection } from './AdditionalServicesSection';

interface EducationalCoursesPageProps {
  onOpenApply: (programTitle?: string) => void;
}

function ShortCourseSchematic({ schematicKey }: { schematicKey?: ShortCourse['schematicKey'] }) {
  return (
    <div className="w-full h-full bg-[var(--v-bg)] flex items-center justify-center p-4">
      <svg viewBox="0 0 240 140" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={`sc-grid-${schematicKey || 'def'}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--v-grid-line)" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="240" height="140" fill={`url(#sc-grid-${schematicKey || 'def'})`} />

        {(schematicKey === 'qc' || schematicKey === 'verification') && (
          <g fill="none">
            <line x1="26" y1="35" x2="214" y2="35" stroke="var(--v-gold)" strokeOpacity="0.45" strokeDasharray="4 4" />
            <line x1="26" y1="70" x2="214" y2="70" stroke="var(--v-teal)" strokeOpacity="0.6" strokeWidth="1.2" />
            <line x1="26" y1="105" x2="214" y2="105" stroke="var(--v-gold)" strokeOpacity="0.45" strokeDasharray="4 4" />
            <polyline
              points="34,74 62,56 90,82 118,64 146,72 174,48 202,68"
              stroke="var(--v-accent)"
              strokeWidth="1.8"
            />
            {[
              [34, 74],
              [62, 56],
              [90, 82],
              [118, 64],
              [146, 72],
              [174, 48],
              [202, 68],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.2" fill="var(--v-gold)" />
            ))}
          </g>
        )}

        {(schematicKey === 'iso15189' || schematicKey === 'pt') && (
          <g fill="none">
            <circle cx="120" cy="70" r="46" stroke="var(--v-gold)" strokeOpacity="0.5" strokeDasharray="5 4" />
            <circle cx="120" cy="70" r="30" stroke="var(--v-teal)" strokeWidth="1.4" />
            <path d="M 106 70 L 116 80 L 136 58" stroke="var(--v-gold)" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        )}

        {(schematicKey === 'genetics' || schematicKey === 'parasitology') && (
          <g fill="none">
            <path d="M 40 42 Q 80 100, 120 70 T 200 42" stroke="var(--v-teal)" strokeWidth="1.8" />
            <path d="M 40 98 Q 80 40, 120 70 T 200 98" stroke="var(--v-gold)" strokeWidth="1.6" />
            {[60, 90, 150, 180].map((x) => (
              <line key={x} x1={x} y1="50" x2={x} y2="90" stroke="var(--v-muted)" strokeOpacity="0.4" strokeDasharray="2 3" />
            ))}
          </g>
        )}

        {schematicKey === 'economics' && (
          <g fill="none">
            <line x1="36" y1="108" x2="204" y2="108" stroke="var(--v-muted)" strokeOpacity="0.5" strokeWidth="1" />
            <rect x="52" y="74" width="22" height="34" stroke="var(--v-teal)" strokeWidth="1.4" />
            <rect x="90" y="54" width="22" height="54" stroke="var(--v-gold)" strokeWidth="1.4" />
            <rect x="128" y="64" width="22" height="44" stroke="var(--v-teal)" strokeWidth="1.4" />
            <rect x="166" y="38" width="22" height="70" stroke="var(--v-accent)" strokeWidth="1.6" />
            <polyline points="63,66 101,46 139,56 177,30" stroke="var(--v-gold)" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>
        )}

        {(!schematicKey || schematicKey === 'cybersecurity' || schematicKey === 'facility' || schematicKey === 'lis' || schematicKey === 'analytics' || schematicKey === 'quality') && (
          <g fill="none">
            <rect x="48" y="34" width="144" height="72" rx="6" stroke="var(--v-gold)" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="120" cy="70" r="18" stroke="var(--v-teal)" strokeWidth="1.5" />
            <circle cx="120" cy="70" r="5" fill="var(--v-gold)" />
          </g>
        )}
      </svg>
    </div>
  );
}

export function EducationalCoursesPage({ onOpenApply }: EducationalCoursesPageProps) {
  const { lang, isRtl } = useLanguage();
  const {
    coursesTab,
    setCoursesTab,
    selectedSchoolId,
    setSelectedSchoolId,
    selectedDivisionId,
    setSelectedDivisionId,
    navigateTo,
  } = useRouter();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [expandedSchoolCourseId, setExpandedSchoolCourseId] = useState<string | null>(null);
  const [shortCategoryFilter, setShortCategoryFilter] = useState<'all' | ShortCourseCategoryKey>('all');
  const [activeShortCourse, setActiveShortCourse] = useState<ShortCourse | null>(null);

  const selectedSchool =
    ACADEMY_SCHOOLS.find((s) => s.id === selectedSchoolId) || ACADEMY_SCHOOLS[0];

  const activeDivision =
    selectedSchool.divisions.find((d) => d.id === selectedDivisionId) ||
    selectedSchool.divisions[0];

  const shortCourseSections: {
    key: ShortCourseCategoryKey;
    badge: string;
    title: { en: string; ar: string };
    subtitle: { en: string; ar: string };
  }[] = [
    {
      key: 'laboratory',
      badge: 'A',
      title: { en: 'Laboratory Science Courses', ar: 'أ. دورات علوم المختبرات الطبية (Laboratory Science)' },
      subtitle: {
        en: 'Quality · Genetics · Facility Design · Parasitology',
        ar: 'الجودة · الوراثة · تصميم المنشآت · الطفيليات',
      },
    },
    {
      key: 'quality',
      badge: 'B',
      title: { en: 'Quality Courses', ar: 'ب. دورات الجودة والاعتماد (Quality Courses)' },
      subtitle: {
        en: 'ISO 15189 · Quality Control (QC) · Proficiency Testing (PT) · Verification',
        ar: 'ISO 15189 · ضبط الجودة (QC) · اختبارات الكفاءة (PT) · التحقق (Verification)',
      },
    },
    {
      key: 'it',
      badge: 'C',
      title: { en: 'IT & Informatics Courses', ar: 'ج. دورات تقنية المعلومات الصحية (IT Courses)' },
      subtitle: {
        en: 'LIS Administration · Healthcare Analytics · Medical Systems Security',
        ar: 'أنظمة LIS · تحليلات البيانات الصحية · أمن الأنظمة الطبية',
      },
    },
    {
      key: 'health-economics',
      badge: 'D',
      title: { en: 'Health Economics Courses', ar: 'د. دورات اقتصاديات الصحة (Health Economics)' },
      subtitle: {
        en: 'HTA & Value-Based Care · Hospital & Laboratory Cost-Per-Test Architecture',
        ar: 'تقييم التكنولوجيا الصحية · هيكل التكاليف وحساب تكلفة الفحص',
      },
    },
  ];

  const visibleShortSections =
    shortCategoryFilter === 'all'
      ? shortCourseSections
      : shortCourseSections.filter((sec) => sec.key === shortCategoryFilter);

  return (
    <div className="bg-[var(--v-bg)] border-b border-[var(--v-border)]">
      {/* Page Hero Header */}
      <section className="border-b border-[var(--v-border)] py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
            {lang === 'ar' ? 'الهيكل التعليمي الموحد · VERTEX' : 'Unified Academic Architecture · VERTEX'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.06] max-w-4xl mb-5">
            {lang === 'ar'
              ? 'المدارس الأكاديمية، الدورات القصيرة، والخدمات التعليمية.'
              : 'Schools, Divisions, Short Courses & Educational Services.'}
          </h1>
          <p className="text-base lg:text-lg leading-[1.75] text-[var(--v-muted)] max-w-3xl mb-10">
            {lang === 'ar'
              ? 'استكشف المدارس الأربع المستقلة وأقسامها التفصيلية، والدورات القصيرة عبر فئاتها الأربع (بما فيها اقتصاديات الصحة)، وورش العمل، والمكتبة العلمية، والدعم الفني للاعتماد، والندوات المجانية.'
              : 'Navigate our four official independent Schools and their divisions, modular Short Courses (Laboratory, Quality, IT, and Health Economics), Additional Educational Services, and Free Experts Webinars.'}
          </p>

          {/* 4 Major Architecture Tabs */}
          <div
            role="tablist"
            aria-label={lang === 'ar' ? 'تصنيفات الدورات التعليمية' : 'Educational Course Categories'}
            className="flex flex-wrap gap-3"
          >
            <button
              type="button"
              role="tab"
              aria-selected={coursesTab === 'schools'}
              onClick={() => setCoursesTab('schools')}
              className={`inline-flex items-center gap-2.5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] rounded-md border transition-colors ${
                coursesTab === 'schools'
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                  : 'bg-[var(--v-surface)] text-[var(--v-muted)] border-[var(--v-border-strong)] hover:text-[var(--v-ink)]'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>{lang === 'ar' ? 'I. المدارس الأربع (4)' : 'I. Four Schools'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={coursesTab === 'short-courses'}
              onClick={() => setCoursesTab('short-courses')}
              className={`inline-flex items-center gap-2.5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] rounded-md border transition-colors ${
                coursesTab === 'short-courses'
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                  : 'bg-[var(--v-surface)] text-[var(--v-muted)] border-[var(--v-border-strong)] hover:text-[var(--v-ink)]'
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              <span>{lang === 'ar' ? 'II. الدورات القصيرة (4 مسارات)' : 'II. Short Courses (4)'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={coursesTab === 'services'}
              onClick={() => setCoursesTab('services')}
              className={`inline-flex items-center gap-2.5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] rounded-md border transition-colors ${
                coursesTab === 'services'
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                  : 'bg-[var(--v-surface)] text-[var(--v-muted)] border-[var(--v-border-strong)] hover:text-[var(--v-ink)]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{lang === 'ar' ? 'III. الخدمات التعليمية الإضافية' : 'III. Additional Services'}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={coursesTab === 'webinars'}
              onClick={() => setCoursesTab('webinars')}
              className={`inline-flex items-center gap-2.5 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.09em] rounded-md border transition-colors ${
                coursesTab === 'webinars'
                  ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                  : 'bg-[var(--v-surface)] text-[var(--v-muted)] border-[var(--v-border-strong)] hover:text-[var(--v-ink)]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{lang === 'ar' ? 'IV. الندوات المجانية' : 'IV. Free Webinars'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* TAB I: 4 OFFICIAL SCHOOLS + DIVISIONS ARCHITECTURE                */}
      {/* ================================================================= */}
      {coursesTab === 'schools' && (
        <section className="py-16 lg:py-20 bg-[var(--v-surface)]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="mb-10">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--v-gold)] mb-2">
                {lang === 'ar' ? 'القسم الأول · المدارس الأكاديمية المستقلة' : 'Category I · Official Independent Schools'}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)]">
                {lang === 'ar'
                  ? 'اختر أي مدرسة لعرض أقسامها، المدير العلمي، المنهج، والتسجيل'
                  : 'Select a School for Its Divisions, Scientific Director, Curriculum & Enrollment'}
              </h2>
            </div>

            {/* 4 Official School Selector Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
              {ACADEMY_SCHOOLS.map((school) => {
                const isSelected = school.id === selectedSchool.id;
                return (
                  <button
                    key={school.id}
                    type="button"
                    onClick={() => {
                      setSelectedSchoolId(school.id);
                      setExpandedSchoolCourseId(null);
                    }}
                    className={`text-start p-6 rounded-lg border transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[var(--v-elevated)] border-[var(--v-teal)] shadow-lg'
                        : 'bg-[var(--v-bg)] border-[var(--v-border)] hover:border-[var(--v-border-strong)]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs text-[var(--v-gold)]">
                          {school.index} · {school.code}
                        </span>
                        <span className="font-mono text-[11px] text-[var(--v-teal)]">
                          {school.divisions.length} {lang === 'ar' ? 'أقسام' : school.divisions.length === 1 ? 'Division' : 'Divisions'}
                        </span>
                      </div>
                      <h3 className="font-display text-xl lg:text-[22px] font-medium text-[var(--v-ink)] leading-snug mb-2">
                        {school.shortName[lang]}
                      </h3>
                      <p className="text-xs text-[var(--v-muted)] leading-relaxed line-clamp-3">
                        {school.divisionTagline[lang]}
                      </p>
                    </div>
                    <div className="mt-5 pt-3 border-t border-[var(--v-border-subtle)] flex items-center justify-between text-xs font-medium">
                      <span className="text-[var(--v-muted)]">
                        {school.availablePrograms[lang].length}{' '}
                        {lang === 'ar' ? 'برامج' : 'Programs'}
                      </span>
                      <span className={isSelected ? 'text-[var(--v-teal)]' : 'text-[var(--v-ink)]'}>
                        {isSelected
                          ? lang === 'ar'
                            ? 'معروضة الآن'
                            : 'Active View'
                          : lang === 'ar'
                          ? 'عرض المدرسة'
                          : 'Open School'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Dedicated Official School Full View */}
            <div className="bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-xl p-7 sm:p-10 space-y-12">
              {/* 1. School Header, Overview & Description */}
              <div className="pb-8 border-b border-[var(--v-border)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-8 space-y-3">
                  <span className="font-mono text-xs text-[var(--v-gold)] uppercase tracking-wider block">
                    {selectedSchool.code} · {selectedSchool.divisionTagline[lang]}
                  </span>
                  <h3 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)] leading-tight">
                    {selectedSchool.name[lang]}
                  </h3>
                  <p className="text-sm lg:text-base leading-[1.8] text-[var(--v-ink)]/90">
                    {selectedSchool.overview[lang]}
                  </p>
                  <p className="text-xs lg:text-sm leading-[1.8] text-[var(--v-muted)]">
                    {selectedSchool.description[lang]}
                  </p>
                </div>
                <div className="lg:col-span-4 bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg p-5 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--v-teal)]">
                    <Clock className="w-4 h-4" />
                    <span>{lang === 'ar' ? 'المدة الزمنية للبرامج' : 'Program Duration'}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--v-ink)]/90">
                    {selectedSchool.programDuration[lang]}
                  </p>
                  <div className="pt-2 border-t border-[var(--v-border-subtle)] text-[11px] text-[var(--v-muted)]">
                    <span className="font-semibold text-[var(--v-gold)] block mb-1">
                      {lang === 'ar' ? 'متطلبات القبول' : 'Prerequisites'}
                    </span>
                    {selectedSchool.prerequisites[lang]}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenApply(selectedSchool.name[lang])}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
                  >
                    {lang === 'ar' ? 'التسجيل في هذه المدرسة' : 'Apply to This School'}
                  </button>
                </div>
              </div>

              {/* 2. Educational Objectives & Available Programs */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border)]">
                  <h4 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-4">
                    {lang === 'ar' ? 'الأهداف التعليمية' : 'Educational Objectives'}
                  </h4>
                  <ul className="space-y-3">
                    {selectedSchool.educationalObjectives[lang].map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5 text-sm text-[var(--v-ink)]/90">
                        <CheckCircle2 className="w-4 h-4 text-[var(--v-teal)] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border)]">
                  <h4 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-4">
                    {lang === 'ar' ? 'البرامج المتاحة في المدرسة' : 'Available School Programs'}
                  </h4>
                  <ul className="space-y-3">
                    {selectedSchool.availablePrograms[lang].map((prog) => (
                      <li key={prog} className="flex items-start gap-2.5 text-sm text-[var(--v-ink)]/90">
                        <GraduationCap className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
                        <span>{prog}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* ========================================================= */}
              {/* 3. ACADEMIC DIVISIONS SELECTOR + DETAILED DIVISION MODEL  */}
              {/* (Showcases all 5 Laboratory Medicine Divisions & others)  */}
              {/* ========================================================= */}
              {activeDivision && (
                <div className="p-6 sm:p-8 rounded-xl bg-[var(--v-surface)] border border-[var(--v-teal)]/50 space-y-8">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--v-border)]">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--v-gold)] mb-1.5">
                        {lang === 'ar'
                          ? `الأقسام الأكاديمية (${selectedSchool.divisions.length})`
                          : `School Academic Divisions (${selectedSchool.divisions.length})`}
                      </p>
                      <h4 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                        {lang === 'ar'
                          ? 'استعراض القسم التخصصي والهيئة العلمية والمنهج والتسجيل'
                          : 'Division Structure: Director, Speakers, Curriculum & Enrollment'}
                      </h4>
                    </div>
                  </div>

                  {/* Interactive Division Selector Buttons */}
                  <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="School Divisions">
                    {selectedSchool.divisions.map((div) => {
                      const isActive = div.id === activeDivision.id;
                      return (
                        <button
                          key={div.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedDivisionId(div.id)}
                          className={`text-start px-4 py-2.5 rounded-md border text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                              : 'bg-[var(--v-bg)] text-[var(--v-muted)] border-[var(--v-border-strong)] hover:text-[var(--v-ink)]'
                          }`}
                        >
                          <span className="font-mono opacity-80 me-1.5">{div.code}</span>
                          <span>{div.name[lang]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Division Header */}
                  <div className="p-6 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--v-gold)]">
                        {activeDivision.code} · {selectedSchool.shortName[lang]}
                      </span>
                      {activeDivision.supportsDetailedEnrollment && (
                        <span className="text-[11px] font-medium text-[var(--v-teal)]">
                          {lang === 'ar' ? 'النموذج التفصيلي الكامل للأقسام' : 'Flagship Detailed Division Model'}
                        </span>
                      )}
                    </div>
                    <h5 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                      {activeDivision.name[lang]}
                    </h5>
                    <p className="text-sm leading-[1.75] text-[var(--v-muted)]">
                      {activeDivision.overview[lang]}
                    </p>
                  </div>

                  {/* A. Scientific Director & B. Board of Speakers */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-5 p-6 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] space-y-3">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)]">
                        <UserCheck className="w-4 h-4" />
                        <span>{lang === 'ar' ? 'أ. المدير العلمي للقسم' : 'A. Scientific Director'}</span>
                      </div>
                      <h6 className="font-display text-xl font-medium text-[var(--v-ink)]">
                        {activeDivision.scientificDirector.name[lang]}
                      </h6>
                      <p className="text-xs font-medium text-[var(--v-teal)]">
                        {activeDivision.scientificDirector.title[lang]}
                      </p>
                      <p className="text-xs text-[var(--v-ink)]/90 leading-relaxed">
                        {activeDivision.scientificDirector.role[lang]}
                      </p>
                      <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                        {activeDivision.scientificDirector.bio[lang]}
                      </p>
                      <ul className="pt-2 border-t border-[var(--v-border-subtle)] space-y-1">
                        {activeDivision.scientificDirector.expertise[lang].map((exp) => (
                          <li key={exp} className="text-[11px] text-[var(--v-muted)] flex items-start gap-2">
                            <span className="text-[var(--v-gold)]">·</span>
                            <span>{exp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="lg:col-span-7 p-6 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--v-teal)]">
                        <Users className="w-4 h-4" />
                        <span>{lang === 'ar' ? 'ب. هيئة المحاضرين' : 'B. Board of Speakers'}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {activeDivision.boardOfSpeakers.map((spk) => (
                          <div
                            key={spk.name.en}
                            className="p-4 rounded-md bg-[var(--v-surface)] border border-[var(--v-border-subtle)] space-y-1.5"
                          >
                            <p className="font-medium text-sm text-[var(--v-ink)]">{spk.name[lang]}</p>
                            <p className="text-[11px] text-[var(--v-teal)]">{spk.title[lang]}</p>
                            <p className="text-xs text-[var(--v-ink)]/85">{spk.role[lang]}</p>
                            <p className="text-[11px] text-[var(--v-muted)] leading-relaxed">{spk.bio[lang]}</p>
                            <p className="text-[11px] text-[var(--v-gold)] pt-1">
                              {spk.expertise[lang].join(' · ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* C. Curriculum (About, Prerequisites, Duration, Credentials, Certifications, Modules) */}
                  <div className="p-6 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] space-y-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-1">
                        {lang === 'ar' ? 'ج. المنهج الدراسي وتفاصيل القسم' : 'C. Division Curriculum & Specifications'}
                      </p>
                      <h6 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-2">
                        {lang === 'ar' ? 'عن البرنامج والمنهج الشامل' : 'About the Course & Comprehensive Curriculum'}
                      </h6>
                      <p className="text-sm text-[var(--v-muted)] leading-[1.75]">
                        {activeDivision.aboutCourse[lang]}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 rounded-md bg-[var(--v-surface)] border border-[var(--v-border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-teal)] mb-1">
                          {lang === 'ar' ? 'المتطلبات المسبقة' : 'Prerequisites'}
                        </p>
                        <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                          {activeDivision.prerequisites[lang]}
                        </p>
                      </div>
                      <div className="p-4 rounded-md bg-[var(--v-surface)] border border-[var(--v-border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-1">
                          {lang === 'ar' ? 'مدة البرنامج' : 'Course Duration'}
                        </p>
                        <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                          {activeDivision.courseDuration[lang]}
                        </p>
                      </div>
                      <div className="p-4 rounded-md bg-[var(--v-surface)] border border-[var(--v-border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-teal)] mb-1">
                          {lang === 'ar' ? 'الاعتمادات والساعات' : 'Credentials'}
                        </p>
                        <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                          {activeDivision.credentials[lang]}
                        </p>
                      </div>
                      <div className="p-4 rounded-md bg-[var(--v-surface)] border border-[var(--v-border-subtle)]">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-1">
                          {lang === 'ar' ? 'الشهادات' : 'Certifications'}
                        </p>
                        <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                          {activeDivision.certifications[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="divide-y divide-[var(--v-border-subtle)] pt-2">
                      {activeDivision.comprehensiveCurriculum.map((mod) => (
                        <div key={mod.code} className="py-4 first:pt-0 last:pb-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-mono text-xs text-[var(--v-gold)]">{mod.code}</span>
                            <span className="text-[11px] text-[var(--v-teal)]">{mod.duration[lang]}</span>
                          </div>
                          <p className="font-display text-lg font-medium text-[var(--v-ink)] mb-1">
                            {mod.title[lang]}
                          </p>
                          <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                            {mod.summary[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* D. Division Enrollment */}
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)]">
                          {lang === 'ar' ? 'د. التسجيل في القسم' : 'D. Division Enrollment'}
                        </p>
                        <p className="text-xs text-[var(--v-muted)] mt-1">
                          {activeDivision.enrollmentNotice[lang]}
                        </p>
                      </div>
                      {!activeDivision.supportsDetailedEnrollment && (
                        <button
                          type="button"
                          onClick={() => onOpenApply(`${selectedSchool.shortName[lang]} — ${activeDivision.name[lang]}`)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors shrink-0"
                        >
                          <span>{lang === 'ar' ? 'التسجيل في هذا القسم' : 'Apply for This Division'}</span>
                          <ArrowIcon className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {activeDivision.supportsDetailedEnrollment && (
                      <SchoolEnrollmentForm programName={activeDivision.name[lang]} />
                    )}
                  </div>
                </div>
              )}

              {/* 4. Available Courses in This School */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h4 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                    {lang === 'ar' ? 'المسارات والدورات الرئيسية في المدرسة' : 'Featured School Courses'}
                  </h4>
                  <span className="font-mono text-xs text-[var(--v-gold)]">
                    {selectedSchool.availableCourses.length}{' '}
                    {lang === 'ar' ? 'مسارات' : 'Courses'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {selectedSchool.availableCourses.map((course) => {
                    const isExpanded = expandedSchoolCourseId === course.id;
                    return (
                      <article
                        key={course.id}
                        className="p-6 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border)] flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="font-mono text-xs text-[var(--v-gold)]">
                              {course.code}
                            </span>
                            <span className="text-[11px] font-medium text-[var(--v-teal)]">
                              {course.duration[lang]} · {course.level[lang]}
                            </span>
                          </div>
                          <h5 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-2.5">
                            {course.title[lang]}
                          </h5>
                          <p className="text-xs leading-relaxed text-[var(--v-muted)] mb-4">
                            {course.summary[lang]}
                          </p>

                          {isExpanded && (
                            <div className="mb-4 pt-3 border-t border-[var(--v-border-subtle)] space-y-2">
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-gold)]">
                                {lang === 'ar' ? 'محاور المقرر' : 'Course Topics'}
                              </p>
                              <ul className="space-y-1.5">
                                {course.topics[lang].map((tp) => (
                                  <li key={tp} className="text-xs text-[var(--v-ink)]/85 flex items-start gap-2">
                                    <span className="text-[var(--v-teal)]">·</span>
                                    <span>{tp}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        <div className="pt-4 border-t border-[var(--v-border-subtle)] flex flex-wrap items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedSchoolCourseId(isExpanded ? null : course.id)
                            }
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--v-muted)] hover:text-[var(--v-ink)]"
                          >
                            <span>
                              {isExpanded
                                ? lang === 'ar'
                                  ? 'إخفاء المحاور'
                                  : 'Hide Topics'
                                : lang === 'ar'
                                ? 'عرض المحاور'
                                : 'View Topics'}
                            </span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform ${
                                isExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => onOpenApply(course.title[lang])}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--v-accent)] hover:text-[var(--v-teal)]"
                          >
                            <span>{lang === 'ar' ? 'تسجيل في الدورة' : 'Register'}</span>
                            <ArrowIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>

              {/* 5. School Curriculum Details & Faculty/Certificate Framework */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-7 p-6 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border)]">
                  <h4 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-5">
                    {lang === 'ar' ? 'هيكل المنهج العام للمدرسة' : 'School Curriculum Architecture'}
                  </h4>
                  <div className="divide-y divide-[var(--v-border-subtle)]">
                    {selectedSchool.curriculumDetails.map((mod) => (
                      <div key={mod.code} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-xs text-[var(--v-gold)]">
                            {mod.code}
                          </span>
                          <span className="text-[11px] text-[var(--v-teal)]">
                            {mod.duration[lang]}
                          </span>
                        </div>
                        <h5 className="font-display text-lg font-medium text-[var(--v-ink)] mb-1">
                          {mod.title[lang]}
                        </h5>
                        <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                          {mod.summary[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-6">
                  <div className="p-6 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border)]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-4">
                      <Briefcase className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'القيادة العلمية للمدرسة' : 'School Scientific Leadership'}</span>
                    </div>
                    <div className="space-y-4">
                      {[...selectedSchool.scientificDirectors, ...selectedSchool.boardOfSpeakers].map((person) => (
                        <div
                          key={person.name.en}
                          className="p-4 rounded bg-[var(--v-bg)] border border-[var(--v-border-subtle)]"
                        >
                          <p className="font-medium text-sm text-[var(--v-ink)]">
                            {person.name[lang]}
                          </p>
                          <p className="text-xs text-[var(--v-teal)] mt-0.5 mb-1">
                            {person.title[lang]}
                          </p>
                          <p className="text-[11px] text-[var(--v-muted)] leading-relaxed">
                            {person.bio[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-lg bg-[var(--v-elevated)] border border-[var(--v-border-strong)]">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-3">
                      <Award className="w-4 h-4" />
                      <span>{selectedSchool.certificateFramework.title[lang]}</span>
                    </div>
                    <p className="text-xs text-[var(--v-ink)]/90 leading-relaxed mb-3">
                      {selectedSchool.certificateFramework.statusNotice[lang]}
                    </p>
                    <p className="text-[11px] text-[var(--v-muted)] leading-relaxed">
                      {selectedSchool.certificateFramework.affiliationNote[lang]}
                    </p>
                  </div>
                </div>
              </div>

              {/* 6. Registration Info & Related Educational Resources */}
              <div className="pt-6 border-t border-[var(--v-border)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-1.5">
                    {lang === 'ar' ? 'معلومات التسجيل والموارد المرتبطة' : 'Registration & Related Services'}
                  </p>
                  <p className="text-sm text-[var(--v-muted)] leading-relaxed">
                    {selectedSchool.registrationInfo[lang]}
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap gap-2.5 lg:justify-end">
                  {selectedSchool.relatedResources.map((res) => (
                    <button
                      key={res.label.en}
                      type="button"
                      onClick={() =>
                        navigateTo(res.targetPage, {
                          coursesTab: res.targetTab,
                          serviceTab: res.targetService,
                        })
                      }
                      className="px-4 py-2 text-xs font-medium text-[var(--v-ink)] bg-[var(--v-surface)] border border-[var(--v-border-strong)] hover:border-[var(--v-teal)] rounded-md transition-colors"
                    >
                      {res.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB II: SHORT COURSES (A. Lab · B. Quality · C. IT · D. Econ)     */}
      {/* ================================================================= */}
      {coursesTab === 'short-courses' && (
        <section className="py-16 lg:py-20 bg-[var(--v-surface)]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-[var(--v-border)]">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--v-gold)] mb-2">
                  {lang === 'ar' ? 'القسم الثاني · الدورات القصيرة المركّزة' : 'Category II · Modular Short Courses'}
                </p>
                <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)]">
                  {lang === 'ar'
                    ? 'علوم المختبرات · الجودة · تقنية المعلومات · اقتصاديات الصحة'
                    : 'Laboratory Science · Quality · IT · Health Economics'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { key: 'all', label: lang === 'ar' ? 'جميع الفئات' : 'All Tracks' },
                    { key: 'laboratory', label: lang === 'ar' ? 'أ. المختبرات' : 'A. Laboratory' },
                    { key: 'quality', label: lang === 'ar' ? 'ب. الجودة' : 'B. Quality' },
                    { key: 'it', label: lang === 'ar' ? 'ج. تقنية المعلومات' : 'C. IT' },
                    { key: 'health-economics', label: lang === 'ar' ? 'د. اقتصاديات الصحة' : 'D. Health Economics' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setShortCategoryFilter(item.key)}
                    className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors ${
                      shortCategoryFilter === item.key
                        ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                        : 'bg-[var(--v-bg)] text-[var(--v-muted)] border-[var(--v-border)] hover:text-[var(--v-ink)]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-16">
              {visibleShortSections.map((section) => {
                const courses = SHORT_COURSES.filter((c) => c.category === section.key);
                return (
                  <div key={section.key}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-7 border-b border-[var(--v-border)]">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-md bg-[var(--v-elevated)] border border-[var(--v-border-strong)] flex items-center justify-center font-mono text-xs font-semibold text-[var(--v-gold)]">
                          {section.badge}
                        </span>
                        <div>
                          <h3 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                            {section.title[lang]}
                          </h3>
                          <p className="text-xs text-[var(--v-muted)]">
                            {section.subtitle[lang]}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[var(--v-teal)]">
                        {courses.length} {lang === 'ar' ? 'دورات' : 'Courses'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {courses.map((course) => {
                        const linkedSchool = course.relatedSchool
                          ? ACADEMY_SCHOOLS.find((s) => s.id === course.relatedSchool)
                          : undefined;
                        return (
                          <article
                            key={course.id}
                            className="bg-[var(--v-bg)] border border-[var(--v-border)] hover:border-[var(--v-teal)] rounded-lg overflow-hidden flex flex-col justify-between transition-colors"
                          >
                            <div>
                              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--v-border-subtle)] bg-[var(--v-elevated)]">
                                {course.image ? (
                                  <ResilientImage
                                    src={course.image}
                                    alt={course.imageAlt || course.title.en}
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  <ShortCourseSchematic schematicKey={course.schematicKey} />
                                )}
                              </div>

                              <div className="p-5">
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <span className="font-mono text-[11px] text-[var(--v-gold)]">
                                    {course.code}
                                  </span>
                                  <span className="text-[11px] text-[var(--v-teal)] font-medium">
                                    {course.duration[lang]}
                                  </span>
                                </div>
                                <h4 className="font-display text-xl font-medium text-[var(--v-ink)] leading-snug mb-2">
                                  {course.title[lang]}
                                </h4>
                                <p className="text-xs text-[var(--v-muted)] leading-relaxed line-clamp-3 mb-3">
                                  {course.description[lang]}
                                </p>
                                <p className="text-[11px] text-[var(--v-muted)]/90 border-t border-[var(--v-border-subtle)] pt-3">
                                  {course.instructor[lang]}
                                </p>
                                {linkedSchool && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      navigateTo('courses', {
                                        coursesTab: 'schools',
                                        schoolId: linkedSchool.id,
                                      })
                                    }
                                    className="mt-2 text-[11px] text-[var(--v-gold)] hover:text-[var(--v-teal)] transition-colors text-start"
                                  >
                                    {lang === 'ar'
                                      ? `مرتبط بـ: ${linkedSchool.shortName.ar}`
                                      : `Related: ${linkedSchool.shortName.en}`}
                                  </button>
                                )}
                              </div>
                            </div>

                            <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => setActiveShortCourse(course)}
                                className="text-xs font-semibold text-[var(--v-teal)] hover:text-[var(--v-accent)] transition-colors"
                              >
                                {lang === 'ar' ? 'عرض الخطة الكاملة' : 'Full Course Dossier'}
                              </button>
                              <button
                                type="button"
                                onClick={() => onOpenApply(course.title[lang])}
                                className="px-3.5 py-1.5 text-[11px] font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded transition-colors"
                              >
                                {lang === 'ar' ? 'تسجيل' : 'Enroll'}
                              </button>
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================================================================= */}
      {/* TAB III: ADDITIONAL EDUCATIONAL SERVICES                          */}
      {/* ================================================================= */}
      {coursesTab === 'services' && (
        <AdditionalServicesSection onOpenApply={onOpenApply} />
      )}

      {/* ================================================================= */}
      {/* TAB IV: FREE WEBINARS                                             */}
      {/* ================================================================= */}
      {coursesTab === 'webinars' && (
        <section className="py-16 lg:py-20 bg-[var(--v-surface)]">
          <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
            <div className="mb-8">
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--v-gold)] mb-2">
                {lang === 'ar' ? 'القسم الرابع · ندوات الخبراء المجانية' : 'Category IV · Experts Free Webinars'}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)]">
                {lang === 'ar' ? 'الندوات المجانية المفتوحة' : 'Free Educational Webinars'}
              </h2>
            </div>
            <FreeWebinarsView embedded />
          </div>
        </section>
      )}

      {/* Short Course Full 10-Field Dossier Modal */}
      {activeShortCourse && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'var(--v-overlay)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="short-course-modal-title"
          onClick={() => setActiveShortCourse(null)}
        >
          <div
            className="bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--v-border)]">
              <div>
                <p className="font-mono text-xs text-[var(--v-gold)] uppercase mb-1">
                  {activeShortCourse.code} · {activeShortCourse.subcategoryTag[lang]}
                </p>
                <h2
                  id="short-course-modal-title"
                  className="font-display text-3xl font-medium text-[var(--v-ink)] leading-tight"
                >
                  {activeShortCourse.title[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveShortCourse(null)}
                aria-label="Close course dossier"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[var(--v-muted)] hover:text-[var(--v-ink)] hover:bg-[var(--v-elevated)] shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[21/9] w-full rounded-lg overflow-hidden border border-[var(--v-border)] bg-[var(--v-bg)]">
              {activeShortCourse.image ? (
                <ResilientImage
                  src={activeShortCourse.image}
                  alt={activeShortCourse.imageAlt || activeShortCourse.title.en}
                  className="w-full h-full object-cover"
                />
              ) : (
                <ShortCourseSchematic schematicKey={activeShortCourse.schematicKey} />
              )}
            </div>

            <p className="text-sm lg:text-[15px] leading-[1.8] text-[var(--v-muted)]">
              {activeShortCourse.description[lang]}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-gold)] mb-1">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'المحاضر' : 'Instructor'}</span>
                </div>
                <p className="text-xs font-medium text-[var(--v-ink)]">
                  {activeShortCourse.instructor[lang]}
                </p>
              </div>
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-gold)] mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'المدة الزمنية' : 'Duration'}</span>
                </div>
                <p className="text-xs font-medium text-[var(--v-ink)]">
                  {activeShortCourse.duration[lang]}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--v-teal)] mb-3">
                  {lang === 'ar' ? 'الأهداف التعليمية' : 'Learning Objectives'}
                </h3>
                <ul className="space-y-2">
                  {activeShortCourse.learningObjectives[lang].map((obj) => (
                    <li key={obj} className="flex items-start gap-2 text-xs text-[var(--v-ink)]/90 leading-relaxed">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-3">
                  {lang === 'ar' ? 'موضوعات الدورة' : 'Course Topics'}
                </h3>
                <ul className="space-y-2">
                  {activeShortCourse.topics[lang].map((tp) => (
                    <li key={tp} className="flex items-start gap-2 text-xs text-[var(--v-ink)]/90 leading-relaxed">
                      <Cpu className="w-3.5 h-3.5 text-[var(--v-gold)] shrink-0 mt-0.5" />
                      <span>{tp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--v-border-subtle)]">
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-teal)] mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'المتطلبات المسبقة' : 'Prerequisites'}</span>
                </div>
                <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                  {activeShortCourse.prerequisites[lang]}
                </p>
              </div>
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-gold)] mb-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'معلومات الشهادة' : 'Certificate Info'}</span>
                </div>
                <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                  {activeShortCourse.certificateInfo[lang]}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveShortCourse(null)}
                className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:bg-[var(--v-elevated)] rounded-md"
              >
                {lang === 'ar' ? 'إغلاق' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeShortCourse.title[lang];
                  setActiveShortCourse(null);
                  onOpenApply(title);
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md"
              >
                <span>{lang === 'ar' ? 'التسجيل في هذه الدورة' : 'Enroll in Short Course'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-[var(--v-muted)] pt-2 border-t border-[var(--v-border-subtle)]">
              <Info className="w-3.5 h-3.5 text-[var(--v-gold)] shrink-0" />
              <span>
                {lang === 'ar'
                  ? 'الساعات المعتمدة وتاريخ الدفعة القادمة تُؤكَّد عبر مكتب القبول قبل بدء الدراسة.'
                  : 'Final credit designations and cohort dates are confirmed by VERTEX Admissions prior to commencement.'}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
