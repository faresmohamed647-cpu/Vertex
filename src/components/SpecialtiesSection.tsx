import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SPECIALTIES, type Specialty } from '../data/academyData';
import { useLanguage } from '../context/LanguageContext';
import { SPECIALTIES_AR, UI_COPY } from '../data/translations';

interface SpecialtiesSectionProps {
  onSelectSpecialtyFilter: (specialtyId: string) => void;
}

export function SpecialtiesSection({ onSelectSpecialtyFilter }: SpecialtiesSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].specialties;

  const [activeId, setActiveId] = useState<string>(SPECIALTIES[0].id);
  const activeSpecialty: Specialty =
    SPECIALTIES.find((s) => s.id === activeId) ?? SPECIALTIES[0];

  const getLocalized = (spec: Specialty) => {
    if (lang === 'ar' && SPECIALTIES_AR[spec.id]) {
      return {
        ...spec,
        name: SPECIALTIES_AR[spec.id].name,
        summary: SPECIALTIES_AR[spec.id].summary,
        competencies: SPECIALTIES_AR[spec.id].competencies,
        creditRange: SPECIALTIES_AR[spec.id].creditRange,
      };
    }
    return spec;
  };

  const activeData = getLocalized(activeSpecialty);

  const handleViewPrograms = () => {
    onSelectSpecialtyFilter(activeSpecialty.id);
    const el = document.getElementById('programs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="specialties"
      className="bg-[var(--v-bg)] border-b border-[var(--v-border)] py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {t.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.1]">
              {t.title}
            </h2>
          </div>
          <p className="text-sm lg:text-[15px] text-[var(--v-muted)] max-w-md leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[var(--v-border)]">
            {SPECIALTIES.map((specialty) => {
              const item = getLocalized(specialty);
              const isSelected = specialty.id === activeSpecialty.id;
              return (
                <button
                  key={specialty.id}
                  type="button"
                  onClick={() => setActiveId(specialty.id)}
                  className={`group text-start p-6 border-r border-b border-[var(--v-border)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--v-accent)] ${
                    isSelected
                      ? 'bg-[var(--v-elevated)] text-[var(--v-ink)]'
                      : 'bg-[var(--v-surface)] hover:bg-[var(--v-elevated)]/70 text-[var(--v-ink)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-[var(--v-teal)]' : 'text-[var(--v-gold)]'
                      }`}
                    >
                      {item.index} / {item.trackCode}
                    </span>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isSelected
                          ? 'text-[var(--v-teal)] translate-x-0.5 -translate-y-0.5'
                          : 'text-[var(--v-muted)]/60 group-hover:text-[var(--v-teal)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                      }`}
                    />
                  </div>

                  <h3 className="font-display text-2xl font-medium tracking-tight mb-2">
                    {item.name}
                  </h3>

                  <p className="text-xs leading-relaxed text-[var(--v-muted)]">
                    {item.programCount} {t.programsUnit} · {item.creditRange}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[var(--v-border)]">
                <span className="font-mono text-xs text-[var(--v-gold)] tracking-wider uppercase">
                  {t.dossierLabel} · {activeData.trackCode}
                </span>
                <span className="text-xs text-[var(--v-muted)] tabular-nums">
                  {activeData.creditRange}
                </span>
              </div>

              <h3 className="font-display text-3xl lg:text-[36px] font-medium text-[var(--v-ink)] tracking-tight mb-4">
                {activeData.name}
              </h3>

              <p className="text-sm lg:text-base leading-[1.75] text-[var(--v-muted)] mb-8">
                {activeData.summary}
              </p>

              <div className="mb-8">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[var(--v-teal)] mb-4">
                  {t.competenciesLabel}
                </p>
                <ul className="divide-y divide-[var(--v-border-subtle)] border-t border-b border-[var(--v-border-subtle)]">
                  {activeData.competencies.map((comp, idx) => (
                    <li
                      key={comp}
                      className="py-3.5 flex items-baseline gap-3 text-sm text-[var(--v-ink)]/90"
                    >
                      <span className="font-mono text-xs text-[var(--v-gold)] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-xs text-[var(--v-muted)] tabular-nums">
                {activeData.programCount} {t.activeTracks}
              </span>
              <button
                type="button"
                onClick={handleViewPrograms}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-wide text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
              >
                <span>{t.browse} {activeData.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
