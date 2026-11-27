import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { EDITORIAL_SERVICES, UI_COPY, type EditorialServiceRow } from '../data/translations';

function ServiceVisualPreview({ type }: { type: EditorialServiceRow['visualType'] }) {
  return (
    <div className="relative aspect-square w-full max-w-[260px] mx-auto lg:mx-0 bg-[var(--v-surface)] border border-[var(--v-border)] group-hover:border-[var(--v-teal)]/60 rounded-lg overflow-hidden flex items-center justify-center p-6 transition-colors duration-300">
      <svg viewBox="0 0 220 220" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={`svc-grid-${type}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <path
              d="M 22 0 L 0 0 0 22"
              fill="none"
              stroke="var(--v-grid-line)"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="220" height="220" fill={`url(#svc-grid-${type})`} />

        {/* 01 — Medical Learning Calendar */}
        {type === 'calendar' && (
          <g fill="none">
            <rect
              x="34"
              y="40"
              width="152"
              height="140"
              rx="6"
              stroke="var(--v-gold)"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <line
              x1="34"
              y1="68"
              x2="186"
              y2="68"
              stroke="var(--v-gold)"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <circle cx="52" cy="54" r="3" fill="var(--v-gold)" />
            <circle cx="66" cy="54" r="3" fill="var(--v-teal)" fillOpacity="0.55" />
            <rect x="132" y="51" width="38" height="6" rx="2" fill="var(--v-teal)" fillOpacity="0.32" />

            {[0, 1, 2, 3].map((col) =>
              [0, 1, 2].map((row) => (
                <rect
                  key={`${col}-${row}`}
                  x={48 + col * 32}
                  y={84 + row * 30}
                  width="22"
                  height="18"
                  rx="2"
                  stroke="var(--v-muted)"
                  strokeOpacity="0.3"
                  strokeWidth="0.9"
                />
              ))
            )}

            <g className="anim-calendar-sweep">
              <rect
                x="48"
                y="84"
                width="22"
                height="18"
                rx="2"
                fill="var(--v-teal)"
                fillOpacity="0.22"
                stroke="var(--v-teal)"
                strokeWidth="1.4"
              />
              <circle cx="59" cy="93" r="2.5" fill="var(--v-gold)" />
            </g>
          </g>
        )}

        {/* 02 — Anatomical Orbital Rings */}
        {type === 'anatomical' && (
          <g fill="none">
            <circle
              cx="110"
              cy="110"
              r="76"
              stroke="var(--v-gold)"
              strokeOpacity="0.38"
              strokeWidth="1"
              strokeDasharray="4 4"
              className="anim-orbit-cw"
            />
            <circle
              cx="110"
              cy="110"
              r="54"
              stroke="var(--v-teal)"
              strokeOpacity="0.52"
              strokeWidth="1.1"
              className="anim-orbit-ccw"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="66"
              ry="26"
              transform="rotate(-24 110 110)"
              stroke="var(--v-gold)"
              strokeOpacity="0.4"
              strokeWidth="1"
            />
            <ellipse
              cx="110"
              cy="110"
              rx="66"
              ry="26"
              transform="rotate(24 110 110)"
              stroke="var(--v-muted)"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            <circle cx="110" cy="110" r="14" stroke="var(--v-gold)" strokeWidth="1.5" fill="var(--v-elevated)" />
            <circle cx="110" cy="110" r="4.5" fill="var(--v-teal)" />
            <circle cx="186" cy="110" r="3.5" fill="var(--v-gold)" className="anim-orbit-cw" />
          </g>
        )}

        {/* 03 — Instructor & Fellow Network */}
        {type === 'network' && (
          <g fill="none">
            <g className="anim-float-slow">
              <line x1="110" y1="54" x2="54" y2="112" stroke="var(--v-gold)" strokeOpacity="0.45" strokeWidth="1.1" />
              <line x1="110" y1="54" x2="166" y2="112" stroke="var(--v-gold)" strokeOpacity="0.45" strokeWidth="1.1" />
              <line x1="54" y1="112" x2="110" y2="166" stroke="var(--v-muted)" strokeOpacity="0.38" strokeWidth="1.1" />
              <line x1="166" y1="112" x2="110" y2="166" stroke="var(--v-muted)" strokeOpacity="0.38" strokeWidth="1.1" />
              <line x1="54" y1="112" x2="166" y2="112" stroke="var(--v-teal)" strokeOpacity="0.52" strokeWidth="1.2" strokeDasharray="3 3" />
              <line x1="110" y1="54" x2="110" y2="166" stroke="var(--v-gold)" strokeOpacity="0.32" strokeWidth="1" />

              <circle cx="110" cy="54" r="12" fill="var(--v-elevated)" stroke="var(--v-gold)" strokeWidth="1.5" />
              <circle cx="110" cy="54" r="4" fill="var(--v-teal)" />

              <circle cx="54" cy="112" r="9" fill="var(--v-surface)" stroke="var(--v-teal)" strokeWidth="1.2" />
              <circle cx="166" cy="112" r="9" fill="var(--v-surface)" stroke="var(--v-teal)" strokeWidth="1.2" />
              <circle cx="110" cy="166" r="10" fill="var(--v-elevated)" stroke="var(--v-gold)" strokeWidth="1.4" />
              <circle cx="110" cy="112" r="6" fill="var(--v-gold)" />
            </g>
          </g>
        )}

        {/* 04 — Upward Professional Development Pathway */}
        {type === 'pathway' && (
          <g fill="none">
            <line x1="40" y1="176" x2="180" y2="176" stroke="var(--v-gold)" strokeOpacity="0.34" strokeWidth="1" />
            <path
              d="M 48 164 L 88 134 L 122 142 L 172 62"
              stroke="var(--v-teal)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 48 172 L 96 154 L 136 156 L 172 96"
              stroke="var(--v-muted)"
              strokeOpacity="0.38"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle cx="88" cy="134" r="4" fill="var(--v-surface)" stroke="var(--v-gold)" strokeWidth="1.4" />
            <circle cx="122" cy="142" r="4" fill="var(--v-surface)" stroke="var(--v-gold)" strokeWidth="1.4" />
            <circle cx="172" cy="62" r="6" fill="var(--v-gold)" />

            <circle cx="72" cy="126" r="2.2" fill="var(--v-teal)" className="anim-rise-1" />
            <circle cx="112" cy="108" r="2.5" fill="var(--v-gold)" className="anim-rise-2" />
            <circle cx="150" cy="96" r="2.2" fill="var(--v-teal)" className="anim-rise-3" />
          </g>
        )}

        {/* 05 — Digital Learning Environment */}
        {type === 'studio' && (
          <g fill="none">
            <rect
              x="34"
              y="48"
              width="152"
              height="104"
              rx="6"
              stroke="var(--v-gold)"
              strokeOpacity="0.48"
              strokeWidth="1.2"
              fill="var(--v-bg)"
            />
            <line x1="34" y1="70" x2="186" y2="70" stroke="var(--v-gold)" strokeOpacity="0.25" strokeWidth="1" />
            <path
              d="M 48 118 Q 70 86, 94 114 T 142 104 T 172 112"
              stroke="var(--v-teal)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <g className="anim-float-slow">
              <rect
                x="114"
                y="128"
                width="62"
                height="42"
                rx="4"
                fill="var(--v-elevated)"
                stroke="var(--v-gold)"
                strokeWidth="1.1"
              />
              <line x1="124" y1="142" x2="164" y2="142" stroke="var(--v-teal)" strokeWidth="1.4" />
              <line x1="124" y1="154" x2="152" y2="154" stroke="var(--v-muted)" strokeOpacity="0.55" strokeWidth="1.2" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
}

export function EditorialServicesSection() {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const header = UI_COPY[lang].services;
  const rows = EDITORIAL_SERVICES[lang];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleRowAction = (href: string) => {
    if (href === '#programs') {
      navigateTo('courses', { coursesTab: 'schools' });
    } else if (href === '#specialties') {
      navigateTo('courses', { coursesTab: 'short-courses' });
    } else if (href === '#instructors') {
      navigateTo('about');
    } else if (href === '#resources') {
      navigateTo('guidelines');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="bg-[var(--v-bg)] border-b border-[var(--v-border)] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="max-w-2xl mb-14 lg:mb-16">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
            {header.kicker}
          </p>
          <h2 className="font-display text-4xl lg:text-[46px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.08]">
            {header.title}
          </h2>
        </div>

        <div className="divide-y divide-[var(--v-border)] border-t border-b border-[var(--v-border)]">
          {rows.map((row) => (
            <motion.article
              key={row.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="group py-12 lg:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className="md:col-span-4 lg:col-span-3">
                <ServiceVisualPreview type={row.visualType} />
              </div>

              <div className="md:col-span-8 lg:col-span-5">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs text-[var(--v-gold)] tabular-nums">
                    {row.number}
                  </span>
                  <span className="w-6 h-[1px] bg-[var(--v-gold)]/45" aria-hidden="true" />
                  <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[var(--v-muted)]">
                    {row.category}
                  </span>
                </div>

                <h3 className="font-display text-3xl lg:text-[36px] font-medium text-[var(--v-ink)] leading-[1.1] tracking-tight mb-2">
                  {row.title}
                </h3>

                <p className="font-display italic text-xl lg:text-2xl text-[var(--v-teal)] mb-4">
                  {row.subtitle}
                </p>

                <p className="text-sm lg:text-[15px] leading-[1.75] text-[var(--v-muted)] max-w-lg">
                  {row.description}
                </p>
              </div>

              <div className="md:col-span-12 lg:col-span-4 flex flex-col justify-between">
                <ul className="divide-y divide-[var(--v-border-subtle)] border-t border-b border-[var(--v-border-subtle)] mb-6">
                  {row.features.map((feat) => (
                    <li
                      key={feat}
                      className="py-3 text-xs lg:text-[13px] text-[var(--v-ink)]/85 leading-relaxed"
                    >
                      {feat}
                    </li>
                  ))}
                </ul>

                <div>
                  <button
                    type="button"
                    onClick={() => handleRowAction(row.href)}
                    className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.14em] uppercase text-[var(--v-accent)] hover:text-[var(--v-teal)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--v-accent)]"
                  >
                    <span>{row.ctaLabel}</span>
                    <ArrowIcon
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isRtl
                          ? 'group-hover:-translate-x-1.5'
                          : 'group-hover:translate-x-1.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
