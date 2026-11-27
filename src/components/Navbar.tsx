import { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useRouter } from '../context/RouterContext';
import { UI_COPY } from '../data/translations';
import type { PageId } from '../types/academy';

interface NavbarProps {
  onApplyClick: () => void;
}

export function Navbar({ onApplyClick }: NavbarProps) {
  const { lang, toggleLanguage } = useLanguage();
  const { isLight, toggleTheme } = useTheme();
  const { page, navigateTo } = useRouter();
  const t = UI_COPY[lang].nav;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'about', label: t.aboutUs },
    { id: 'courses', label: t.courses },
    { id: 'webinars', label: t.webinars },
    { id: 'guidelines', label: t.guidelines },
    { id: 'evaluation', label: t.evaluation },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (target: PageId) => {
    setMobileOpen(false);
    navigateTo(target, target === 'courses' ? { coursesTab: 'schools' } : undefined);
  };

  return (
    <header
      className="sticky top-0 z-40 w-full transition-colors duration-200 border-b border-[var(--v-border)]"
      style={{
        backgroundColor: scrolled ? 'var(--v-nav-bg)' : 'var(--v-bg)',
      }}
    >
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Emblem & Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-3 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--v-accent)]"
        >
          <span className="w-9 h-9 rounded-full overflow-hidden border border-[var(--v-gold)]/55 bg-[var(--v-bg)] shrink-0">
            <img
              src="/assets/aistudio/image_52174e93.png"
              alt="VERTEX International Academy Crest"
              className="w-full h-full object-cover scale-[1.05]"
            />
          </span>
          <span className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[var(--v-ink)] group-hover:text-[var(--v-teal)] transition-colors">
            VERTEX
          </span>
        </button>

        {/* Zone 2: Six Required Top-Level Pages */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs font-medium tracking-[0.06em]"
        >
          {navItems.map((item) => {
            const isActive = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--v-accent)] after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[var(--v-teal)] after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-[var(--v-ink)] font-semibold after:scale-x-100'
                    : 'text-[var(--v-muted)] hover:text-[var(--v-ink)] after:scale-x-0 hover:after:scale-x-100 after:origin-left'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Toggle + Language Switch + Apply Now */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? t.themeToDark : t.themeToLight}
            title={isLight ? t.themeToDark : t.themeToLight}
            className="inline-flex items-center justify-center w-9 h-9 text-[var(--v-gold-soft)] bg-[var(--v-bg)] hover:bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md transition-colors duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
          >
            {isLight ? (
              <Moon className="w-4 h-4 text-[var(--v-accent)]" />
            ) : (
              <Sun className="w-4 h-4 text-[var(--v-gold)]" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.langAria}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--v-gold-soft)] bg-[var(--v-bg)] hover:bg-[var(--v-surface)] border border-[var(--v-border-strong)] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--v-gold)]" />
            <span>{t.langSwitch}</span>
          </button>

          <button
            type="button"
            onClick={onApplyClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold tracking-[0.06em] text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
          >
            {t.applyNow}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[var(--v-ink)] rounded-md hover:bg-[var(--v-surface)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v-accent)]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--v-border)] bg-[var(--v-bg)] px-6 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`text-start py-2.5 px-2 text-sm font-medium border-b border-[var(--v-border-subtle)] transition-colors ${
                    isActive
                      ? 'text-[var(--v-teal)] font-semibold'
                      : 'text-[var(--v-muted)] hover:text-[var(--v-ink)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onApplyClick();
              }}
              className="mt-3 w-full py-3 px-4 text-sm font-semibold text-[var(--v-accent-ink)] bg-[var(--v-accent)] hover:bg-[var(--v-accent-hover)] rounded-md transition-colors"
            >
              {t.applyNow}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
