import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import type { JourneyMilestone } from '../data/translations';

interface LearningVerticalTimelineProps {
  milestones: JourneyMilestone[];
  activeId: JourneyMilestone['id'];
  currentIndex: number;
  isRtl: boolean;
  labels: {
    completed: string;
    current: string;
    upcoming: string;
    deliverableLabel: string;
  };
  onSelectMilestone: (id: JourneyMilestone['id']) => void;
}

export function LearningVerticalTimeline({
  milestones,
  activeId,
  currentIndex,
  isRtl,
  labels,
  onSelectMilestone,
}: LearningVerticalTimelineProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 58%'],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div ref={containerRef} className="relative py-2">
      {/* Continuous Background Hairline Spine */}
      <div
        aria-hidden="true"
        className="absolute top-6 bottom-6 start-[19px] w-[2px] bg-[var(--v-border)] rounded-full overflow-hidden"
      >
        {/* Scroll-Triggered Illuminated Gold Spine */}
        <motion.div
          className="w-full h-full origin-top"
          style={{
            scaleY: spineScaleY,
            background:
              'linear-gradient(to bottom, var(--v-gold), var(--v-teal) 70%, var(--v-gold))',
            boxShadow: '0 0 12px rgba(217, 178, 122, 0.35)',
          }}
        />
      </div>

      <ol className="space-y-6">
        {milestones.map((milestone, idx) => {
          const isActive = milestone.id === activeId;
          const isCompleted = idx < currentIndex;

          return (
            <motion.li
              key={milestone.id}
              initial={{ opacity: 0, x: isRtl ? -18 : 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative ps-14 sm:ps-16"
            >
              {/* Node on the Vertical Gold Spine */}
              <button
                type="button"
                onClick={() => onSelectMilestone(milestone.id)}
                aria-label={`${milestone.step} — ${milestone.title}`}
                aria-current={isActive ? 'step' : undefined}
                className={`absolute start-0 top-6 z-10 w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold tabular-nums transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)] ${
                  isActive
                    ? 'bg-[var(--v-accent)] text-[var(--v-accent-ink)] ring-4 ring-[var(--v-gold)]/25 shadow-[0_0_20px_rgba(217,178,122,0.35)]'
                    : isCompleted
                      ? 'bg-[var(--v-elevated)] text-[var(--v-teal)] border border-[var(--v-gold)] shadow-[0_0_12px_rgba(217,178,122,0.18)]'
                      : 'bg-[var(--v-bg)] text-[var(--v-muted)] border border-[var(--v-border-strong)] hover:border-[var(--v-gold)]'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 text-[var(--v-gold)]" strokeWidth={2.4} />
                ) : (
                  milestone.step
                )}
              </button>

              {/* Horizontal Gold-Line Connector Bridge */}
              <span
                aria-hidden="true"
                className={`hidden sm:block absolute start-10 top-[43px] w-6 h-[1px] transition-all duration-300 ${
                  isActive
                    ? 'bg-[var(--v-gold)] opacity-95 shadow-[0_0_8px_rgba(217,178,122,0.5)]'
                    : 'bg-[var(--v-border-strong)] opacity-60'
                }`}
              />

              {/* Interactive Timeline Milestone Card with Subtle Hover Glow */}
              <button
                type="button"
                onClick={() => onSelectMilestone(milestone.id)}
                className={`group relative w-full text-start rounded-lg border p-6 sm:p-7 overflow-hidden transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)] ${
                  isActive
                    ? 'bg-[var(--v-elevated)] border-[var(--v-gold)]/75 shadow-[0_12px_36px_-12px_rgba(217,178,122,0.22)]'
                    : 'bg-[var(--v-surface)] border-[var(--v-border)] hover:border-[var(--v-gold)]/65 hover:shadow-[0_10px_32px_-12px_rgba(217,178,122,0.18)]'
                }`}
              >
                {/* Subtle Editorial Hover & Active Glow */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  style={{
                    background: isRtl
                      ? 'radial-gradient(circle at 92% 28%, var(--v-glow), transparent 65%)'
                      : 'radial-gradient(circle at 8% 28%, var(--v-glow), transparent 65%)',
                  }}
                />

                {/* Top Accent Hairline Illumination */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 inset-x-0 h-[1px] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-80'
                  }`}
                  style={{
                    background:
                      'linear-gradient(to right, transparent, var(--v-gold), transparent)',
                  }}
                />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="font-mono font-medium tabular-nums text-[var(--v-gold)]">
                        {milestone.step}
                      </span>
                      <span aria-hidden="true" className="text-[var(--v-muted)]/40">
                        ·
                      </span>
                      <span className="text-[var(--v-muted)]">
                        {milestone.duration}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-medium tracking-wide uppercase ${
                        isActive
                          ? 'text-[var(--v-teal)]'
                          : isCompleted
                            ? 'text-[var(--v-gold)]'
                            : 'text-[var(--v-muted)]/70'
                      }`}
                    >
                      {isActive
                        ? labels.current
                        : isCompleted
                          ? labels.completed
                          : labels.upcoming}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-4 mb-2.5">
                    <h3 className="font-display text-2xl sm:text-[26px] font-medium text-[var(--v-ink)] tracking-tight leading-snug group-hover:text-[var(--v-teal)] transition-colors">
                      {milestone.title}
                    </h3>
                    <ArrowIcon
                      className={`w-4 h-4 mt-1.5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'text-[var(--v-gold)] opacity-100'
                          : 'text-[var(--v-muted)] opacity-45 group-hover:opacity-100 group-hover:text-[var(--v-gold)]'
                      } ${
                        isRtl
                          ? 'group-hover:-translate-x-1'
                          : 'group-hover:translate-x-1'
                      }`}
                    />
                  </div>

                  <p className="text-xs sm:text-[13px] leading-[1.7] text-[var(--v-muted)] mb-4">
                    {milestone.summary}
                  </p>

                  <div className="pt-3.5 border-t border-[var(--v-border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--v-muted)]/80">
                      {labels.deliverableLabel}
                    </span>
                    <span className="font-medium text-[var(--v-ink)]/90">
                      {milestone.deliverable}
                    </span>
                  </div>
                </div>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
