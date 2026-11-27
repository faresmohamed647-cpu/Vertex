import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X, Clock, BookOpen, Award, Building2 } from 'lucide-react';
import {
  PROGRAMS,
  SCHOOLS,
  SPECIALTIES,
  type Program,
  type SchematicVariant,
  type School,
  type SchoolId,
} from '../data/academyData';
import { ResilientImage } from './ResilientImage';
import { useLanguage } from '../context/LanguageContext';
import { PROGRAMS_AR, SCHOOLS_AR, SPECIALTIES_AR, UI_COPY } from '../data/translations';

interface ProgramsSectionProps {
  selectedSpecialty: string | null;
  onClearSpecialty: () => void;
  onApplyProgram: (programTitle: string) => void;
}

function ClinicalSchematicPlate({
  variant,
  code,
}: {
  variant: SchematicVariant;
  code: string;
}) {
  return (
    <div className="relative w-full aspect-[4/3] bg-[var(--v-bg)] overflow-hidden flex items-center justify-center p-6">
      <svg viewBox="0 0 400 300" className="w-full h-full" aria-hidden="true">
        <defs>
          <pattern id={`grid-${variant}`} width="25" height="25" patternUnits="userSpaceOnUse">
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke="var(--v-grid-line)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill={`url(#grid-${variant})`} />

        {variant === 'critical-care' && (
          <g fill="none" strokeLinecap="round">
            <line x1="55" y1="150" x2="345" y2="150" stroke="var(--v-ink)" strokeOpacity="0.16" strokeWidth="1" />
            <path
              d="M 55 150 L 105 150 L 122 128 L 138 164 L 156 84 L 176 208 L 194 142 L 222 150 L 258 150 L 274 118 L 292 162 L 310 150 L 345 150"
              stroke="var(--v-teal)"
              strokeWidth="2.2"
            />
            <circle cx="156" cy="84" r="5" fill="var(--v-gold)" />
            <circle cx="274" cy="118" r="4.5" fill="var(--v-ink)" />
            <rect x="65" y="65" width="72" height="24" rx="3" stroke="var(--v-gold)" strokeOpacity="0.45" strokeWidth="1" />
          </g>
        )}

        {variant === 'implantology' && (
          <g fill="none" strokeLinecap="round">
            <circle cx="200" cy="145" r="78" stroke="var(--v-gold)" strokeOpacity="0.34" strokeWidth="1" strokeDasharray="5 5" />
            <polygon points="200,56 260,185 140,185" stroke="var(--v-ink)" strokeOpacity="0.28" strokeWidth="1.2" />
            <line x1="200" y1="45" x2="200" y2="240" stroke="var(--v-teal)" strokeWidth="1.8" strokeDasharray="4 3" />
            <rect x="184" y="102" width="32" height="84" rx="4" stroke="var(--v-gold)" strokeWidth="1.8" />
            <line x1="184" y1="126" x2="216" y2="126" stroke="var(--v-gold)" strokeWidth="1.2" />
            <line x1="184" y1="146" x2="216" y2="146" stroke="var(--v-gold)" strokeWidth="1.2" />
            <line x1="184" y1="166" x2="216" y2="166" stroke="var(--v-gold)" strokeWidth="1.2" />
          </g>
        )}

        {variant === 'prosthodontics' && (
          <g fill="none" strokeLinecap="round">
            <path d="M 85 175 C 125 82, 275 82, 315 175" stroke="var(--v-gold)" strokeWidth="2" />
            <path d="M 105 185 C 145 112, 255 112, 295 185" stroke="var(--v-teal)" strokeWidth="1.6" strokeDasharray="4 4" />
            <line x1="70" y1="195" x2="330" y2="195" stroke="var(--v-ink)" strokeOpacity="0.22" strokeWidth="1" />
            {[125, 162, 200, 238, 275].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy={i === 2 ? 105 : i === 1 || i === 3 ? 116 : 142}
                r="4.5"
                fill={i === 2 ? 'var(--v-teal)' : 'var(--v-gold)'}
              />
            ))}
          </g>
        )}

        {variant === 'endodontics' && (
          <g fill="none" strokeLinecap="round">
            <circle cx="200" cy="145" r="76" stroke="var(--v-gold)" strokeOpacity="0.38" strokeWidth="1.3" />
            <circle cx="200" cy="145" r="42" stroke="var(--v-teal)" strokeWidth="1.6" />
            <line x1="112" y1="145" x2="288" y2="145" stroke="var(--v-ink)" strokeOpacity="0.25" strokeWidth="1" />
            <line x1="200" y1="57" x2="200" y2="233" stroke="var(--v-ink)" strokeOpacity="0.25" strokeWidth="1" />
            <circle cx="200" cy="145" r="8" fill="var(--v-gold)" />
          </g>
        )}

        {variant === 'pharmacogenomics' && (
          <g fill="none" strokeLinecap="round">
            <circle cx="200" cy="150" r="84" stroke="var(--v-gold)" strokeOpacity="0.32" strokeWidth="1" />
            <circle cx="200" cy="150" r="54" stroke="var(--v-ink)" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M 75 150 Q 137 92, 200 150 T 325 150" stroke="var(--v-gold)" strokeWidth="2" />
            <path d="M 75 150 Q 137 208, 200 150 T 325 150" stroke="var(--v-teal)" strokeWidth="1.5" opacity="0.75" />
            <circle cx="138" cy="121" r="4.5" fill="var(--v-gold)" />
            <circle cx="200" cy="150" r="5.5" fill="var(--v-ink)" />
            <circle cx="262" cy="179" r="4.5" fill="var(--v-teal)" />
          </g>
        )}

        {variant === 'stewardship' && (
          <g fill="none" strokeLinecap="round">
            <rect x="85" y="75" width="230" height="148" rx="6" stroke="var(--v-gold)" strokeOpacity="0.35" strokeWidth="1.1" />
            <path d="M 105 188 C 145 188, 158 96, 205 96 C 252 96, 265 188, 300 188" stroke="var(--v-teal)" strokeWidth="2.2" />
            <line x1="105" y1="144" x2="295" y2="144" stroke="var(--v-gold)" strokeDasharray="4 4" strokeWidth="1.2" />
            <circle cx="205" cy="96" r="5" fill="var(--v-gold)" />
          </g>
        )}

        {variant === 'physiotherapy' && (
          <g fill="none" strokeLinecap="round">
            <line x1="60" y1="220" x2="340" y2="220" stroke="var(--v-ink)" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="200" y1="50" x2="200" y2="245" stroke="var(--v-gold)" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M 110 205 L 185 135 L 250 155 L 295 85" stroke="var(--v-ink)" strokeWidth="2.2" />
            <path d="M 110 205 C 165 180, 210 190, 295 85" stroke="var(--v-teal)" strokeWidth="1.5" strokeDasharray="5 4" />
            <circle cx="185" cy="135" r="7" stroke="var(--v-gold)" strokeWidth="2" fill="var(--v-bg)" />
            <circle cx="250" cy="155" r="5" fill="var(--v-ink)" />
            <circle cx="295" cy="85" r="5" fill="var(--v-teal)" />
          </g>
        )}

        {variant === 'nursing' && (
          <g fill="none" strokeLinecap="round">
            <circle cx="200" cy="150" r="72" stroke="var(--v-teal)" strokeOpacity="0.45" strokeWidth="1.5" />
            <circle cx="200" cy="150" r="46" stroke="var(--v-gold)" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="3 3" />
            <path d="M 150 150 L 180 150 L 194 120 L 210 176 L 224 150 L 252 150" stroke="var(--v-gold)" strokeWidth="2" />
          </g>
        )}

        {variant === 'governance' && (
          <g fill="none">
            <rect x="75" y="70" width="250" height="160" rx="4" stroke="var(--v-gold)" strokeOpacity="0.32" strokeWidth="1" />
            <line x1="75" y1="115" x2="325" y2="115" stroke="var(--v-ink)" strokeOpacity="0.16" strokeWidth="1" />
            <line x1="75" y1="175" x2="325" y2="175" stroke="var(--v-ink)" strokeOpacity="0.16" strokeWidth="1" />
            <path d="M 95 205 L 145 190 L 195 162 L 245 148 L 305 104" stroke="var(--v-teal)" strokeWidth="2.2" />
            <rect x="95" y="88" width="60" height="10" fill="var(--v-ink)" fillOpacity="0.24" rx="1" />
            <rect x="255" y="88" width="48" height="10" fill="var(--v-gold)" fillOpacity="0.45" rx="1" />
            <circle cx="195" cy="162" r="4.5" fill="var(--v-ink)" />
            <circle cx="305" cy="104" r="5" fill="var(--v-gold)" />
          </g>
        )}
      </svg>

      <span className="absolute bottom-3.5 left-4 font-mono text-[11px] tracking-wider text-[var(--v-gold)]">
        {code} · COURSE PLATE
      </span>
    </div>
  );
}

