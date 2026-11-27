import { useState, type FormEvent } from 'react';
import { CheckCircle2, ClipboardCheck, Info, Star } from 'lucide-react';
import { ACADEMY_SCHOOLS, EVALUATION_TRACKS, SHORT_COURSES } from '../data/platformData';
import type { EvaluationTrack } from '../types/academy';
import { useLanguage } from '../context/LanguageContext';

export function EvaluationPage() {
  const { lang } = useLanguage();

  const [activeTrackId, setActiveTrackId] = useState<EvaluationTrack['id']>('course');
  const activeTrack =
    EVALUATION_TRACKS.find((t) => t.id === activeTrackId) || EVALUATION_TRACKS[0];

  const [targetProgram, setTargetProgram] = useState<string>(
    ACADEMY_SCHOOLS[0].name[lang]
  );
  const [rating, setRating] = useState<number>(5);
  const [participantName, setParticipantName] = useState('');
  const [email, setEmail] = useState('');
  const [comments, setComments] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const ratingLabels: Record<number, { en: string; ar: string }> = {
    1: { en: 'Needs Substantial Revision', ar: 'يحتاج إلى مراجعة جوهرية' },
    2: { en: 'Below Expectations', ar: 'دون التوقعات' },
    3: { en: 'Satisfactory', ar: 'مرضٍ ومقبول' },
    4: { en: 'Strong & Practical', ar: 'قوي وتطبيقي' },
    5: { en: 'Exceptional Quality', ar: 'جودة استثنائية' },
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!participantName.trim()) {
      setError(lang === 'ar' ? 'يرجى إدخال الاسم أو الصفة المهنية.' : 'Please enter your name or professional role.');
      return;
    }
    if (!comments.trim()) {
      setError(
        lang === 'ar'
          ? 'يرجى كتابة ملاحظاتك أو توصياتك التقييمية.'
          : 'Please provide brief evaluation comments or feedback.'
      );
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح أو تركه فارغاً.'
          : 'Please provide a valid email address or leave the field blank.'
      );
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[var(--v-bg)] border-b border-[var(--v-border)]">
      {/* Page Header */}
      <section className="border-b border-[var(--v-border)] py-16 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
            {lang === 'ar' ? 'ضمان الجودة الأكاديمية · VERTEX' : 'Academic Quality & Continuous Improvement'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.06] max-w-4xl mb-6">
            {lang === 'ar'
              ? 'منظومة التقييم والتغذية الراجعة'
              : 'Course, Training & Learning Experience Evaluation.'}
          </h1>
          <p className="text-base lg:text-lg leading-[1.75] text-[var(--v-muted)] max-w-3xl">
            {lang === 'ar'
              ? 'بوابة منظمة لتقييم المقررات العلمية، وآراء المتدربين، وأداء المحاضرين، وتجربة التعلم الشاملة عبر منصة VERTEX.'
              : 'Structured quality-improvement pathways spanning Course Evaluation, Student Feedback, Instructor Evaluation, and Educational Experience Assessment.'}
          </p>
        </div>
      </section>

      {/* Main Interactive Evaluation Workspace */}
      <section className="py-16 lg:py-24 bg-[var(--v-surface)]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          {/* Transparent Governance Notice (No invented academic grading rules) */}
          <div className="mb-10 flex items-start gap-3 p-4 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border-strong)] text-xs text-[var(--v-muted)] leading-relaxed">
            <Info className="w-4 h-4 text-[var(--v-gold)] shrink-0 mt-0.5" />
            <p>
              {lang === 'ar'
                ? 'ملاحظة الحوكمة: صُممت هذه المنظومة لاستقبال التقييمات والتغذية الراجعة الأكاديمية بشفافية؛ بينما تُحدَّد معايير الدرجات التفصيلية ونسب النجاح الرسمية في لائحة كل برنامج عند اعتمادها من المجلس الأكاديمي.'
                : 'Academic Governance Notice: This framework facilitates structured feedback and training evaluation; specific formal grading weights and passing thresholds remain flexible pending official publication in each cohort syllabus.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 4 Required Evaluation Tracks */}
            <div className="lg:col-span-5 space-y-3">
              {EVALUATION_TRACKS.map((track) => {
                const isActive = track.id === activeTrackId;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      setActiveTrackId(track.id);
                      setSubmitted(false);
                    }}
                    className={`w-full text-start p-5 rounded-lg border transition-colors ${
                      isActive
                        ? 'bg-[var(--v-elevated)] border-[var(--v-teal)]'
                        : 'bg-[var(--v-bg)] border-[var(--v-border)] hover:border-[var(--v-border-strong)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-mono text-xs text-[var(--v-gold)]">
                        {track.index}
                      </span>
                      <ClipboardCheck
                        className={`w-4 h-4 ${
                          isActive ? 'text-[var(--v-teal)]' : 'text-[var(--v-muted)]'
                        }`}
                      />
                    </div>
                    <h2 className="font-display text-xl font-medium text-[var(--v-ink)] mb-1">
                      {track.title[lang]}
                    </h2>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {track.purpose[lang]}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Active Track Prompts & Submission Form */}
            <div className="lg:col-span-7 bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-xl p-7 sm:p-9">
              <div className="pb-6 mb-6 border-b border-[var(--v-border)]">
                <span className="font-mono text-xs text-[var(--v-gold)] uppercase tracking-wider block mb-2">
                  {activeTrack.index} · {lang === 'ar' ? 'نموذج التقييم النشط' : 'Active Evaluation Dimension'}
                </span>
                <h2 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-3">
                  {activeTrack.title[lang]}
                </h2>
                <p className="text-sm text-[var(--v-muted)] leading-relaxed mb-5">
                  {activeTrack.purpose[lang]}
                </p>

                <div className="p-4 rounded-lg bg-[var(--v-surface)] border border-[var(--v-border-subtle)]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-teal)] mb-2.5">
                    {lang === 'ar' ? 'محاور القياس الرئيسية' : 'Key Evaluation Criteria'}
                  </p>
                  <ul className="space-y-2">
                    {activeTrack.prompts[lang].map((prompt) => (
                      <li
                        key={prompt}
                        className="flex items-start gap-2 text-xs text-[var(--v-ink)]/85"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0 mt-0.5" />
                        <span>{prompt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-11 h-11 text-[var(--v-teal)] mx-auto" />
                  <h3 className="font-display text-3xl font-medium text-[var(--v-ink)]">
                    {lang === 'ar' ? 'شكراً لمشاركتك في التقييم' : 'Evaluation Recorded'}
                  </h3>
                  <p className="text-sm text-[var(--v-muted)] max-w-md mx-auto leading-relaxed">
                    {lang === 'ar'
                      ? `تم حفظ تقييم "${activeTrack.title.ar}" الخاص بـ ${targetProgram} بتقييم ${rating}/5 للمراجعة الأكاديمية.`
                      : `Your ${activeTrack.title.en} submission for ${targetProgram} (${rating}/5) has been logged for academic quality review.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setComments('');
                    }}
                    className="mt-2 px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] bg-[var(--v-surface)] border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] rounded-md transition-colors"
                  >
                    {lang === 'ar' ? 'إرسال تقييم آخر' : 'Submit Another Evaluation'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[var(--v-teal)] bg-[var(--v-surface)] border border-[var(--v-teal)]/50 rounded-md px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="eval-target"
                      className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                    >
                      {lang === 'ar'
                        ? 'المدرسة أو الدورة المعنية بالتقييم'
                        : 'School or Course Evaluated'}
                    </label>
                    <select
                      id="eval-target"
                      value={targetProgram}
                      onChange={(e) => setTargetProgram(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                    >
                      <optgroup label={lang === 'ar' ? 'المدارس' : 'Academic Schools'}>
                        {ACADEMY_SCHOOLS.map((s) => (
                          <option key={s.id} value={s.name[lang]}>
                            {s.name[lang]}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label={lang === 'ar' ? 'الدورات القصيرة' : 'Short Courses'}>
                        {SHORT_COURSES.map((c) => (
                          <option key={c.id} value={c.title[lang]}>
                            {c.code} — {c.title[lang]}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  {/* Rating Scale */}
                  <div>
                    <span className="block text-xs font-medium text-[var(--v-ink)]/85 mb-2">
                      {lang === 'ar' ? 'التقييم العام (من 1 إلى 5)' : 'Overall Quality Rating (1–5)'}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setRating(value)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors ${
                            rating === value
                              ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] border-[var(--v-accent)]'
                              : 'bg-[var(--v-surface)] text-[var(--v-muted)] border-[var(--v-border)] hover:text-[var(--v-ink)]'
                          }`}
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              value <= rating ? 'fill-current' : ''
                            }`}
                          />
                          <span className="tabular-nums">{value}</span>
                        </button>
                      ))}
                      <span className="text-xs text-[var(--v-teal)] font-medium ms-2">
                        {ratingLabels[rating][lang]}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="eval-name"
                        className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                      >
                        {lang === 'ar' ? 'الاسم أو الصفة المهنية' : 'Name or Participant Role'}
                      </label>
                      <input
                        id="eval-name"
                        type="text"
                        value={participantName}
                        onChange={(e) => setParticipantName(e.target.value)}
                        placeholder={
                          lang === 'ar'
                            ? 'مثال: أخصائي جودة / مشارك دفعة'
                            : 'e.g., Lab Specialist / Cohort Member'
                        }
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="eval-email"
                        className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                      >
                        {lang === 'ar' ? 'البريد الإلكتروني (اختياري للمتابعة)' : 'Email (Optional Follow-Up)'}
                      </label>
                      <input
                        id="eval-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@institution.org"
                        className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="eval-comments"
                      className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5"
                    >
                      {lang === 'ar'
                        ? 'التغذية الراجعة والمقترحات التطويرية'
                        : 'Qualitative Feedback & Improvement Recommendations'}
                    </label>
                    <textarea
                      id="eval-comments"
                      rows={4}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      placeholder={
                        lang === 'ar'
                          ? 'شاركنا أبرز نقاط القوة أو الجوانب التي تود تحسينها...'
                          : 'Share specific strengths, instructional clarity feedback, or curriculum suggestions...'
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
                  >
                    {lang === 'ar' ? 'إرسال التقييم الأكاديمي' : 'Submit Academic Evaluation'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
