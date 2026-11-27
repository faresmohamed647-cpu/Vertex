import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ACADEMY_IMAGES } from '../data/academyData';
import { ResilientImage } from './ResilientImage';
import { LearningVerticalTimeline } from './LearningVerticalTimeline';
import { useLanguage } from '../context/LanguageContext';
import { JOURNEY_MILESTONES, UI_COPY } from '../data/translations';

export function LearningExperienceSection() {
  const { lang, isRtl } = useLanguage();
  const t = UI_COPY[lang].learning;
  const milestones = JOURNEY_MILESTONES[lang];

  const [activeId, setActiveId] = useState<'enrollment' | 'theoretical' | 'clinical' | 'certification'>('enrollment');
  const currentIndex = Math.max(
    0,
    milestones.findIndex((m) => m.id === activeId)
  );
  const currentMilestone = milestones[currentIndex] ?? milestones[0];
  const progressRatio = (currentIndex + 1) / milestones.length;
  const progressPercent = Math.round(progressRatio * 100);
  const railFillRatio =
    milestones.length > 1 ? currentIndex / (milestones.length - 1) : 1;

  const goToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(milestones.length - 1, idx));
    setActiveId(milestones[clamped].id);
  };

  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="resources"
      className="bg-[var(--v-bg)] border-b border-[var(--v-border)] py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
            {t.kicker}
          </p>
          <h2 className="font-display text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.12] mb-4">
            {t.title}
          </h2>
          <p className="text-sm lg:text-base leading-relaxed text-[var(--v-muted)]">
            {t.subtitle}
          </p>
        </div>

        {/* Wide Studio Photography Spread */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <div className="overflow-hidden rounded-lg border border-[var(--v-border)] bg-[var(--v-surface)]">
            <ResilientImage
              src={ACADEMY_IMAGES.learningStudio}
              alt="Physician reviewing high-resolution cranial vascular imaging in a quiet medical academy library"
              className="w-full aspect-[16/9] max-h-[520px] object-cover brightness-95 contrast-105"
              fallbackLabel="VERTEX Digital Diagnostic Studio"
            />
          </div>
          <p className="mt-3 text-xs text-[var(--v-muted)] italic">
            {t.caption}
          </p>
        </motion.div>

        {/* Multi-Step Visual Progress Indicator */}
        <div className="mb-12 bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg p-6 lg:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[var(--v-border-subtle)]">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-mono font-medium text-[var(--v-gold)] uppercase tracking-wider">
                {t.progressionLabel}
              </span>
              <span aria-hidden="true" className="text-[var(--v-muted)]/40">
                ·
              </span>
              <span className="font-mono tabular-nums text-[var(--v-muted)]">
                {t.stageOf} {currentMilestone.step} {t.ofTotal} 0{milestones.length}
              </span>
              <span aria-hidden="true" className="text-[var(--v-muted)]/40">
                ·
              </span>
              <span className="font-mono tabular-nums font-semibold text-[var(--v-teal)]">
                {progressPercent}% {t.milestoneSuffix}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToIndex(currentIndex - 1)}
                disabled={currentIndex === 0}
                aria-label={t.prevBtn}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-[var(--v-border-strong)] bg-[var(--v-bg)] text-[var(--v-ink)] hover:bg-[var(--v-elevated)] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
              >
                <PrevIcon className="w-3.5 h-3.5 text-[var(--v-gold)]" />
                <span>{t.prevBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => goToIndex(currentIndex + 1)}
                disabled={currentIndex === milestones.length - 1}
                aria-label={t.nextBtn}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-[var(--v-accent)] text-[var(--v-accent-ink)] hover:bg-[var(--v-accent-hover)] disabled:opacity-40 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
              >
                <span>{t.nextBtn}</span>
                <NextIcon className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <nav aria-label="Student journey milestones" className="relative pt-8 pb-2">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-[50px] left-[12.5%] right-[12.5%] h-[2px] bg-[var(--v-border)] rounded-full overflow-hidden"
            >
              <motion.div
                className={`h-full w-full ${
                  isRtl ? 'origin-right' : 'origin-left'
                }`}
                style={{
                  background: 'linear-gradient(to right, var(--v-accent), var(--v-teal))',
                }}
                initial={false}
                animate={{ scaleX: railFillRatio }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 md:gap-4 relative">
              {milestones.map((milestone, idx) => {
                const isCompleted = idx < currentIndex;
                const isActive = idx === currentIndex;

                return (
                  <li key={milestone.id} className="relative">
                    <button
                      type="button"
                      onClick={() => setActiveId(milestone.id)}
                      aria-current={isActive ? 'step' : undefined}
                      className="group w-full text-start md:text-center flex md:flex-col items-start md:items-center gap-3.5 md:gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--v-accent)] rounded-md"
                    >
                      <motion.span
                        animate={{ scale: isActive ? 1.08 : 1 }}
                        transition={{ duration: 0.2 }}
                        className={`relative z-10 w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums shrink-0 transition-colors duration-200 ${
                          isActive
                            ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] ring-4 ring-[var(--v-teal)]/20'
                            : isCompleted
                              ? 'bg-[var(--v-elevated)] text-[var(--v-teal)] border border-[var(--v-teal)]'
                              : 'bg-[var(--v-bg)] text-[var(--v-muted)] border border-[var(--v-border-strong)] group-hover:border-[var(--v-accent)]'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-4 h-4 text-[var(--v-teal)]" strokeWidth={2.4} />
                        ) : (
                          milestone.step
                        )}
                      </motion.span>

                      <div className="min-w-0">
                        <span
                          className={`block font-display text-lg font-medium tracking-tight transition-colors ${
                            isActive
                              ? 'text-[var(--v-ink)]'
                              : isCompleted
                                ? 'text-[var(--v-teal)]'
                                : 'text-[var(--v-muted)] group-hover:text-[var(--v-ink)]'
                          }`}
                        >
                          {milestone.title}
                        </span>
                        <span className="block text-[11px] font-medium text-[var(--v-muted)]/80 mt-0.5">
                          {isCompleted
                            ? t.completed
                            : isActive
                              ? t.current
                              : milestone.duration}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        {/* Scroll-Triggered Vertical Timeline + Sticky Academic Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <LearningVerticalTimeline
              milestones={milestones}
              activeId={currentMilestone.id}
              currentIndex={currentIndex}
              isRtl={isRtl}
              labels={{
                completed: t.completed,
                current: t.current,
                upcoming: t.upcoming,
                deliverableLabel: t.deliverableLabel,
              }}
              onSelectMilestone={(id) => setActiveId(id)}
            />
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[var(--v-surface)] border border-[var(--v-border)] rounded-lg p-8">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--v-border-subtle)]">
              <span className="font-mono text-xs font-semibold text-[var(--v-gold)] tabular-nums">
                {currentMilestone.step} · {t.overviewSuffix}
              </span>
              <span className="text-xs text-[var(--v-muted)]">{currentMilestone.duration}</span>
            </div>

            <h3 className="font-display text-3xl font-medium text-[var(--v-ink)] tracking-tight mb-3">
              {currentMilestone.title}
            </h3>

            <p className="text-sm leading-[1.75] text-[var(--v-muted)] mb-6">
              {currentMilestone.summary}
            </p>

            <div className="mb-6">
              <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--v-teal)] mb-2.5">
                {t.checkpointsLabel}
              </span>
              <ul className="space-y-2">
                {currentMilestone.checkpoints.map((cp) => (
                  <li key={cp} className="flex items-start gap-2.5 text-xs text-[var(--v-ink)]/85">
                    <Check className="w-3.5 h-3.5 text-[var(--v-teal)] mt-0.5 shrink-0" />
                    <span>{cp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[var(--v-border-subtle)] mb-6">
              <span className="block text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--v-muted)] mb-1.5">
                {t.deliverableLabel}
              </span>
              <p className="text-sm font-medium text-[var(--v-ink)]">
                {currentMilestone.deliverable}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--v-border-subtle)]">
              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--v-muted)] mb-2 tabular-nums">
                <span>{t.completionLabel}</span>
                <span className="text-[var(--v-teal)]">{progressPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-[var(--v-bg)] rounded-full overflow-hidden">
                <motion.div
                  className={`h-full w-full ${
                    isRtl ? 'origin-right' : 'origin-left'
                  }`}
                  style={{
                    background: 'linear-gradient(to right, var(--v-accent), var(--v-teal))',
                  }}
                  initial={false}
                  animate={{ scaleX: progressRatio }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
