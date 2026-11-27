import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SPECIALTIES } from '../data/academyData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { SPECIALTIES_AR, UI_COPY } from '../data/translations';

interface ContactCtaSectionProps {
  onOpenApply: () => void;
}

export function ContactCtaSection({ onOpenApply }: ContactCtaSectionProps) {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const t = UI_COPY[lang].contact;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState(SPECIALTIES[0].id);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedDisciplineLabel =
    lang === 'ar' && SPECIALTIES_AR[discipline]
      ? SPECIALTIES_AR[discipline].name
      : SPECIALTIES.find((s) => s.id === discipline)?.name || SPECIALTIES[0].name;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(t.nameError);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(t.emailError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[var(--v-bg)] border-b border-[var(--v-border)] py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {t.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[48px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.08] mb-6">
              {lang === 'en' ? (
                <>
                  Your Next Chapter in{' '}
                  <span className="italic font-medium text-[var(--v-teal)]">
                    Medical Excellence
                  </span>{' '}
                  Starts Here.
                </>
              ) : (
                t.title
              )}
            </h2>
            <p className="text-base leading-[1.75] text-[var(--v-muted)] max-w-xl mb-9">
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                type="button"
                onClick={() => navigateTo('courses', { coursesTab: 'schools' })}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
              >
                <span>{t.exploreBtn}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenApply}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[var(--v-ink)] bg-transparent border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] hover:bg-[var(--v-elevated)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
              >
                {t.applyBtn}
              </button>
            </div>

            <div className="pt-6 border-t border-[var(--v-border)] grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[var(--v-muted)]">
              <div>
                <span className="block font-semibold text-[var(--v-teal)] mb-1">
                  {t.deskTitle}
                </span>
                <span>admissions@vertex-academy.org</span>
              </div>
              <div>
                <span className="block font-semibold text-[var(--v-teal)] mb-1">
                  {t.hoursTitle}
                </span>
                <span>{t.hoursText}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="w-10 h-10 text-[var(--v-teal)] mx-auto mb-4" strokeWidth={1.6} />
                <h3 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-2">
                  {t.receivedTitle}
                </h3>
                <p className="text-sm text-[var(--v-muted)] max-w-md mx-auto leading-relaxed mb-6">
                  {lang === 'ar'
                    ? `شكراً لك، ${name}. سيرسل المستشار الأكاديمي لتخصص ${selectedDisciplineLabel} الدليل التفصيلي إلى ${email}.`
                    : `Thank you, ${name}. Our academic advisor for ${selectedDisciplineLabel} will send the requested syllabus dossier to ${email}.`}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] bg-[var(--v-elevated)] border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] rounded-md transition-colors"
                >
                  {t.anotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[var(--v-border-subtle)]">
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                    {t.formTitle}
                  </h3>
                  <p className="text-xs text-[var(--v-muted)] mt-1">
                    {t.formSubtitle}
                  </p>
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[var(--v-teal)] bg-[var(--v-elevated)] border border-[var(--v-teal)]/50 rounded-md px-3.5 py-2.5">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                      {t.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                      {t.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-discipline" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                    {t.disciplineLabel}
                  </label>
                  <select
                    id="contact-discipline"
                    value={discipline}
                    onChange={(e) => setDiscipline(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] focus:outline-none focus:border-[var(--v-accent)]"
                  >
                    {SPECIALTIES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {lang === 'ar' && SPECIALTIES_AR[s.id] ? SPECIALTIES_AR[s.id].name : s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--v-ink)]/85 mb-1.5">
                    {t.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.messagePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-[var(--v-bg)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
                >
                  {t.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
