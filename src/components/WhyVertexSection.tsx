import { WHY_VERTEX_PILLARS } from '../data/academyData';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY, WHY_VERTEX_AR } from '../data/translations';

export function WhyVertexSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].whyVertex;
  const pillars = lang === 'ar' ? WHY_VERTEX_AR : WHY_VERTEX_PILLARS;

  return (
    <section className="bg-[var(--v-elevated)] text-[var(--v-ink)] py-20 lg:py-28 border-b border-[var(--v-border)]">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {t.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.12]">
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-sm lg:text-base leading-[1.75] text-[var(--v-muted)] max-w-xl">
              {t.subtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--v-border)]">
          {pillars.map((pillar) => (
            <div
              key={pillar.index}
              className="p-8 lg:p-9 border-r border-b border-[var(--v-border)] hover:bg-[var(--v-surface)]/80 transition-colors duration-200"
            >
              <span className="block font-mono text-xs text-[var(--v-gold)] mb-5 tabular-nums">
                {pillar.index}.
              </span>
              <h3 className="font-display text-2xl font-medium text-[var(--v-ink)] tracking-tight mb-3">
                {pillar.title}
              </h3>
              <p className="text-sm leading-[1.72] text-[var(--v-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
