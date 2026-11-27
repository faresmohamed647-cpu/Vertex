import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';

export function HeroLogoEmblem() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].heroEmblem;

  return (
    <div className="relative flex flex-col justify-between w-full h-full min-h-[420px] lg:min-h-[540px] bg-[var(--v-bg)] border border-[var(--v-border)] rounded-xl overflow-hidden">
      {/* Top Institutional Crest Header — unified same surface color */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--v-border-subtle)] bg-[var(--v-bg)]">
        <span className="text-xs font-medium tracking-[0.14em] uppercase text-[var(--v-muted)]">
          {t.headerLabel}
        </span>
        <span className="text-xs font-mono tabular-nums text-[var(--v-gold)]">
          {t.sealCode}
        </span>
      </div>

      {/* Centered Large Medallion & Architectural Orbital Rings */}
      <div className="relative flex-1 flex items-center justify-center p-8 sm:p-12">
        {/* Soft single-tone ambient halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, var(--v-glow) 0%, transparent 66%)',
          }}
        />

        <div className="relative w-full max-w-[350px] sm:max-w-[395px] aspect-square flex items-center justify-center">
          {/* Concentric Architectural Calibration SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 420 420"
            className="pointer-events-none absolute inset-0 w-full h-full"
          >
            {/* Outer Precision Ring with slow rotation */}
            <g className="anim-orbit-cw">
              <circle
                cx="210"
                cy="210"
                r="202"
                fill="none"
                stroke="var(--v-gold)"
                strokeWidth="0.75"
                strokeOpacity="0.3"
                strokeDasharray="3 7"
              />
              <circle cx="210" cy="8" r="2.2" fill="var(--v-gold)" fillOpacity="0.75" />
              <circle cx="412" cy="210" r="2.2" fill="var(--v-teal)" fillOpacity="0.75" />
              <circle cx="210" cy="412" r="2.2" fill="var(--v-gold)" fillOpacity="0.75" />
              <circle cx="8" cy="210" r="2.2" fill="var(--v-teal)" fillOpacity="0.75" />
            </g>

            {/* Counter-rotating Middle Hairline Ring */}
            <g className="anim-orbit-ccw">
              <circle
                cx="210"
                cy="210"
                r="186"
                fill="none"
                stroke="var(--v-teal)"
                strokeWidth="0.85"
                strokeOpacity="0.34"
                strokeDasharray="48 16 8 16"
              />
            </g>

            {/* Static Inner Bezel & Compass Hairlines */}
            <circle
              cx="210"
              cy="210"
              r="171"
              fill="none"
              stroke="var(--v-gold)"
              strokeWidth="1"
              strokeOpacity="0.45"
            />
            <line
              x1="210"
              y1="2"
              x2="210"
              y2="24"
              stroke="var(--v-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            <line
              x1="210"
              y1="396"
              x2="210"
              y2="418"
              stroke="var(--v-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            <line
              x1="2"
              y1="210"
              x2="24"
              y2="210"
              stroke="var(--v-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
            <line
              x1="396"
              y1="210"
              x2="418"
              y2="210"
              stroke="var(--v-gold)"
              strokeWidth="0.9"
              strokeOpacity="0.4"
            />
          </svg>

          {/* Large Circular Crest Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[76%] h-[76%] rounded-full overflow-hidden border border-[var(--v-gold)]/60 bg-[var(--v-bg)] shadow-[0_20px_54px_rgba(0,0,0,0.28)]"
          >
            <img
              src="/assets/aistudio/image_52174e93.png"
              alt="VERTEX International Academy official seal — Educate, Innovate, Excel"
              className="w-full h-full object-cover scale-[1.035] select-none"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Institutional Motto Bar — unified same surface color */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[var(--v-bg)] border-t border-[var(--v-border-subtle)]">
        <span className="font-display text-sm tracking-[0.08em] text-[var(--v-ink)]">
          {t.academyName}
        </span>
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--v-gold)]">
          {t.motto}
        </span>
      </div>
    </div>
  );
}
