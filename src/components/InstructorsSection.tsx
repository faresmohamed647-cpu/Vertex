import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { INSTRUCTORS } from '../data/academyData';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../context/LanguageContext';
import { INSTRUCTORS_AR, UI_COPY } from '../data/translations';

export function InstructorsSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].instructors;
  const [expandedId, setExpandedId] = useState<string | null>(INSTRUCTORS[0].id);

  return (
    <section
      id="instructors"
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
          <p className="text-xs lg:text-sm text-[var(--v-muted)] max-w-md leading-relaxed">
            {t.notice}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTRUCTORS.map((instructor) => {
            const isExpanded = expandedId === instructor.id;
            const ar = lang === 'ar' ? INSTRUCTORS_AR[instructor.id] : undefined;
            const name = ar ? ar.name : instructor.name;
            const label = ar ? ar.label : instructor.placeholderLabel;
            const title = ar ? ar.title : instructor.title;
            const specialization = ar ? ar.specialization : instructor.specialization;
            const background = ar ? ar.background : instructor.background;
            const focusSummary = ar ? ar.focus : instructor.focusSummary;

            return (
              <article
                key={instructor.id}
                className="bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-200 hover:border-[var(--v-teal)]/55"
              >
                <div>
                  <div className="border-b border-[var(--v-border)] bg-[var(--v-elevated)]">
                    {instructor.image ? (
                      <ResilientImage
                        src={instructor.image}
                        alt={`${name} — ${title}`}
                        className="w-full aspect-[3/4] object-cover object-top brightness-95 contrast-105"
                        fallbackLabel={label}
                      />
                    ) : (
                      <div className="w-full aspect-[3/4] bg-gradient-to-b from-[var(--v-elevated)] to-[var(--v-bg)] flex flex-col items-center justify-between p-6 text-[var(--v-ink)]">
                        <div className="w-full flex items-center justify-between text-[11px] font-mono text-[var(--v-gold)]">
                          <span>{label}</span>
                          <span>FACULTY</span>
                        </div>
                        <div className="w-24 h-24 rounded-full border border-[var(--v-border-strong)] bg-[var(--v-surface)] flex items-center justify-center">
                          <span className="font-display text-3xl font-medium tracking-wider text-[var(--v-teal)]">
                            {instructor.initials}
                          </span>
                        </div>
                        <span className="text-[11px] text-[var(--v-muted)] text-center leading-snug">
                          {specialization}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <p className="text-[11px] font-mono text-[var(--v-gold)] uppercase tracking-wider mb-1.5">
                      {label}
                    </p>
                    <h3 className="font-display text-2xl font-medium text-[var(--v-ink)] leading-[1.15] mb-1.5">
                      {name}
                    </h3>
                    <p className="text-xs font-medium text-[var(--v-teal)] leading-relaxed mb-3">
                      {title}
                    </p>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {specialization}
                    </p>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-[var(--v-border-subtle)] space-y-2 text-xs leading-relaxed text-[var(--v-muted)]">
                        <p>{background}</p>
                        <p className="text-[var(--v-ink)]/80">{focusSummary}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : instructor.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center justify-between w-full pt-3 border-t border-[var(--v-border-subtle)] text-xs font-medium text-[var(--v-accent)] hover:text-[var(--v-teal)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
                  >
                    <span>{isExpanded ? t.hideBio : t.viewBio}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
