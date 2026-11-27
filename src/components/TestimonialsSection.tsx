import { SAMPLE_TESTIMONIALS } from '../data/academyData';
import { useLanguage } from '../context/LanguageContext';
import { TESTIMONIALS_AR, UI_COPY } from '../data/translations';

export function TestimonialsSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].testimonials;
  const items = lang === 'ar' ? TESTIMONIALS_AR : SAMPLE_TESTIMONIALS;

  return (
    <section className="bg-[var(--v-surface)] border-b border-[var(--v-border)] py-20 lg:py-24">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {t.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.12]">
              {t.title}
            </h2>
          </div>
          <p className="text-xs text-[var(--v-muted)] max-w-sm leading-relaxed">
            {t.notice}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <figure
              key={item.id}
              className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-8 flex flex-col justify-between"
            >
              <blockquote className="font-display italic text-xl lg:text-[22px] leading-[1.48] text-[var(--v-ink)]/90 mb-8">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <figcaption className="pt-5 border-t border-[var(--v-border-subtle)]">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display text-lg font-medium text-[var(--v-teal)]">
                    {item.name}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--v-gold)] tabular-nums">
                    {item.program}
                  </span>
                </div>
                <p className="text-xs text-[var(--v-ink)]/80">{item.role}</p>
                <p className="text-xs text-[var(--v-muted)] mt-0.5">{item.institution}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
