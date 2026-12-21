import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  FileText,
  Menu,
  Moon,
  Pause,
  Play,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { STATIC_NAV_ROUTES } from '../lib/catalogueEngine';
import { ProjectSlug } from '../types/portfolio';

interface NavbarProps {
  activeSection: string;
  activeCaseStudySlug: ProjectSlug | null;
  onNavigateSection: (sectionId: string) => void;
  onCloseCaseStudy: () => void;
  onOpenCommandPalette: () => void;
  onOpenResumeModal: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  activeCaseStudySlug,
  onNavigateSection,
  onCloseCaseStudy,
  onOpenCommandPalette,
  onOpenResumeModal,
  theme,
  onToggleTheme,
  reducedMotion,
  onToggleReducedMotion,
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 md:h-[72px] bg-surface-glass backdrop-blur-md border-b border-border-glass/80">
      <div className="flex h-full items-center justify-between gap-2 w-full max-w-[1320px] mx-auto px-3 sm:px-6 lg:px-8">
        {/* Left: Compact brand & optional back button */}
        <div className="flex items-center gap-2 min-w-0 shrink">
          {activeCaseStudySlug ? (
            <button
              type="button"
              onClick={onCloseCaseStudy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-elevated border border-border-glass text-text-primary hover:border-primary-container hover:text-primary-container text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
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
            className="flex items-center gap-2 min-w-0 text-text-primary hover:text-primary-container transition-colors"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary-container text-on-accent font-display font-bold text-sm shrink-0">
              AP
            </span>
            <span
              className={`font-display font-bold text-sm sm:text-base tracking-tight truncate ${
                activeCaseStudySlug ? 'hidden sm:inline' : 'inline'
              }`}
            >
              Anurag Podder
            </span>
          </a>
        </div>

        {/* Center: Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 shrink-0"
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
                className={`text-sm font-medium py-1 border-b-2 transition-colors ${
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
          {/* Search / Command palette */}
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Search portfolio"
            title="Search portfolio (Ctrl+K / Cmd+K)"
            className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg bg-surface-card border border-border-glass text-text-muted hover:text-text-primary hover:border-primary-container text-xs transition-colors"
          >
            <Search className="w-4 h-4 text-primary-container shrink-0" />
            <span className="hidden md:inline">Search</span>
            <kbd className="hidden xl:inline px-1.5 py-0.5 rounded bg-surface-elevated text-[10px] font-mono text-text-muted border border-border-glass">
              Ctrl K
            </kbd>
          </button>

          {/* Résumé button (desktop/tablet) */}
          <button
            type="button"
            onClick={onOpenResumeModal}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container hover:text-primary-container text-xs sm:text-sm font-medium transition-colors"
          >
            <FileText className="w-4 h-4 text-primary-container shrink-0" />
            <span>Résumé</span>
          </button>

          {/* Contact CTA (desktop) */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('contact');
            }}
            className="hidden md:inline-flex items-center px-3.5 py-1.5 rounded-lg bg-primary-container text-on-accent text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
          >
            Contact Me
          </a>

          {/* Motion preference toggle */}
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-label={reducedMotion ? 'Enable animations' : 'Reduce motion'}
            aria-pressed={reducedMotion}
            title={reducedMotion ? 'Animations paused (click to enable)' : 'Reduce motion'}
            className="hidden sm:inline-flex p-2 rounded-lg border border-border-glass bg-surface-card text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
          >
            {reducedMotion ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            aria-pressed={theme === 'light'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex p-2 rounded-lg border border-border-glass bg-surface-card text-text-muted hover:text-primary-container hover:border-primary-container transition-colors"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-primary-container" />
            ) : (
              <Moon className="w-4 h-4 text-primary-container" />
            )}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="lg:hidden inline-flex p-2 rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container transition-colors"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Accessible mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-b border-border-glass bg-surface-card/98 backdrop-blur-xl px-4 py-4 shadow-card"
        >
          <div className="grid grid-cols-2 gap-2">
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

          <div className="mt-3 pt-3 border-t border-border-glass flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-border-glass bg-surface-elevated text-text-primary text-sm font-medium"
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
              className="flex-1 inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-primary-container text-on-accent text-sm font-semibold"
            >
              Contact Me
            </a>

            <button
              type="button"
              onClick={() => {
                onToggleReducedMotion();
              }}
              aria-pressed={reducedMotion}
              className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-border-glass text-text-muted text-xs font-medium"
            >
              {reducedMotion ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{reducedMotion ? 'Motion: Reduced (tap to enable)' : 'Motion: Normal (tap to reduce)'}</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
