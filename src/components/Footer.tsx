import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ACADEMY_SCHOOLS } from '../data/platformData';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { UI_COPY } from '../data/translations';

export function Footer() {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const t = UI_COPY[lang].footer;
  const nav = UI_COPY[lang].nav;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[var(--v-bg)] text-[var(--v-ink)]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[var(--v-border)]">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-3.5 group mb-5"
            >
              <span className="w-11 h-11 rounded-full overflow-hidden border border-[var(--v-gold)]/55 bg-[var(--v-bg)] shrink-0">
                <img
                  src="/assets/aistudio/image_52174e93.png"
                  alt="VERTEX International Academy Crest"
                  className="w-full h-full object-cover scale-[1.05]"
                />
              </span>
              <span className="font-display text-2xl font-semibold tracking-[0.2em] text-[var(--v-gold)] group-hover:text-[var(--v-teal)] transition-colors">
                VERTEX
              </span>
            </button>
            <p className="text-sm leading-[1.75] text-[var(--v-muted)] max-w-sm mb-6">
              {t.description}
            </p>
            <div className="text-xs text-[var(--v-muted)]/85 space-y-1">
              <p>{t.secretariat}</p>
              <p>admissions@vertex-academy.org</p>
              <p className="tabular-nums">+41 22 518 0940</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--v-gold)] mb-4">
              {t.academyHeading}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--v-muted)]">
              <li>
                <button type="button" onClick={() => navigateTo('home')} className="hover:text-[var(--v-ink)] transition-colors">
                  {nav.home}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('about')} className="hover:text-[var(--v-ink)] transition-colors">
                  {nav.aboutUs}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('courses', { coursesTab: 'schools' })} className="hover:text-[var(--v-ink)] transition-colors">
                  {nav.courses}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('webinars')} className="hover:text-[var(--v-ink)] transition-colors">
                  {nav.webinars}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('guidelines')} className="hover:text-[var(--v-ink)] transition-colors">
                  {nav.guidelines}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('evaluation')} className="hover:text-[var(--v-ink)] transition-colors">
                  {nav.evaluation}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--v-gold)] mb-4">
              {lang === 'ar' ? 'المدارس والدورات' : 'Schools & Courses'}
            </p>
            <ul className="space-y-2.5 text-sm text-[var(--v-muted)]">
              {ACADEMY_SCHOOLS.map((school) => (
                <li key={school.id}>
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('courses', { coursesTab: 'schools', schoolId: school.id })
                    }
                    className="hover:text-[var(--v-ink)] transition-colors text-start"
                  >
                    {school.shortName[lang]}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'short-courses' })}
                  className="hover:text-[var(--v-teal)] text-[var(--v-gold)] transition-colors text-start"
                >
                  {lang === 'ar'
                    ? 'الدورات القصيرة (المختبرات · الجودة · IT · اقتصاديات الصحة)'
                    : 'Short Courses (Lab · Quality · IT · Health Econ)'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'services', serviceTab: 'workshops' })}
                  className="hover:text-[var(--v-ink)] transition-colors text-start"
                >
                  {lang === 'ar' ? 'ورش العمل والمكتبة والدعم الفني' : 'Workshops, Library & Support'}
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--v-gold)] mb-4">
              {t.dispatchHeading}
            </p>
            <p className="text-xs leading-relaxed text-[var(--v-muted)] mb-4">
              {t.dispatchText}
            </p>

            {status === 'subscribed' ? (
              <p className="text-xs text-[var(--v-teal)] bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md px-3.5 py-2.5">
                {t.subscribedMsg}
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex items-stretch gap-2">
                  <label htmlFor="footer-newsletter" className="sr-only">
                    Email address for newsletter
                  </label>
                  <input
                    id="footer-newsletter"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder={t.emailPlaceholder}
                    className="flex-1 min-w-0 px-3 py-2 text-xs bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md text-[var(--v-ink)] placeholder:text-[var(--v-muted)]/55 focus:outline-none focus:border-[var(--v-accent)]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to Academic Dispatch"
                    className="inline-flex items-center justify-center px-3.5 py-2 bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] text-[var(--v-accent-ink)] rounded-md transition-colors shrink-0"
                  >
                    <ArrowIcon className="w-4 h-4" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-[11px] text-[var(--v-teal)]">{t.invalidEmail}</p>
                )}
              </form>
            )}

            <div className="mt-6 flex items-center gap-5 text-xs text-[var(--v-muted)]">
              <button type="button" onClick={() => navigateTo('guidelines')} className="hover:text-[var(--v-teal)] transition-colors">
                {nav.guidelines}
              </button>
              <button type="button" onClick={() => navigateTo('evaluation')} className="hover:text-[var(--v-teal)] transition-colors">
                {nav.evaluation}
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--v-muted)]/80">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-6">
            <button type="button" onClick={() => navigateTo('about')} className="hover:text-[var(--v-ink)] transition-colors">
              {t.charter}
            </button>
            <button type="button" onClick={() => navigateTo('guidelines')} className="hover:text-[var(--v-ink)] transition-colors">
              {t.privacy}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
