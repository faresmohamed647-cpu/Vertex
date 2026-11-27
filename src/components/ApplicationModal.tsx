import { useState, type FormEvent } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { ACADEMY_SCHOOLS, SHORT_COURSES } from '../data/platformData';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';

interface ApplicationModalProps {
  isOpen: boolean;
  initialProgram?: string;
  onClose: () => void;
}

export function ApplicationModal({
  isOpen,
  initialProgram,
  onClose,
}: ApplicationModalProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].modal;
  const errCopy = UI_COPY[lang].contact;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [schoolId, setSchoolId] = useState(ACADEMY_SCHOOLS[0].id);
  const [program, setProgram] = useState(
    initialProgram || ACADEMY_SCHOOLS[0].availableCourses[0].title[lang]
  );
  const [role, setRole] = useState('Laboratory / Quality Specialist');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError(errCopy.nameError);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(errCopy.emailError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const selectedCourseValue = initialProgram || program;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'var(--v-overlay)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      onClick={handleResetAndClose}
    >
      <div
        className="bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-9 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--v-border)]">
          <div>
            <p className="font-mono text-xs text-[var(--v-gold)] uppercase tracking-wider mb-1">
              {t.kicker}
            </p>
            <h2
              id="apply-modal-title"
              className="font-display text-3xl font-medium text-[var(--v-ink)] tracking-tight"
            >
              {t.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close application modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[var(--v-muted)] hover:text-[var(--v-ink)] hover:bg-[var(--v-elevated)] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="w-11 h-11 text-[var(--v-teal)] mx-auto mb-4" strokeWidth={1.6} />
            <h3 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-2">
              {t.loggedTitle}
            </h3>
            <p className="text-sm text-[var(--v-muted)] max-w-md mx-auto leading-relaxed mb-6">
              {lang === 'ar'
                ? `شكراً لك، ${fullName}. تم تسجيل طلبك المبدئي لبرنامج ${selectedCourseValue} وسيتم إرسال خطوات التحقق إلى ${email}.`
                : `Thank you, ${fullName}. Your preliminary application for ${selectedCourseValue} has been recorded. Admissions will send registration confirmation steps to ${email}.`}
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="px-6 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
            >
              {t.returnBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-4">
            {error && (
              <p role="alert" className="text-xs font-medium text-[var(--v-teal)] bg-[var(--v-elevated)] border border-[var(--v-teal)]/50 rounded-md px-3.5 py-2.5">
                {error}
              </p>
            )}

            <div>
              <label htmlFor="apply-name" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                {t.nameLabel}
              </label>
              <input
                id="apply-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                required
              />
            </div>

            <div>
              <label htmlFor="apply-email" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                {t.emailLabel}
              </label>
              <input
                id="apply-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="apply-specialty" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                  {lang === 'ar' ? 'المدرسة الأكاديمية' : 'Academic School'}
                </label>
                <select
                  id="apply-specialty"
                  value={schoolId}
                  onChange={(e) => setSchoolId(e.target.value as typeof schoolId)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                >
                  {ACADEMY_SCHOOLS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.shortName[lang]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="apply-role" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                  {t.appointmentLabel}
                </label>
                <select
                  id="apply-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                >
                  <option>{lang === 'ar' ? 'أخصائي مختبرات / جودة' : 'Laboratory / Quality Specialist'}</option>
                  <option>{lang === 'ar' ? 'طبيب استشاري / مقيم' : 'Attending / Specialist Clinician'}</option>
                  <option>{lang === 'ar' ? 'مهندس معلوماتية صحية (ITI)' : 'Health IT / LIS Administrator'}</option>
                  <option>{lang === 'ar' ? 'مدير طبي / اقتصاديات الصحة' : 'Medical Director / Health Economist'}</option>
                  <option>{lang === 'ar' ? 'باحث سريري' : 'Clinical Investigator'}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="apply-program" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                {t.programLabel}
              </label>
              <select
                id="apply-program"
                value={selectedCourseValue}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
              >
                {initialProgram && (
                  <option value={initialProgram}>{initialProgram}</option>
                )}
                <optgroup label={lang === 'ar' ? 'دورات المدارس' : 'School Courses'}>
                  {ACADEMY_SCHOOLS.flatMap((s) =>
                    s.availableCourses.map((c) => (
                      <option key={c.id} value={c.title[lang]}>
                        {c.code} — {c.title[lang]}
                      </option>
                    ))
                  )}
                </optgroup>
                <optgroup label={lang === 'ar' ? 'الدورات القصيرة' : 'Short Courses'}>
                  {SHORT_COURSES.map((sc) => (
                    <option key={sc.id} value={sc.title[lang]}>
                      {sc.code} — {sc.title[lang]}
                    </option>
                  ))}
                </optgroup>
              </select>
            </div>

            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:bg-[var(--v-elevated)] rounded-md transition-colors"
              >
                {t.cancelBtn}
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
              >
                {t.submitBtn}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
