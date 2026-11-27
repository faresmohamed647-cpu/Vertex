import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  Mic,
  UserCheck,
  Video,
} from 'lucide-react';
import { FREE_WEBINARS } from '../data/platformData';
import type { WebinarItem, WebinarStatus } from '../types/academy';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';

interface FreeWebinarsViewProps {
  embedded?: boolean;
}

export function FreeWebinarsView({ embedded = false }: FreeWebinarsViewProps) {
  const { lang, isRtl } = useLanguage();
  const { selectedWebinarId, setSelectedWebinarId } = useRouter();
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [statusFilter, setStatusFilter] = useState<'all' | WebinarStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    FREE_WEBINARS.forEach((w) => {
      map.set(w.category.en, w.category[lang]);
    });
    return Array.from(map.entries());
  }, [lang]);

  const filteredWebinars = useMemo(() => {
    return FREE_WEBINARS.filter((w) => {
      const matchStatus = statusFilter === 'all' || w.status === statusFilter;
      const matchCategory = categoryFilter === 'all' || w.category.en === categoryFilter;
      return matchStatus && matchCategory;
    });
  }, [statusFilter, categoryFilter]);

  const activeWebinar: WebinarItem = useMemo(() => {
    return (
      FREE_WEBINARS.find((w) => w.id === selectedWebinarId) ||
      filteredWebinars[0] ||
      FREE_WEBINARS[0]
    );
  }, [selectedWebinarId, filteredWebinars]);

  // Registration form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState(
    lang === 'ar' ? 'أخصائي مختبرات / جودة' : 'Laboratory / Quality Specialist'
  );
  const [formError, setFormError] = useState('');
  const [registeredWebinarId, setRegisteredWebinarId] = useState<string | null>(null);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setFormError(lang === 'ar' ? 'يرجى إدخال الاسم الكامل.' : 'Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني مهني صحيح.'
          : 'Please provide a valid professional email address.'
      );
      return;
    }
    setFormError('');
    setRegisteredWebinarId(activeWebinar.id);
  };

  const statusLabels: Record<'all' | WebinarStatus, { en: string; ar: string }> = {
    all: { en: 'All Sessions', ar: 'جميع الندوات' },
    upcoming: { en: 'Upcoming Webinars', ar: 'الندوات القادمة' },
    featured: { en: 'Featured Webinars', ar: 'الندوات المميزة' },
    previous: { en: 'Previous Webinars', ar: 'الندوات السابقة' },
  };

  const statusBadgeText: Record<WebinarStatus, { en: string; ar: string }> = {
    upcoming: { en: 'Upcoming', ar: 'قادمة' },
    featured: { en: 'Featured', ar: 'مميزة' },
    previous: { en: 'Previous Archive', ar: 'سابقة · أرشيف' },
  };

  return (
    <div className={embedded ? '' : 'py-16 lg:py-24'}>
      <div className={embedded ? '' : 'max-w-[1320px] mx-auto px-6 lg:px-10'}>
        {!embedded && (
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-3">
              {lang === 'ar' ? 'التعليم الطبي المفتوح · VERTEX' : 'Open Clinical & Laboratory Seminars'}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.08] mb-4">
              {lang === 'ar' ? 'الندوات المجانية (Free Webinars)' : 'Free Webinars & Open Seminars'}
            </h1>
            <p className="text-base text-[var(--v-muted)] leading-[1.75]">
              {lang === 'ar'
                ? 'استكشف الندوات المجانية القادمة والمميزة والسابقة عبر مدارس VERTEX، مع عرض تفصيلي للمتحدثين ونموذج تسجيل ميسّر.'
                : 'Browse upcoming, featured, and previous open sessions across VERTEX Schools—complete with speaker profiles, structured session agendas, and direct registration.'}
            </p>
          </div>
        )}

        {/* Transparent Notice regarding Sample Schedules & Speakers */}
        <div className="mb-8 flex items-start gap-3 p-4 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-strong)] text-xs text-[var(--v-muted)] leading-relaxed">
          <Info className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
          <p>
            {lang === 'ar'
              ? 'ملاحظة: الجداول الزمنية وأسماء المتحدثين المعروضة أدناه تمثل نماذج استرشادية (Sample / TBD) لحين نشر المواعيد النهائية وملفات المحاضرين المؤكدة من إدارة الأكاديمية.'
              : 'Sample Notice: Dates, broadcast times, and speaker profiles below are structured as illustrative sample slots (TBD) until final confirmed schedules and speaker credentials are published by VERTEX.'}
          </p>
        </div>

        {/* Status Tabs + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-10 border-b border-[var(--v-border)]">
          <div className="flex flex-wrap items-center gap-2">
            {(['all', 'upcoming', 'featured', 'previous'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                  statusFilter === st
                    ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                    : 'bg-[var(--v-surface)] text-[var(--v-muted)] border-[var(--v-border)] hover:text-[var(--v-ink)] hover:border-[var(--v-border-strong)]'
                }`}
              >
                {statusLabels[st][lang]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3 py-1.5 text-[11px] font-medium rounded border transition-colors ${
                categoryFilter === 'all'
                  ? 'border-[var(--v-teal)] text-[var(--v-teal)] bg-[var(--v-elevated)]'
                  : 'border-[var(--v-border-subtle)] text-[var(--v-muted)] hover:text-[var(--v-ink)]'
              }`}
            >
              {lang === 'ar' ? 'كل التخصصات' : 'All Categories'}
            </button>
            {categories.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategoryFilter(key)}
                className={`px-3 py-1.5 text-[11px] font-medium rounded border transition-colors ${
                  categoryFilter === key
                    ? 'border-[var(--v-teal)] text-[var(--v-teal)] bg-[var(--v-elevated)]'
                    : 'border-[var(--v-border-subtle)] text-[var(--v-muted)] hover:text-[var(--v-ink)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Split: Webinar Catalog List + Dedicated Details & Registration Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Webinar Cards */}
          <div className="lg:col-span-5 space-y-4">
            {filteredWebinars.length === 0 ? (
              <div className="p-8 text-center rounded-lg bg-[var(--v-surface)] border border-[var(--v-border)] text-sm text-[var(--v-muted)]">
                {lang === 'ar'
                  ? 'لا توجد ندوات مطابقة للتصفية الحالية.'
                  : 'No webinars match the selected filters.'}
              </div>
            ) : (
              filteredWebinars.map((item) => {
                const isSelected = activeWebinar.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedWebinarId(item.id);
                      setRegisteredWebinarId(null);
                    }}
                    className={`w-full text-start p-6 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[var(--v-elevated)] border-[var(--v-teal)]'
                        : 'bg-[var(--v-surface)] border-[var(--v-border)] hover:border-[var(--v-border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] text-[var(--v-gold)]">
                        {item.code} · {item.category[lang]}
                      </span>
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded bg-[var(--v-bg)] text-[var(--v-teal)] border border-[var(--v-border-strong)]">
                        {statusBadgeText[item.status][lang]}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-medium text-[var(--v-ink)] leading-snug mb-2">
                      {item.title[lang]}
                    </h2>
                    <p className="text-xs text-[var(--v-muted)] line-clamp-2 mb-4">
                      {item.summary[lang]}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-[var(--v-muted)] pt-3 border-t border-[var(--v-border-subtle)]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[var(--v-gold)]" />
                        {item.dateLabel[lang]}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[var(--v-teal)]" />
                        {item.duration[lang]}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Right: Dedicated Webinar Details View + Registration Form */}
          <div className="lg:col-span-7 bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-xl p-7 sm:p-9 space-y-8">
            <div className="pb-6 border-b border-[var(--v-border)]">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="font-mono text-xs text-[var(--v-gold)] uppercase">
                  {activeWebinar.code} · {activeWebinar.scheduleLabel[lang]}
                </span>
              </div>
              <h2 className="font-display text-3xl lg:text-[34px] font-medium text-[var(--v-ink)] leading-[1.15] mb-3">
                {activeWebinar.title[lang]}
              </h2>
              <p className="text-sm lg:text-[15px] leading-[1.75] text-[var(--v-muted)]">
                {activeWebinar.summary[lang]}
              </p>
            </div>

            {/* Metadata Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-gold)] mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'التاريخ' : 'Schedule Date'}</span>
                </div>
                <p className="text-xs font-medium text-[var(--v-ink)]">
                  {activeWebinar.dateLabel[lang]}
                </p>
              </div>
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-gold)] mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'التوقيت' : 'Time Slot'}</span>
                </div>
                <p className="text-xs font-medium text-[var(--v-ink)]">
                  {activeWebinar.timeLabel[lang]}
                </p>
              </div>
              <div className="p-4 rounded-md bg-[var(--v-bg)] border border-[var(--v-border-subtle)]">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-[var(--v-gold)] mb-1">
                  <Video className="w-3.5 h-3.5" />
                  <span>{lang === 'ar' ? 'المدة' : 'Duration'}</span>
                </div>
                <p className="text-xs font-medium text-[var(--v-ink)]">
                  {activeWebinar.duration[lang]}
                </p>
              </div>
            </div>

            {/* Speaker Profile */}
            <div className="p-5 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--v-teal)] mb-2">
                <Mic className="w-4 h-4" />
                <span>{lang === 'ar' ? 'ملف المتحدث' : 'Speaker Profile'}</span>
              </div>
              <p className="font-display text-xl font-medium text-[var(--v-ink)]">
                {activeWebinar.speaker.name[lang]}
              </p>
              <p className="text-xs text-[var(--v-gold)] mt-0.5 mb-2">
                {activeWebinar.speaker.role[lang]}
              </p>
              <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                {activeWebinar.speaker.bio[lang]}
              </p>
            </div>

            {/* Agenda & Key Takeaways */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--v-gold)] mb-3">
                  {lang === 'ar' ? 'محاور الندوة' : 'Session Agenda'}
                </h3>
                <ul className="space-y-2.5">
                  {activeWebinar.agenda[lang].map((line) => (
                    <li
                      key={line}
                      className="text-xs leading-relaxed text-[var(--v-ink)]/85 pb-2 border-b border-[var(--v-border-subtle)] last:border-0"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--v-teal)] mb-3">
                  {lang === 'ar' ? 'المخرجات التعليمية' : 'Key Takeaways'}
                </h3>
                <ul className="space-y-2.5">
                  {activeWebinar.takeaways[lang].map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--v-ink)]/85"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Intuitive Registration Form */}
            <div className="pt-6 border-t border-[var(--v-border)]">
              <div className="flex items-center gap-2 mb-4">
                <UserCheck className="w-4 h-4 text-[var(--v-gold)]" />
                <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                  {activeWebinar.status === 'previous'
                    ? lang === 'ar'
                      ? 'طلب الوصول لتسجيل الندوة وملخصها'
                      : 'Request Archive Replay & Session Brief'
                    : lang === 'ar'
                    ? 'التسجيل المجاني في هذه الندوة'
                    : 'Register for This Free Webinar'}
                </h3>
              </div>

              {registeredWebinarId === activeWebinar.id ? (
                <div className="p-6 rounded-lg bg-[var(--v-bg)] border border-[var(--v-teal)]/50 text-center space-y-2">
                  <CheckCircle2 className="w-9 h-9 text-[var(--v-teal)] mx-auto" />
                  <p className="font-display text-2xl text-[var(--v-ink)]">
                    {lang === 'ar' ? 'تم تسجيل طلبك بنجاح' : 'Webinar Seat Requested'}
                  </p>
                  <p className="text-xs text-[var(--v-muted)] max-w-md mx-auto">
                    {lang === 'ar'
                      ? `شكراً لك، ${fullName}. سيتم إرسال رابط الجلسة وتحديثات الموعد المؤكد لندوة "${activeWebinar.title.ar}" إلى ${email}.`
                      : `Thank you, ${fullName}. Access details and confirmed schedule updates for "${activeWebinar.title.en}" will be sent to ${email}.`}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegister} noValidate className="space-y-4">
                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[var(--v-teal)] bg-[var(--v-bg)] border border-[var(--v-teal)]/50 rounded-md px-3.5 py-2"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="webinar-name"
                        className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                      >
                        {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                      </label>
                      <input
                        id="webinar-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={lang === 'ar' ? 'د. / أ. الاسم الكامل' : 'Dr. / Specialist Full Name'}
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="webinar-email"
                        className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                      >
                        {lang === 'ar' ? 'البريد الإلكتروني المهني' : 'Professional Email'}
                      </label>
                      <input
                        id="webinar-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@institution.org"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="flex-1">
                      <label
                        htmlFor="webinar-role"
                        className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                      >
                        {lang === 'ar' ? 'المجال المهني' : 'Professional Discipline'}
                      </label>
                      <select
                        id="webinar-role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                      >
                        <option>{lang === 'ar' ? 'أخصائي مختبرات / جودة' : 'Laboratory / Quality Specialist'}</option>
                        <option>{lang === 'ar' ? 'طبيب / استشاري' : 'Physician / Clinician'}</option>
                        <option>{lang === 'ar' ? 'تقنية المعلومات الصحية (ITI)' : 'Healthcare IT / Informatics'}</option>
                        <option>{lang === 'ar' ? 'إدارة واقتصاديات الصحة' : 'Healthcare Management / Economics'}</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold tracking-[0.06em] text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>
                        {activeWebinar.status === 'previous'
                          ? lang === 'ar'
                            ? 'طلب ملخص الجلسة'
                            : 'Request Session Archive'
                          : lang === 'ar'
                          ? 'تأكيد التسجيل المجاني'
                          : 'Confirm Free Registration'}
                      </span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FreeWebinarsPage() {
  return (
    <section className="bg-[var(--v-bg)] border-b border-[var(--v-border)]">
      <FreeWebinarsView embedded={false} />
    </section>
  );
}