export function ProgramsSection({
  selectedSpecialty,
  onClearSpecialty,
  onApplyProgram,
}: ProgramsSectionProps) {
  const { lang, isRtl } = useLanguage();
  const t = UI_COPY[lang].programs;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [activeSchoolId, setActiveSchoolId] = useState<SchoolId>(SCHOOLS[0].id);
  const [activeProgram, setActiveProgram] = useState<Program | null>(null);

  useEffect(() => {
    if (!selectedSpecialty) return;
    const matchedSchool = SCHOOLS.find((s) => s.specialtyIds.includes(selectedSpecialty));
    if (matchedSchool) {
      setActiveSchoolId(matchedSchool.id);
    }
  }, [selectedSpecialty]);

  const getLocalizedSchool = (school: School) => {
    if (lang === 'ar' && SCHOOLS_AR[school.id]) {
      return {
        ...school,
        ...SCHOOLS_AR[school.id],
      };
    }
    return school;
  };

  const getLocalizedProgram = (prog: Program) => {
    if (lang === 'ar' && PROGRAMS_AR[prog.id]) {
      return {
        ...prog,
        ...PROGRAMS_AR[prog.id],
      };
    }
    return prog;
  };

  const activeSpecialtyName = selectedSpecialty
    ? lang === 'ar' && SPECIALTIES_AR[selectedSpecialty]
      ? SPECIALTIES_AR[selectedSpecialty].name
      : SPECIALTIES.find((s) => s.id === selectedSpecialty)?.name
    : null;

  const currentSchool = SCHOOLS.find((s) => s.id === activeSchoolId) ?? SCHOOLS[0];
  const currentSchoolData = getLocalizedSchool(currentSchool);
  const schoolCourses = PROGRAMS.filter((prog) => prog.schoolId === currentSchool.id);
  const activeProgData = activeProgram ? getLocalizedProgram(activeProgram) : null;

  return (
    <section
      id="programs"
      className="bg-[var(--v-surface)] border-b border-[var(--v-border)] py-20 lg:py-28"
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[var(--v-gold)] mb-4">
              {t.kicker}
            </p>
            <h2 className="font-display text-4xl lg:text-[44px] font-medium tracking-[-0.02em] text-[var(--v-ink)] leading-[1.1]">
              {t.title}
            </h2>
          </div>

          <div className="max-w-md space-y-2">
            <p className="text-sm lg:text-[15px] text-[var(--v-muted)] leading-relaxed">
              {t.subtitle}
            </p>
            {activeSpecialtyName && (
              <div className="flex items-center gap-3 text-xs text-[var(--v-muted)]">
                <span>
                  {t.filteredBy}{' '}
                  <strong className="font-semibold text-[var(--v-ink)]">{activeSpecialtyName}</strong>
                </span>
                <button
                  type="button"
                  onClick={onClearSpecialty}
                  className="underline text-[var(--v-teal)] hover:text-[var(--v-accent)] font-medium whitespace-nowrap shrink-0"
                >
                  {t.resetFilter}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4 Interactive School Selector Cards */}
        <div
          role="tablist"
          aria-label="VERTEX Academic Schools"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
        >
          {SCHOOLS.map((school) => {
            const s = getLocalizedSchool(school);
            const isSelected = school.id === activeSchoolId;
            const courseCount = PROGRAMS.filter((p) => p.schoolId === school.id).length;

            return (
              <button
                key={school.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveSchoolId(school.id);
                  if (selectedSpecialty) onClearSpecialty();
                }}
                className={`group relative text-start p-6 rounded-lg border transition-all duration-200 flex flex-col justify-between overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)] ${
                  isSelected
                    ? 'bg-[var(--v-elevated)] border-[var(--v-gold)] shadow-[0_12px_32px_-12px_rgba(217,178,122,0.25)]'
                    : 'bg-[var(--v-bg)] border-[var(--v-border)] hover:border-[var(--v-teal)]/60 hover:bg-[var(--v-elevated)]/45'
                }`}
              >
                {/* Top active gold indicator bar */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] transition-opacity duration-200 ${
                    isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                  }`}
                  style={{
                    background: 'linear-gradient(to right, var(--v-gold), var(--v-teal))',
                  }}
                />

                <div>
                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <span className="font-mono text-xs tabular-nums text-[var(--v-gold)] font-medium">
                      {school.index} / {school.code}
                    </span>
                    <span className="font-mono text-[11px] tabular-nums text-[var(--v-teal)]">
                      {courseCount} {t.coursesUnit}
                    </span>
                  </div>

                  <h3 className="font-display text-xl lg:text-[22px] font-medium text-[var(--v-ink)] leading-[1.2] tracking-tight mb-2.5">
                    {s.shortTitle}
                  </h3>
                </div>

                <p className="text-xs leading-relaxed text-[var(--v-muted)] pt-3 border-t border-[var(--v-border-subtle)]">
                  {s.focus}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected School Overview Strip */}
        <div className="mb-8 bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg px-6 py-5 sm:px-8 sm:py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-3xl">
            <span className="w-10 h-10 rounded-md bg-[var(--v-elevated)] border border-[var(--v-border-strong)] flex items-center justify-center shrink-0 mt-0.5">
              <Building2 className="w-5 h-5 text-[var(--v-gold)]" strokeWidth={1.6} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs mb-1">
                <span className="font-mono uppercase tracking-wider text-[var(--v-gold)]">
                  {t.selectedSchoolLabel} · {currentSchool.code}
                </span>
                <span aria-hidden="true" className="text-[var(--v-muted)]/40">
                  ·
                </span>
                <span className="text-[var(--v-teal)] font-medium">
                  {currentSchoolData.deanTitle}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[var(--v-ink)] tracking-tight mb-1.5">
                {currentSchoolData.name}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--v-muted)] leading-relaxed">
                {currentSchoolData.summary}
              </p>
            </div>
          </div>

          <div className="shrink-0 font-mono text-xs text-[var(--v-muted)] lg:text-end tabular-nums">
            <span className="block text-[var(--v-teal)] font-semibold">
              0{schoolCourses.length} {t.coursesUnit}
            </span>
            <span>{t.showingCourses} {currentSchoolData.shortTitle}</span>
          </div>
        </div>

        {/* Courses belonging specifically to the selected school */}
        <motion.div
          key={currentSchool.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {schoolCourses.map((program) => {
            const p = getLocalizedProgram(program);
            return (
              <article
                key={program.id}
                className="group flex flex-col bg-[var(--v-bg)] border border-[var(--v-border)] rounded-lg overflow-hidden transition-colors duration-200 hover:border-[var(--v-teal)]/60"
              >
                <div className="overflow-hidden border-b border-[var(--v-border)]">
                  {program.image ? (
                    <ResilientImage
                      src={program.image}
                      alt={program.imageAlt || p.title}
                      className="w-full aspect-[4/3] object-cover brightness-95 contrast-105 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      fallbackLabel={program.code}
                    />
                  ) : (
                    <ClinicalSchematicPlate
                      variant={program.schematicVariant || 'pharmacogenomics'}
                      code={program.code}
                    />
                  )}
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--v-gold)] font-medium mb-3 tabular-nums">
                      <span className="font-mono">{program.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.level}</span>
                    </div>

                    <h3 className="font-display text-2xl font-medium text-[var(--v-ink)] leading-[1.18] tracking-tight mb-3">
                      {p.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[var(--v-muted)] mb-5">
                      {p.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[var(--v-border-subtle)] flex flex-col gap-4">
                    <div className="text-xs text-[var(--v-muted)] leading-relaxed">
                      <span className="block font-medium text-[var(--v-ink)]/90">{p.instructor}</span>
                      <span className="tabular-nums text-[var(--v-teal)]">{p.credits}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveProgram(program)}
                      className="inline-flex items-center justify-between w-full px-4 py-2.5 text-xs font-semibold tracking-wide text-[var(--v-ink)] bg-[var(--v-surface)] border border-[var(--v-border-strong)] hover:bg-[var(--v-accent)] hover:text-[var(--v-accent-ink)] hover:border-[var(--v-accent)] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
                    >
                      <span>{t.explore}</span>
                      <ArrowIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </div>

      {/* Course Syllabus Modal */}
      {activeProgram && activeProgData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          style={{ backgroundColor: 'var(--v-overlay)' }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="syllabus-modal-title"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-7 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 pb-6 border-b border-[var(--v-border)]">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--v-gold)] mb-2 tabular-nums">
                  <span className="font-mono">{activeProgram.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProgData.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeProgData.level}</span>
                </div>
                <h3
                  id="syllabus-modal-title"
                  className="font-display text-3xl font-medium text-[var(--v-ink)] tracking-tight"
                >
                  {activeProgData.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                aria-label="Close course syllabus"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[var(--v-muted)] hover:text-[var(--v-ink)] hover:bg-[var(--v-elevated)] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-5 border-b border-[var(--v-border)] text-xs text-[var(--v-muted)]">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[var(--v-teal)] shrink-0" />
                <span className="tabular-nums">{activeProgData.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-[var(--v-gold)] shrink-0" />
                <span className="tabular-nums">{activeProgData.credits}</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--v-teal)] shrink-0" />
                <span>{activeProgData.format}</span>
              </div>
            </div>

            <div className="py-6">
              <p className="text-sm leading-relaxed text-[var(--v-muted)] mb-6">
                {activeProgData.description} {t.ledBy}{' '}
                <span className="font-medium text-[var(--v-ink)]">{activeProgData.instructor}</span>.
              </p>

              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[var(--v-teal)] mb-4">
                {t.modulesTitle}
              </p>

              <div className="divide-y divide-[var(--v-border-subtle)] border-t border-b border-[var(--v-border-subtle)]">
                {activeProgram.modules.map((mod) => (
                  <div key={mod.week} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                    <span className="sm:col-span-3 font-mono text-xs text-[var(--v-gold)] tabular-nums">
                      {mod.week}
                    </span>
                    <div className="sm:col-span-9">
                      <p className="text-sm font-semibold text-[var(--v-ink)]">{mod.title}</p>
                      <p className="text-xs text-[var(--v-muted)] mt-0.5">{mod.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                className="px-5 py-2.5 text-xs font-medium text-[var(--v-ink)] border border-[var(--v-border-strong)] hover:bg-[var(--v-elevated)] rounded-md transition-colors"
              >
                {t.closeSyllabus}
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = activeProgData.title;
                  setActiveProgram(null);
                  onApplyProgram(title);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
              >
                <span>{t.applyProgram}</span>
                <ArrowIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
