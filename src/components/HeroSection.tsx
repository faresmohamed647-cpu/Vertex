import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HeroLogoEmblem } from './HeroLogoEmblem';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { UI_COPY } from '../data/translations';

export function HeroSection() {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const t = UI_COPY[lang].hero;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[var(--v-bg)] pt-12 pb-16 lg:pt-20 lg:pb-24"
    >
      {/* Subtle radial glow & architectural line backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 74% 44%, var(--v-glow), transparent 68%)',
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern id="hero-arch-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="var(--v-grid-line)"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-arch-grid)" />
      </svg>

      <div className="relative z-10 max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column — Editorial Bodoni Moda Typography */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-4">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-6"
              >
                {t.kicker}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-medium text-[var(--v-ink)] tracking-[-0.02em] leading-[0.98] mb-7"
                style={{ fontSize: 'clamp(3rem, 5.2vw, 4.9rem)' }}
              >
                <span className="block">{t.headlineLine1}</span>
                <span className="block italic font-medium text-[var(--v-teal)]">
                  {t.headlineLine2}
                </span>
                <span className="block">{t.headlineLine3}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="text-[15px] lg:text-base leading-[1.75] text-[var(--v-muted)] max-w-lg mb-9"
              >
                {t.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => navigateTo('courses', { coursesTab: 'schools' })}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('about')}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[var(--v-ink)] bg-transparent border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] hover:bg-[var(--v-elevated)] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
                >
                  {t.secondaryCta}
                </button>
              </motion.div>
            </div>

            {/* Minimal Horizontal Specialties Preview */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-12 pt-6 border-t border-[var(--v-border)] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-[var(--v-muted)]"
            >
              {t.specialtiesPreview.map((spec, idx) => (
                <span key={spec} className="inline-flex items-center gap-3">
                  <span className="hover:text-[var(--v-teal)] transition-colors">{spec}</span>
                  {idx < t.specialtiesPreview.length - 1 && (
                    <span aria-hidden="true" className="text-[var(--v-gold)]/70">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Large Official Institutional Crest */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <HeroLogoEmblem />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
