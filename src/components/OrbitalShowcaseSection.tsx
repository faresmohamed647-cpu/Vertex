import { motion } from 'motion/react';
import { HeroMolecularScene } from './HeroMolecularScene';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';

export function OrbitalShowcaseSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].orbitalShowcase;

  return (
    <section
      id="scientific-centerpiece"
      className="bg-[var(--v-surface)] border-b border-[var(--v-border)] py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column — Scientific Context & Architecture Specs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between py-2"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
                {t.kicker}
              </p>
              <h2 className="font-display text-4xl lg:text-[42px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.12] mb-6">
                {t.title}
              </h2>
              <p className="text-[15px] leading-[1.78] text-[var(--v-muted)] mb-8">
                {t.description}
              </p>
            </div>

            <div className="divide-y divide-[var(--v-border)] border-t border-b border-[var(--v-border)]">
              {t.specs.map((spec) => (
                <div key={spec.code} className="py-4 flex items-start gap-4">
                  <span className="font-mono text-xs font-medium text-[var(--v-gold)] pt-1 tabular-nums shrink-0">
                    {spec.code}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-[var(--v-ink)] mb-1">
                      {spec.label}
                    </h3>
                    <p className="text-xs leading-relaxed text-[var(--v-muted)]">
                      {spec.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column — Interactive 3D Scientific Orbital Centerpiece */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex"
          >
            <HeroMolecularScene />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
