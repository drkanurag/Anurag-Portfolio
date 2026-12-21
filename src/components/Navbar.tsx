import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Menu,
  Monitor,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { STATIC_NAV_ROUTES } from '../lib/catalogueEngine';
import { ProjectSlug } from '../types/portfolio';

export type ThemePreference = 'system' | 'light' | 'dark';
export type MotionPreference = 'system' | 'reduced' | 'normal';

interface NavbarProps {
  activeSection: string;
  activeCaseStudySlug: ProjectSlug | null;
  onNavigateSection: (sectionId: string) => void;
  onCloseCaseStudy: () => void;
  onOpenCommandPalette: () => void;
  onOpenResumeModal: () => void;
  resolvedTheme: 'dark' | 'light';
  themePreference: ThemePreference;
  onChangeThemePreference: (pref: ThemePreference) => void;
  reducedMotion: boolean;
  motionPreference: MotionPreference;
  onChangeMotionPreference: (pref: MotionPreference) => void;
}

const NEXT_THEME: Record<ThemePreference, ThemePreference> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
};

const NEXT_MOTION: Record<MotionPreference, MotionPreference> = {
  system: 'reduced',
  reduced: 'normal',
  normal: 'system',
};

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  activeCaseStudySlug,
  onNavigateSection,
  onCloseCaseStudy,
  onOpenCommandPalette,
  onOpenResumeModal,
  resolvedTheme,
  themePreference,
  onChangeThemePreference,
  reducedMotion,
  motionPreference,
  onChangeMotionPreference,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const ThemeIcon =
    themePreference === 'system' ? Monitor : resolvedTheme === 'light' ? Sun : Moon;
  const MotionIcon = motionPreference === 'system' ? Monitor : reducedMotion ? Pause : Play;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] bg-surface-glass backdrop-blur-md border-b border-border-glass/80">
      <div className="flex h-full items-center justify-between gap-2 w-full max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Left: Brand & compact back button on case studies */}
        <div className="flex items-center gap-2 min-w-0 shrink-0">
          {activeCaseStudySlug ? (
            <button
              type="button"
              onClick={onCloseCaseStudy}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-surface-elevated border border-border-glass text-text-primary hover:border-primary-container hover:text-primary-container text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span className="sm:hidden">Back</span>
              <span className="hidden sm:inline">All Projects</span>
            </button>
          ) : null}

          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hero');
            }}
            className="flex items-center gap-2 shrink-0 text-text-primary hover:text-primary-container transition-colors"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-container text-on-accent font-display font-bold text-sm shrink-0">
              AP
            </span>
            <span
              className={`font-display font-bold text-sm sm:text-base tracking-tight whitespace-nowrap ${
                activeCaseStudySlug ? 'hidden md:inline' : 'inline'
              }`}
            >
              Anurag Podder
            </span>
          </a>
        </div>

        {/* Center: Desktop navigation (xl breakpoint prevents 1024px truncation) */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-6 shrink-0"
        >
          {STATIC_NAV_ROUTES.map((item) => {
            const isActive = !activeCaseStudySlug && activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`text-sm font-medium py-1 border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-primary-container border-primary-container'
                    : 'text-text-muted border-transparent hover:text-text-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Search portfolio"
            title="Search portfolio (Ctrl+K / Cmd+K)"
            className="inline-flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] px-2 sm:px-2.5 rounded-lg bg-surface-card border border-border-glass text-text-muted hover:text-text-primary hover:border-primary-container text-xs transition-colors"
          >
            <Search className="w-4 h-4 text-primary-container shrink-0" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden xl:inline px-1.5 py-0.5 rounded bg-surface-elevated text-[10px] font-mono text-text-muted border border-border-glass">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenResumeModal}
            className="hidden sm:inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container hover:text-primary-container text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-primary-container shrink-0" />
            <span>Résumé</span>
          </button>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden md:inline-flex items-center min-h-[40px] px-3.5 rounded-lg bg-primary-container text-on-accent text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Contact Me
          </a>

          {/* Cycle Theme Preference (System -> Light -> Dark) */}
          <button
            type="button"
            onClick={() => onChangeThemePreference(NEXT_THEME[themePreference])}
            aria-label={`Theme: ${themePreference}. Switch to ${NEXT_THEME[themePreference]}`}
            title={`Theme: ${themePreference} (${resolvedTheme} active) — click to switch`}
            className="inline-flex items-center justify-center gap-1 min-w-[40px] min-h-[40px] px-2 rounded-lg border border-border-glass bg-surface-card text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
          >
            <ThemeIcon className="w-4 h-4 text-primary-container shrink-0" />
            <span className="hidden 2xl:inline text-[11px] font-medium capitalize">
              {themePreference}
            </span>
          </button>

          {/* Cycle Motion Preference (System -> Reduced -> Normal) */}
          <button
            type="button"
            onClick={() => onChangeMotionPreference(NEXT_MOTION[motionPreference])}
            aria-label={`Motion: ${motionPreference}. Switch to ${NEXT_MOTION[motionPreference]}`}
            title={`Motion: ${motionPreference} (${reducedMotion ? 'reduced' : 'normal'} active) — click to switch`}
            className="hidden sm:inline-flex items-center justify-center gap-1 min-w-[40px] min-h-[40px] px-2 rounded-lg border border-border-glass bg-surface-card text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
          >
            <MotionIcon className="w-4 h-4 shrink-0" />
          </button>

          {/* Mobile / Tablet menu toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="xl:hidden inline-flex items-center justify-center min-w-[40px] min-h-[40px] rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="xl:hidden border-b border-border-glass bg-surface-card/98 backdrop-blur-xl px-4 py-4 shadow-card space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {STATIC_NAV_ROUTES.map((item) => {
              const isActive = !activeCaseStudySlug && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                    isActive
                      ? 'bg-primary-container/10 border-primary-container text-primary-container'
                      : 'border-border-glass bg-surface-elevated/50 text-text-primary hover:border-primary-container/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-border-glass bg-surface-elevated text-text-primary text-sm font-medium"
            >
              <FileText className="w-4 h-4 text-primary-container" />
              <span>Résumé</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-primary-container text-on-accent text-sm font-semibold"
            >
              Contact Me
            </a>
          </div>

          {/* Explicit 3-way Theme & Motion Controls */}
          <div className="pt-3 border-t border-border-glass grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="flex items-center justify-between gap-2 text-text-muted">
              <span>Theme</span>
              <select
                aria-label="Theme preference"
                value={themePreference}
                onChange={(e) => onChangeThemePreference(e.target.value as ThemePreference)}
                className="rounded-lg bg-surface-elevated border border-border-glass px-2.5 py-1.5 text-text-primary"
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>

            <label className="flex items-center justify-between gap-2 text-text-muted">
              <span>Motion</span>
              <select
                aria-label="Motion preference"
                value={motionPreference}
                onChange={(e) => onChangeMotionPreference(e.target.value as MotionPreference)}
                className="rounded-lg bg-surface-elevated border border-border-glass px-2.5 py-1.5 text-text-primary"
              >
                <option value="system">System</option>
                <option value="reduced">Reduced</option>
                <option value="normal">Normal</option>
              </select>
            </label>
          </div>
        </nav>
      )}
    </header>
  );
};
