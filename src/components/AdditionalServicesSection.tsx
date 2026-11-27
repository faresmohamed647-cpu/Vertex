import { useMemo, useState, type FormEvent } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  HelpCircle,
  Info,
  Search,
  ShieldAlert,
  UserCheck,
  Video,
  Wrench,
} from 'lucide-react';
import {
  ACCREDITATION_SUPPORT,
  HANDS_ON_WORKSHOPS,
  SCIENTIFIC_RESOURCES,
} from '../data/platformData';
import type { AdditionalServiceId, ScientificResourceItem } from '../types/academy';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { FreeWebinarsView } from './FreeWebinarsPage';

interface AdditionalServicesSectionProps {
  onOpenApply: (programTitle?: string) => void;
}

export function AdditionalServicesSection({ onOpenApply }: AdditionalServicesSectionProps) {
  const { lang } = useLanguage();
  const { serviceTab, setServiceTab } = useRouter();

  // Scientific Materials Search & Filter state
  const [resourceSearch, setResourceSearch] = useState('');
  const [resourceCategory, setResourceCategory] = useState<
    'all' | ScientificResourceItem['category']
  >('all');

  const filteredResources = useMemo(() => {
    const q = resourceSearch.trim().toLowerCase();
    return SCIENTIFIC_RESOURCES.filter((item) => {
      const catMatch = resourceCategory === 'all' || item.category === resourceCategory;
      const textMatch =
        !q ||
        item.title[lang].toLowerCase().includes(q) ||
        item.description[lang].toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [resourceSearch, resourceCategory, lang]);

  // Accreditation Technical Support Form State
  const [orgName, setOrgName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [supportArea, setSupportArea] = useState(
    ACCREDITATION_SUPPORT.supportAreas[0].title[lang]
  );
  const [question, setQuestion] = useState('');
  const [supportError, setSupportError] = useState('');
  const [supportSubmitted, setSupportSubmitted] = useState(false);

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!orgName.trim()) {
      setSupportError(
        lang === 'ar'
          ? 'يرجى إدخال اسم المختبر أو المنشأة أو المتقدم.'
          : 'Please enter your name or facility name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setSupportError(
        lang === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please provide a valid email address.'
      );
      return;
    }
    if (!question.trim()) {
      setSupportError(
        lang === 'ar'
          ? 'يرجى كتابة الاستفسار الفني المطلوب.'
          : 'Please describe your technical accreditation question.'
      );
      return;
    }
    setSupportError('');
    setSupportSubmitted(true);
  };

  const serviceTabs: {
    id: AdditionalServiceId;
    num: string;
    label: { en: string; ar: string };
    icon: typeof Wrench;
  }[] = [
    { id: 'workshops', num: '01', label: { en: 'Hands-on Workshops', ar: 'ورش العمل التطبيقية' }, icon: Wrench },
    { id: 'webinars', num: '02', label: { en: 'Experts Free Webinars', ar: 'ندوات الخبراء المجانية' }, icon: Video },
    { id: 'library', num: '03', label: { en: 'Books & Scientific Materials', ar: 'الكتب والأدلة العلمية' }, icon: BookOpen },
    { id: 'support', num: '04', label: { en: 'Accreditation Technical Support', ar: 'الدعم الفني للاعتماد' }, icon: HelpCircle },
  ];

  return (
    <section className="py-16 lg:py-20 bg-[var(--v-surface)]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="mb-8">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[var(--v-gold)] mb-2">
            {lang === 'ar' ? 'الخدمات التعليمية الإضافية' : 'Additional Educational Services'}
          </p>
          <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)]">
            {lang === 'ar'
              ? 'ورش العمل، ندوات الخبراء، المكتبة العلمية، والدعم الفني للاعتماد'
              : 'Workshops, Experts Webinars, Scientific Library & Accreditation Support'}
          </h2>
        </div>

        {/* 4 Service Sub-Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-10 mb-10 border-b border-[var(--v-border)]">
          {serviceTabs.map((tab) => {
            const Icon = tab.icon;
            const active = serviceTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setServiceTab(tab.id)}
                className={`text-start p-4 rounded-lg border transition-colors ${
                  active
                    ? 'bg-[var(--v-elevated)] border-[var(--v-teal)]'
                    : 'bg-[var(--v-bg)] border-[var(--v-border)] hover:border-[var(--v-border-strong)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="font-mono text-xs text-[var(--v-gold)]">{tab.num}</span>
                  <Icon
                    className={`w-4 h-4 ${active ? 'text-[var(--v-teal)]' : 'text-[var(--v-muted)]'}`}
                  />
                </div>
                <p className="font-display text-lg font-medium text-[var(--v-ink)]">
                  {tab.label[lang]}
                </p>
              </button>
            );
          })}
        </div>

        {/* 01. HANDS-ON WORKSHOPS */}
        {serviceTab === 'workshops' && (
          <div className="space-y-8">
            <div className="max-w-3xl">
              <h3 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-3">
                {lang === 'ar' ? '01. ورش العمل التطبيقية (Hands-on Workshops)' : '01. Hands-On Practical Workshops'}
              </h3>
              <p className="text-sm leading-[1.75] text-[var(--v-muted)]">
                {lang === 'ar'
                  ? 'جلسات تدريبية عملية مكثفة تركز على التطبيق المباشر لقراءة نتائج المختبر، وبناء مخططات ضبط الجودة، واختبار قواعد أنظمة المعلومات.'
                  : 'Focused practical training workshops centered on real bench plate interpretation, QC chart modeling, verification spreadsheets, and LIS rule testing.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {HANDS_ON_WORKSHOPS.map((ws) => (
                <article
                  key={ws.id}
                  className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7 flex flex-col justify-between space-y-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs text-[var(--v-gold)]">{ws.code}</span>
                      <span className="text-[11px] font-medium text-[var(--v-teal)]">
                        {ws.duration[lang]}
                      </span>
                    </div>
                    <h4 className="font-display text-2xl font-medium text-[var(--v-ink)] leading-snug mb-3">
                      {ws.title[lang]}
                    </h4>
                    <p className="text-xs leading-relaxed text-[var(--v-muted)] mb-5">
                      {ws.overview[lang]}
                    </p>

                    <div className="space-y-4 pt-4 border-t border-[var(--v-border-subtle)]">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-2">
                          {lang === 'ar' ? 'موضوعات التدريب العملي' : 'Practical Training Topics'}
                        </p>
                        <ul className="space-y-1.5">
                          {ws.topics[lang].map((tp) => (
                            <li key={tp} className="flex items-start gap-2 text-xs text-[var(--v-ink)]/85">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0 mt-0.5" />
                              <span>{tp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="text-xs text-[var(--v-muted)] space-y-1.5 pt-2 border-t border-[var(--v-border-subtle)]">
                        <p className="flex items-center gap-2">
                          <UserCheck className="w-3.5 h-3.5 text-[var(--v-gold)] shrink-0" />
                          <span>{ws.instructor[lang]}</span>
                        </p>
                        <p className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0" />
                          <span>{ws.schedule[lang]}</span>
                        </p>
                        <p className="flex items-start gap-2">
                          <Clock className="w-3.5 h-3.5 text-[var(--v-gold)] shrink-0 mt-0.5" />
                          <span>{ws.requirements[lang]}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenApply(ws.title[lang])}
                    className="w-full py-2.5 px-4 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
                  >
                    {lang === 'ar' ? 'التسجيل في الورشة' : 'Register for Workshop'}
                  </button>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 02. EXPERTS FREE WEBINARS */}
        {serviceTab === 'webinars' && (
          <div>
            <div className="mb-6">
              <h3 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-2">
                {lang === 'ar' ? '02. ندوات الخبراء المجانية (Experts Free Webinars)' : '02. Experts Free Webinars'}
              </h3>
            </div>
            <FreeWebinarsView embedded />
          </div>
        )}

        {/* 03. BOOKS, GUIDELINES & SCIENTIFIC MATERIALS */}
        {serviceTab === 'library' && (
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h3 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-2">
                  {lang === 'ar'
                    ? '03. الكتب، الأدلة العلمية والمواد التعليمية'
                    : '03. Books, Guidelines & Scientific Materials'}
                </h3>
                <p className="text-sm text-[var(--v-muted)] leading-relaxed">
                  {lang === 'ar'
                    ? 'مكتبة علمية منظمة للكتب والأدلة الإرشادية والمواد التعليمية والملفات القابلة للتنزيل. تُعرض المواد المعتمدة والمصرّح بها رسمياً فقط.'
                    : 'Organized academic resource library across Books, Scientific Guidelines, Educational Materials, and Downloadable Resources—displaying verified and approved items only.'}
                </p>
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-[var(--v-muted)] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none" />
                <input
                  type="search"
                  value={resourceSearch}
                  onChange={(e) => setResourceSearch(e.target.value)}
                  placeholder={lang === 'ar' ? 'ابحث في المكتبة العلمية...' : 'Search resources...'}
                  aria-label="Search scientific materials"
                  className="w-full ps-10 pe-4 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  { id: 'all', label: lang === 'ar' ? 'الكل' : 'All Resources' },
                  { id: 'books', label: lang === 'ar' ? 'الكتب' : 'Books' },
                  { id: 'scientific-guidelines', label: lang === 'ar' ? 'الأدلة العلمية' : 'Scientific Guidelines' },
                  { id: 'educational-materials', label: lang === 'ar' ? 'المواد التعليمية' : 'Educational Materials' },
                  { id: 'downloadable', label: lang === 'ar' ? 'ملفات للتنزيل' : 'Downloadable Resources' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setResourceCategory(cat.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors ${
                    resourceCategory === cat.id
                      ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                      : 'bg-[var(--v-bg)] text-[var(--v-muted)] border-[var(--v-border)] hover:text-[var(--v-ink)]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredResources.length === 0 ? (
                <div className="md:col-span-2 p-8 text-center rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] text-sm text-[var(--v-muted)]">
                  {lang === 'ar'
                    ? 'لا توجد مواد علمية مطابقة لبحثك.'
                    : 'No scientific resources matched your search.'}
                </div>
              ) : (
                filteredResources.map((item) => (
                  <article
                    key={item.id}
                    className="p-6 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs text-[var(--v-gold)]">{item.code}</span>
                        <span className="text-[11px] font-medium text-[var(--v-teal)]">
                          {item.formatLabel[lang]}
                        </span>
                      </div>
                      <h4 className="font-display text-xl font-medium text-[var(--v-ink)] mb-2">
                        {item.title[lang]}
                      </h4>
                      <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                        {item.description[lang]}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-[var(--v-border-subtle)] flex items-center justify-between text-[11px] text-[var(--v-muted)]">
                      <span className="inline-flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-[var(--v-gold)]" />
                        {item.approvalStatus[lang]}
                      </span>
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* 04. ACCREDITATION TECHNICAL SUPPORT — ASK THE EXPERTS */}
        {serviceTab === 'support' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h3 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)] mb-3">
                  {ACCREDITATION_SUPPORT.title[lang]}
                </h3>
                <p className="text-sm lg:text-[15px] leading-[1.8] text-[var(--v-muted)]">
                  {ACCREDITATION_SUPPORT.overview[lang]}
                </p>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-gold)]/45 text-xs text-[var(--v-muted)] leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
                <p>{ACCREDITATION_SUPPORT.disclaimer[lang]}</p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--v-teal)]">
                  {lang === 'ar' ? 'مجالات الدعم الفني المتاحة' : 'Available Support Areas'}
                </p>
                {ACCREDITATION_SUPPORT.supportAreas.map((area) => (
                  <div
                    key={area.code}
                    className="p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)]"
                  >
                    <p className="font-mono text-[11px] text-[var(--v-gold)] mb-1">{area.code}</p>
                    <h4 className="font-display text-lg font-medium text-[var(--v-ink)] mb-1">
                      {area.title[lang]}
                    </h4>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {area.detail[lang]}
                    </p>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border-subtle)] text-xs text-[var(--v-muted)]">
                <p className="font-semibold text-[var(--v-ink)] mb-1">
                  {lang === 'ar' ? 'معلومات التواصل المباشر' : 'Expert Advisory Contact'}
                </p>
                <p>{ACCREDITATION_SUPPORT.contactEmail}</p>
                <p className="mt-1">{ACCREDITATION_SUPPORT.contactNote[lang]}</p>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-xl p-7 sm:p-9">
              {supportSubmitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[var(--v-teal)] mx-auto" />
                  <h4 className="font-display text-3xl font-medium text-[var(--v-ink)]">
                    {lang === 'ar' ? 'تم استلام الاستفسار الفني' : 'Technical Inquiry Logged'}
                  </h4>
                  <p className="text-sm text-[var(--v-muted)] max-w-md mx-auto leading-relaxed">
                    {lang === 'ar'
                      ? `شكراً لتواصلك (${orgName}). سيقوم فريق الخبراء الاستشاري بمراجعة استفسارك في مجال "${supportArea}" والرد عبر ${contactEmail}.`
                      : `Thank you (${orgName}). Our advisory specialists will review your "${supportArea}" inquiry and respond via ${contactEmail}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSupportSubmitted(false);
                      setQuestion('');
                    }}
                    className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md"
                  >
                    {lang === 'ar' ? 'إرسال استفسار آخر' : 'Submit Another Question'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSupportSubmit} noValidate className="space-y-4">
                  <div className="pb-4 border-b border-[var(--v-border-subtle)]">
                    <h4 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                      {lang === 'ar' ? 'نموذج استشارة الدعم الفني — اسأل الخبراء' : 'Ask the Experts — Inquiry Form'}
                    </h4>
                    <p className="text-xs text-[var(--v-muted)] mt-1">
                      {lang === 'ar'
                        ? 'أرسل تحديات التوثيق أو الجودة أو الجاهزية للمراجعة الفنية.'
                        : 'Submit your documentation, QC, or accreditation readiness question.'}
                    </p>
                  </div>

                  {supportError && (
                    <p role="alert" className="text-xs font-medium text-[var(--v-teal)] bg-[var(--v-surface)] border border-[var(--v-teal)]/50 rounded-md px-3.5 py-2.5">
                      {supportError}
                    </p>
                  )}

                  <div>
                    <label htmlFor="sup-org" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                      {lang === 'ar' ? 'الاسم والمؤسسة / المختبر' : 'Your Name & Laboratory / Facility'}
                    </label>
                    <input
                      id="sup-org"
                      type="text"
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      placeholder={lang === 'ar' ? 'د. ... / مختبر ...' : 'Dr. ... / Central Diagnostic Lab'}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="sup-email" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                      {lang === 'ar' ? 'البريد الإلكتروني للتواصل' : 'Contact Email'}
                    </label>
                    <input
                      id="sup-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="quality@hospital.org"
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                    />
                  </div>

                  <div>
                    <label htmlFor="sup-area" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                      {lang === 'ar' ? 'مجال الاستشارة' : 'Support Area'}
                    </label>
                    <select
                      id="sup-area"
                      value={supportArea}
                      onChange={(e) => setSupportArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                    >
                      {ACCREDITATION_SUPPORT.supportAreas.map((area) => (
                        <option key={area.code} value={area.title[lang]}>
                          {area.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="sup-question" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                      {lang === 'ar' ? 'تفاصيل الاستفسار الفني' : 'Technical Question / Context'}
                    </label>
                    <textarea
                      id="sup-question"
                      rows={4}
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'صف التحدي المتعلق بمعيار ISO 15189 أو التحقق أو الجاهزية...'
                          : 'Describe your ISO 15189, verification, QC, or readiness challenge...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
                  >
                    {lang === 'ar' ? 'إرسال الاستفسار للخبراء' : 'Submit Ask-the-Experts Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {/* Helpful Info Strip */}
        <div className="mt-10 flex items-start gap-3 p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)] text-xs text-[var(--v-muted)]">
          <Info className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
          <p>
            {lang === 'ar'
              ? 'تتكامل الخدمات الإضافية مع برامج المدارس الأربع والدورات القصيرة مع الحفاظ على استقلال كل مسار وتأكيد تفاصيله الرسمية فور توفرها.'
              : 'Additional Educational Services complement our four core Schools and Short Courses while preserving each service’s independent scope and transparent pending-confirmation status.'}
          </p>
        </div>
      </div>
    </section>
  );
}
