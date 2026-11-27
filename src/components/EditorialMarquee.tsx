import { useLanguage } from '../context/LanguageContext';

const MARQUEE_ITEMS_EN = [
  { text: 'MEDICAL EXCELLENCE', outlined: false },
  { text: 'CLINICAL EXPERTISE', outlined: true },
  { text: 'ADVANCED LEARNING', outlined: false },
  { text: 'SCIENTIFIC INNOVATION', outlined: true },
  { text: 'PROFESSIONAL GROWTH', outlined: false },
];

const MARQUEE_ITEMS_AR = [
  { text: 'التميز الطبي', outlined: false },
  { text: 'الخبرة السريرية', outlined: true },
  { text: 'التعليم المتقدم', outlined: false },
  { text: 'الابتكار العلمي', outlined: true },
  { text: 'النمو المهني', outlined: false },
];

export function EditorialMarquee() {
  const { lang } = useLanguage();
  const items = lang === 'ar' ? MARQUEE_ITEMS_AR : MARQUEE_ITEMS_EN;

  const renderSequence = (seqKey: string, ariaHidden?: boolean) => (
    <div key={seqKey} aria-hidden={ariaHidden} className="flex items-center shrink-0">
      {items.map((item, idx) => (
        <div
          key={`${seqKey}-${idx}`}
          className="flex items-center shrink-0 px-7 sm:px-10 lg:px-14"
        >
          <span
            className={`font-display uppercase tracking-[0.14em] font-medium leading-none whitespace-nowrap select-none text-2xl sm:text-3xl lg:text-[42px] ${
              item.outlined ? 'vertex-text-outline' : 'text-[var(--v-marquee-solid)]'
            }`}
          >
            {item.text}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="VERTEX institutional principles marquee"
      dir="ltr"
      className="vertex-marquee-wrapper relative w-full overflow-hidden bg-[var(--v-marquee-bg)] border-y border-[var(--v-border)] py-6 sm:py-7 lg:py-8"
    >
      <div className="vertex-marquee-track">
        {renderSequence('seq-a')}
        {renderSequence('seq-b', true)}
      </div>
    </section>
  );
}
