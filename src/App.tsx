import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { ResumeModal } from './components/ResumeModal';
import { TechnicalExpertiseSection } from './components/TechnicalExpertiseSection';
import { STATIC_NAV_ROUTES } from './lib/catalogueEngine';
import { buildProjectHref, parsePortfolioRoute, PortfolioRoute } from './lib/routing';
import { ProjectDomain, ProjectSlug } from './types/portfolio';

const ProjectCaseStudyPage = lazy(() =>
  import('./components/ProjectCaseStudyPage').then((module) => ({
    default: module.ProjectCaseStudyPage,
  }))
);

function getInitialTheme(): 'dark' | 'light' {
  if (typeof window === 'undefined') return 'dark';
  const fromDom = document.documentElement.dataset.theme;
  if (fromDom === 'light' || fromDom === 'dark') return fromDom;
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  const fromDom = document.documentElement.dataset.motion;
  if (fromDom === 'reduced') return true;
  if (fromDom === 'normal') return false;
  try {
    const saved = localStorage.getItem('portfolio-motion');
    if (saved === 'reduced') return true;
    if (saved === 'normal') return false;
  } catch {
    /* storage unavailable */
  }
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function App() {
  const [route, setRoute] = useState<PortfolioRoute>(() =>
    parsePortfolioRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [selectedDomain, setSelectedDomain] = useState<ProjectDomain | 'All'>('All');
  const [selectedTechTag, setSelectedTechTag] = useState<string | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [reducedMotion, setReducedMotion] = useState<boolean>(getInitialReducedMotion);

  // Sync theme token attribute, meta theme-color, and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f8fafc' : '#060911');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* storage unavailable */
    }
  }, [theme]);

  // Sync global reduced-motion preference attribute and localStorage
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'normal';
    try {
      localStorage.setItem('portfolio-motion', reducedMotion ? 'reduced' : 'normal');
    } catch {
      /* storage unavailable */
    }
  }, [reducedMotion]);

  // Respond to system reduced-motion preference changes when user has not overridden
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq?.addEventListener) return;
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem('portfolio-motion')) {
          setReducedMotion(e.matches);
        }
      } catch {
        setReducedMotion(e.matches);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Single authoritative hash routing listener
  useEffect(() => {
    const handleHashChange = () => {
      const next = parsePortfolioRoute(window.location.hash);
      setRoute(next);
      if (next.type === 'home') {
        if (next.domain) setSelectedDomain(next.domain);
        if (next.tag !== undefined) setSelectedTechTag(next.tag);
        setPendingSection(next.section);
      } else {
        window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [reducedMotion]);

  // Scroll cleanly after destination section mounts (no arbitrary setTimeout timers)
  useEffect(() => {
    if (route.type !== 'home' || !pendingSection) return;
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(pendingSection);
      if (el) {
        el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
      setPendingSection(null);
    });
    return () => cancelAnimationFrame(frame);
  }, [route, pendingSection, reducedMotion]);

  // Dynamic document title based on active route
  useEffect(() => {
    if (route.type === 'project') {
      document.title = `${route.project.title} — Case Study | Anurag Podder`;
    } else if (route.type === 'not-found') {
      document.title = 'Project Not Found | Anurag Podder';
    } else {
      document.title = 'Anurag Podder | AI, Data Science & Software Engineering Portfolio';
    }
  }, [route]);

  // Single authoritative Ctrl+K / Cmd+K shortcut listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active section while on homepage
  useEffect(() => {
    if (route.type !== 'home') return;
    const sectionIds = STATIC_NAV_ROUTES.map((r) => r.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [route.type]);

  const handleOpenCaseStudy = useCallback(
    (slug: ProjectSlug) => {
      window.location.hash = buildProjectHref(slug);
    },
    []
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const nextHash = `#${sectionId}`;
      if (route.type === 'home') {
        if (window.location.hash !== nextHash) {
          history.replaceState(null, '', nextHash);
        }
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      } else {
        window.location.hash = nextHash;
      }
    },
    [route.type, reducedMotion]
  );

  const handleCloseCaseStudy = useCallback(() => {
    handleNavigateSection('projects');
  }, [handleNavigateSection]);

  const handleExploreProjects = useCallback(
    (domainFilter?: ProjectDomain) => {
      if (domainFilter) {
        setSelectedDomain(domainFilter);
        handleNavigateSection('catalogue');
        return;
      }
      handleNavigateSection('projects');
    },
    [handleNavigateSection]
  );

  const activeCaseStudySlug = route.type === 'project' ? route.project.slug : null;

  return (
    <div className="min-h-screen bg-surface-base text-text-primary antialiased selection:bg-primary-container selection:text-on-accent relative overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-container focus:text-on-accent focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        activeCaseStudySlug={activeCaseStudySlug}
        onNavigateSection={handleNavigateSection}
        onCloseCaseStudy={handleCloseCaseStudy}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((m) => !m)}
      />

      <main id="main-content">
        {route.type === 'project' ? (
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center text-sm text-text-muted">
                Loading case study...
              </div>
            }
          >
            <ProjectCaseStudyPage
              project={route.project}
              onClose={handleCloseCaseStudy}
              onSelectProject={handleOpenCaseStudy}
            />
          </Suspense>
        ) : route.type === 'not-found' ? (
          <NotFoundPage
            requestedSlug={route.requestedSlug}
            onGoHome={() => handleNavigateSection('hero')}
            onBrowseProjects={() => handleNavigateSection('catalogue')}
          />
        ) : (
          <>
            <HeroSection
              onExploreProjects={handleExploreProjects}
              onOpenCaseStudy={handleOpenCaseStudy}
              onOpenResumeModal={() => setResumeModalOpen(true)}
              reducedMotion={reducedMotion}
              theme={theme}
            />

            <ProjectsSection
              selectedDomain={selectedDomain}
              onSelectDomain={setSelectedDomain}
              selectedTechTag={selectedTechTag}
              onSelectTechTag={setSelectedTechTag}
              onOpenCaseStudy={handleOpenCaseStudy}
              reducedMotion={reducedMotion}
            />

            <TechnicalExpertiseSection onOpenCaseStudy={handleOpenCaseStudy} />

            <ExperienceSection />

            <ResearchSection onOpenCaseStudy={handleOpenCaseStudy} />

            <ContactSection onOpenResumeModal={() => setResumeModalOpen(true)} />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onSelectProject={handleOpenCaseStudy}
        onNavigateSection={handleNavigateSection}
        onOpenResume={() => setResumeModalOpen(true)}
      />

      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </div>
  );
}

export default App;
