import { motion } from 'motion/react';
import { ACADEMY_IMAGES } from '../data/academyData';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/translations';

export function AboutSection() {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].about;

  return (
    <section
      id="about"
      className="bg-[var(--v-surface)] border-b border-[var(--v-border)] py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-lg border border-[var(--v-border)] bg-[var(--v-bg)]">
              <ResilientImage
                src={ACADEMY_IMAGES.aboutArchitecture}
                alt="VERTEX international medical academy study pavilion with pale limestone and deep navy steel architecture"
                className="w-full aspect-[4/3] object-cover brightness-95 contrast-105"
                fallbackLabel="VERTEX Academic Pavilion"
              />
            </div>
            <p className="mt-3 text-xs text-[var(--v-muted)] italic">
              {t.caption}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {t.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.1] mb-6">
              {t.title}
            </h2>

            <p className="text-[15px] leading-[1.78] text-[var(--v-muted)] mb-5 max-w-2xl">
              {t.p1}
            </p>
            <p className="text-[15px] leading-[1.78] text-[var(--v-muted)] mb-10 max-w-2xl">
              {t.p2}
            </p>

            <div className="divide-y divide-[var(--v-border)] border-t border-b border-[var(--v-border)]">
              {t.principles.map((principle) => (
                <div key={principle.index} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                  <span className="sm:col-span-1 font-mono text-xs font-medium text-[var(--v-gold)] pt-1 tabular-nums">
                    {principle.index}
                  </span>
                  <div className="sm:col-span-11">
                    <h3 className="font-display text-2xl font-medium text-[var(--v-ink)] mb-1.5">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--v-muted)]">
                      {principle.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
