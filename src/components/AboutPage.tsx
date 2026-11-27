import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  Globe,
  Info,
  Shield,
  Users,
} from 'lucide-react';
import { AboutSection } from './AboutSection';
import { WhyVertexSection } from './WhyVertexSection';
import { InstructorsSection } from './InstructorsSection';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../context/LanguageContext';
import { useRouter } from '../context/RouterContext';
import { UI_COPY } from '../data/translations';
import { LEADERSHIP_PROFILES } from '../data/platformData';

interface AboutPageProps {
  onOpenApply: (programTitle?: string) => void;
}

export function AboutPage({ onOpenApply }: AboutPageProps) {
  const { lang, isRtl } = useLanguage();
  const { navigateTo } = useRouter();
  const ap = UI_COPY[lang].aboutPage;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const executiveTeam = LEADERSHIP_PROFILES.filter((p) => p.group === 'executive');
  const advisoryBoard = LEADERSHIP_PROFILES.filter((p) => p.group === 'advisory');
  const intlAdvisoryBoard = LEADERSHIP_PROFILES.filter(
    (p) => p.group === 'international-advisory'
  );

  const initialsOf = (name: string) => {
    const cleaned = name.replace(/[^A-Za-z\u0600-\u06FF\s]/g, '').trim();
    const parts = cleaned.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return (parts[0]?.slice(0, 2) || 'VX').toUpperCase();
  };

  return (
    <div className="bg-[var(--v-bg)]">
      {/* Page Header — What Are We / About Us */}
      <section className="border-b border-[var(--v-border)] py-16 lg:py-24 bg-[var(--v-bg)]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
            {lang === 'ar' ? 'من نحن · ما هي VERTEX؟' : 'What Are We · About VERTEX International Academy'}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.06] max-w-4xl mb-6">
            {ap.title}
          </h1>
          <p className="text-base lg:text-lg leading-[1.75] text-[var(--v-muted)] max-w-3xl mb-8">
            {ap.lead}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('courses', { coursesTab: 'schools' })}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
            >
              <span>{lang === 'ar' ? 'استكشف المدارس الأربع والدورات' : 'Explore Four Schools & Courses'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenApply()}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:border-[var(--v-accent)] hover:bg-[var(--v-surface)] rounded-md transition-colors"
            >
              {lang === 'ar' ? 'تقديم طلب التحاق' : 'Submit Admissions Inquiry'}
            </button>
          </div>
        </div>
      </section>

      {/* Academy Overview (Existing Architectural About Section) */}
      <AboutSection />

      {/* ================================================================= */}
      {/* LEADERSHIP TEAM, ADVISORY BOARD & INTERNATIONAL ADVISORY BOARD     */}
      {/* ================================================================= */}
      <section
        id="leadership-team"
        className="bg-[var(--v-bg)] border-b border-[var(--v-border)] py-20 lg:py-24"
      >
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 space-y-16">
          {/* Executive Leadership Team */}
          <div>
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-3">
                {lang === 'ar' ? 'القيادة التنفيذية والأكاديمية' : 'Institutional Governance · Leadership Team'}
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)] mb-3">
                {lang === 'ar'
                  ? 'رئيس مجلس الإدارة والرئيس التنفيذي'
                  : 'Chairman & Chief Executive Leadership'}
              </h2>
              <p className="text-sm leading-[1.75] text-[var(--v-muted)]">
                {lang === 'ar'
                  ? 'الهيكل القيادي المعتمد لأكاديمية VERTEX الدولية. السير الذاتية التفصيلية والصور الرسمية المتبقية تُحدّث فور اعتمادها من إدارة الأكاديمية.'
                  : 'Executive governance structure of VERTEX International Academy. Detailed biographies and official executive portraits are published strictly as confirmed by academy leadership.'}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {executiveTeam.map((leader) => (
                <article
                  key={leader.id}
                  className="bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-xl p-7 lg:p-8 flex flex-col justify-between space-y-5"
                >
                  <div>
                    <div className="flex items-start gap-5 mb-5">
                      <div className="w-20 h-20 rounded-xl overflow-hidden border border-[var(--v-gold)]/50 bg-[var(--v-bg)] shrink-0">
                        {leader.portraitUrl ? (
                          <ResilientImage
                            src={leader.portraitUrl}
                            alt={leader.fullName[lang]}
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-display text-2xl text-[var(--v-teal)]">
                            {initialsOf(leader.fullName.en)}
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-xs text-[var(--v-gold)] mb-1">
                          {leader.academicTitle[lang]}
                        </p>
                        <h3 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                          {leader.fullName[lang]}
                        </h3>
                        <p className="text-xs text-[var(--v-teal)] mt-1">
                          {leader.position[lang]}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-[1.8] text-[var(--v-muted)] mb-5">
                      {leader.biography[lang]}
                    </p>

                    <div className="pt-4 border-t border-[var(--v-border-subtle)] space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--v-gold)]">
                        {lang === 'ar' ? 'مجالات القيادة والخبرة' : 'Leadership & Governance Focus'}
                      </p>
                      <ul className="space-y-1.5">
                        {leader.expertise[lang].map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs text-[var(--v-ink)]/90">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--v-teal)] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <p className="text-[11px] text-[var(--v-muted)] pt-3 border-t border-[var(--v-border-subtle)] flex items-center gap-2">
                    <Info className="w-3.5 h-3.5 text-[var(--v-gold)] shrink-0" />
                    <span>{leader.statusNote[lang]}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Advisory Board & International Advisory Board */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Advisory Board */}
            <div className="bg-[var(--v-surface)] border border-[var(--v-border)] rounded-xl p-7 lg:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[var(--v-border-subtle)]">
                <Users className="w-5 h-5 text-[var(--v-gold)]" />
                <div>
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                    {lang === 'ar' ? 'المجلس الاستشاري (Advisory Board)' : 'Advisory Board'}
                  </h3>
                  <p className="text-xs text-[var(--v-muted)]">
                    {lang === 'ar'
                      ? 'خبراء المعايير الوطنية والإقليمية في التعليم الطبي والمخبري'
                      : 'Regional & domain advisors guiding clinical and laboratory standards'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {advisoryBoard.map((member) => (
                  <article
                    key={member.id}
                    className="p-5 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border-subtle)] space-y-2.5"
                  >
                    <p className="font-mono text-[11px] text-[var(--v-gold)]">
                      {member.academicTitle[lang]}
                    </p>
                    <h4 className="font-display text-xl font-medium text-[var(--v-ink)]">
                      {member.fullName[lang]}
                    </h4>
                    <p className="text-xs text-[var(--v-teal)]">{member.position[lang]}</p>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {member.biography[lang]}
                    </p>
                    <p className="text-[11px] text-[var(--v-ink)]/80 pt-1">
                      {member.expertise[lang].join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* International Advisory Board */}
            <div className="bg-[var(--v-surface)] border border-[var(--v-border)] rounded-xl p-7 lg:p-8 space-y-6">
              <div className="flex items-center gap-3 pb-4 border-b border-[var(--v-border-subtle)]">
                <Globe className="w-5 h-5 text-[var(--v-teal)]" />
                <div>
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                    {lang === 'ar'
                      ? 'المجلس الاستشاري الدولي (International Advisory Board)'
                      : 'International Advisory Board'}
                  </h3>
                  <p className="text-xs text-[var(--v-muted)]">
                    {lang === 'ar'
                      ? 'شخصيات أكاديمية دولية لمواءمة المناهج مع المعايير العالمية'
                      : 'Global scientific advisors supporting international curriculum benchmarks'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {intlAdvisoryBoard.map((member) => (
                  <article
                    key={member.id}
                    className="p-5 rounded-lg bg-[var(--v-bg)] border border-[var(--v-border-subtle)] space-y-2.5"
                  >
                    <p className="font-mono text-[11px] text-[var(--v-teal)]">
                      {member.academicTitle[lang]}
                    </p>
                    <h4 className="font-display text-xl font-medium text-[var(--v-ink)]">
                      {member.fullName[lang]}
                    </h4>
                    <p className="text-xs text-[var(--v-gold)]">{member.position[lang]}</p>
                    <p className="text-xs text-[var(--v-muted)] leading-relaxed">
                      {member.biography[lang]}
                    </p>
                    <p className="text-[11px] text-[var(--v-ink)]/80 pt-1">
                      {member.expertise[lang].join(' · ')}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Educational Philosophy & Expertise */}
      <section className="bg-[var(--v-surface)] border-b border-[var(--v-border)] py-20 lg:py-24">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-8">
              <span className="font-mono text-xs text-[var(--v-gold)] uppercase tracking-wider block mb-2">
                {lang === 'ar' ? '01 · من نحن والتاريخ الأكاديمي' : '01 · Identity & Academy Overview'}
              </span>
              <h2 className="font-display text-3xl font-medium text-[var(--v-ink)] mb-4">
                {ap.overviewHeading}
              </h2>
              <p className="text-sm leading-[1.8] text-[var(--v-muted)] mb-4">{ap.overviewP1}</p>
              <p className="text-sm leading-[1.8] text-[var(--v-muted)]">{ap.overviewP2}</p>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <div className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7">
                <div className="flex items-center gap-3 mb-3">
                  <Compass className="w-5 h-5 text-[var(--v-teal)]" />
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                    {ap.missionHeading}
                  </h3>
                </div>
                <p className="text-sm leading-[1.75] text-[var(--v-muted)]">{ap.missionBody}</p>
              </div>

              <div className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7">
                <div className="flex items-center gap-3 mb-3">
                  <Eye className="w-5 h-5 text-[var(--v-gold)]" />
                  <h3 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                    {ap.visionHeading}
                  </h3>
                </div>
                <p className="text-sm leading-[1.75] text-[var(--v-muted)]">{ap.visionBody}</p>
              </div>
            </div>
          </div>

          {/* Educational Philosophy */}
          <div>
            <h2 className="font-display text-3xl lg:text-4xl font-medium text-[var(--v-ink)] mb-8">
              {ap.philosophyHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ap.philosophyPoints.map((pt) => (
                <div
                  key={pt.index}
                  className="bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-7"
                >
                  <span className="font-mono text-xs text-[var(--v-gold)] block mb-3">
                    {pt.index}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[var(--v-ink)] mb-2">
                    {pt.title}
                  </h3>
                  <p className="text-sm leading-[1.75] text-[var(--v-muted)]">{pt.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Expertise & Flexible Certification Framework */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg p-8">
              <div className="flex items-center gap-3 mb-5">
                <Shield className="w-5 h-5 text-[var(--v-teal)]" />
                <h2 className="font-display text-2xl lg:text-3xl font-medium text-[var(--v-ink)]">
                  {ap.expertiseHeading}
                </h2>
              </div>
              <ul className="space-y-3.5">
                {ap.expertiseAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-sm text-[var(--v-ink)]/90">
                    <CheckCircle2 className="w-4 h-4 text-[var(--v-teal)] shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 bg-[var(--v-elevated)] border border-[var(--v-border-strong)] rounded-lg p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Award className="w-5 h-5 text-[var(--v-gold)]" />
                  <h2 className="font-display text-2xl font-medium text-[var(--v-ink)]">
                    {ap.certificationHeading}
                  </h2>
                </div>
                <p className="text-sm leading-[1.75] text-[var(--v-muted)] mb-6">
                  {ap.certificationBody}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigateTo('guidelines')}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--v-accent)] hover:text-[var(--v-teal)] transition-colors self-start"
              >
                <span>{lang === 'ar' ? 'اطلع على إرشادات الشهادات' : 'Review Certificate Guidelines'}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose VERTEX */}
      <WhyVertexSection />

      {/* Faculty Overview */}
      <InstructorsSection />
    </div>
  );
}
