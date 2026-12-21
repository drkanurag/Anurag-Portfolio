import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MotionPreference, Navbar, ThemePreference } from './components/Navbar';
import { NotFoundPage } from './components/NotFoundPage';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { ResumeModal } from './components/ResumeModal';
import { TechnicalExpertiseSection } from './components/TechnicalExpertiseSection';
import { useSystemPreference } from './hooks/useSystemPreference';
import { STATIC_NAV_ROUTES } from './lib/catalogueEngine';
import { loadProjectDetails } from './lib/projectLoader';
import {
  buildCatalogueHref,
  buildProjectHref,
  CatalogueFilters,
  DEFAULT_CATALOGUE_FILTERS,
  parsePortfolioRoute,
  PortfolioRoute,
} from './lib/routing';
import { Project, ProjectDomain, ProjectSlug } from './types/portfolio';

const ProjectCaseStudyPage = lazy(() =>
  import('./components/ProjectCaseStudyPage').then((module) => ({
    default: module.ProjectCaseStudyPage,
  }))
);

type ActiveModal = 'search' | 'resume' | null;

const THEME_OVERRIDE_KEY = 'portfolio-theme-override';
const MOTION_OVERRIDE_KEY = 'portfolio-motion-override';

function readThemeOverride(): 'light' | 'dark' | null {
  try {
    const saved = localStorage.getItem(THEME_OVERRIDE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    /* storage unavailable */
  }
  return null;
}

function readMotionOverride(): 'reduced' | 'normal' | null {
  try {
    const saved = localStorage.getItem(MOTION_OVERRIDE_KEY);
    if (saved === 'reduced' || saved === 'normal') return saved;
  } catch {
    /* storage unavailable */
  }
  return null;
}

function readCurrentRoute(): PortfolioRoute {
  if (typeof window === 'undefined') {
    return parsePortfolioRoute('');
  }
  return parsePortfolioRoute(window.location.hash, window.location.pathname);
}

export function App() {
  const [route, setRoute] = useState<PortfolioRoute>(readCurrentRoute);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [loadedProject, setLoadedProject] = useState<Project | null>(null);
  const [projectLoadError, setProjectLoadError] = useState<string | null>(null);
  const [themeOverride, setThemeOverride] = useState<'light' | 'dark' | null>(readThemeOverride);
  const [motionOverride, setMotionOverride] = useState<'reduced' | 'normal' | null>(
    readMotionOverride
  );

  // Preserve last catalogue URL and scroll Y when navigating into a case study
  const lastCatalogueHashRef = useRef<string>('#catalogue');
  const lastScrollYRef = useRef<number>(0);
  const pendingScrollTargetRef = useRef<string | null>(
    route.type === 'home' && route.section !== 'hero' ? route.section : null
  );
  const restoreScrollRef = useRef<number | null>(null);

  const systemLight = useSystemPreference('(prefers-color-scheme: light)');
  const systemReducedMotion = useSystemPreference('(prefers-reduced-motion: reduce)');

  const resolvedTheme: 'dark' | 'light' = themeOverride ?? (systemLight ? 'light' : 'dark');
  const reducedMotion: boolean =
    motionOverride !== null ? motionOverride === 'reduced' : systemReducedMotion;

  const themePreference: ThemePreference = themeOverride ?? 'system';
  const motionPreference: MotionPreference = motionOverride ?? 'system';

  // Persist ONLY explicit user overrides (never overwrite OS defaults silently)
  useEffect(() => {
    document.documentElement.dataset.theme = resolvedTheme;
    const meta = document.getElementById('meta-theme-color');
    if (meta) {
      meta.setAttribute('content', resolvedTheme === 'light' ? '#f8fafc' : '#060911');
    }
    try {
      if (themeOverride === null) {
        localStorage.removeItem(THEME_OVERRIDE_KEY);
      } else {
        localStorage.setItem(THEME_OVERRIDE_KEY, themeOverride);
      }
    } catch {
      /* storage unavailable */
    }
  }, [resolvedTheme, themeOverride]);

  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion ? 'reduced' : 'normal';
    try {
      if (motionOverride === null) {
        localStorage.removeItem(MOTION_OVERRIDE_KEY);
      } else {
        localStorage.setItem(MOTION_OVERRIDE_KEY, motionOverride);
      }
    } catch {
      /* storage unavailable */
    }
  }, [reducedMotion, motionOverride]);

  // Synchronize route on browser back/forward and hash changes
  useEffect(() => {
    const syncRoute = () => {
      const next = parsePortfolioRoute(window.location.hash, window.location.pathname);
      setRoute(next);
      if (next.type === 'home') {
        if (next.section === 'catalogue') {
          lastCatalogueHashRef.current = window.location.hash || '#catalogue';
        }
        if (restoreScrollRef.current === null) {
          pendingScrollTargetRef.current = next.section;
        }
      }
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  // Load full project details lazily whenever a case-study route is active
  useEffect(() => {
    if (route.type !== 'project') {
      setLoadedProject(null);
      setProjectLoadError(null);
      return;
    }

    let cancelled = false;
    setProjectLoadError(null);

    loadProjectDetails(route.project.slug)
      .then((proj) => {
        if (!cancelled) {
          setLoadedProject(proj);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setProjectLoadError(
            err instanceof Error ? err.message : 'Unable to load case study details.'
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [route]);

  // Scroll to destination section or restore saved scroll position after home view mounts
  useEffect(() => {
    if (route.type !== 'home') return;

    const frame = requestAnimationFrame(() => {
      if (restoreScrollRef.current !== null) {
        window.scrollTo({ top: restoreScrollRef.current, behavior: 'auto' });
        restoreScrollRef.current = null;
        pendingScrollTargetRef.current = null;
        return;
      }

      const targetId = pendingScrollTargetRef.current;
      if (!targetId) return;
      pendingScrollTargetRef.current = null;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [route, reducedMotion]);

  // Dynamic document title
  useEffect(() => {
    if (route.type === 'project') {
      document.title = `${route.project.title} — Case Study | Anurag Podder`;
    } else if (route.type === 'not-found') {
      document.title = 'Project Not Found | Anurag Podder';
    } else {
      document.title = 'Anurag Podder | AI, Data Science & Software Engineering Portfolio';
    }
  }, [route]);

  // Single global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveModal((current) => (current === 'search' ? null : 'search'));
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

  // Authoritative URL-derived catalogue filters
  const filters = useMemo<CatalogueFilters>(
    () =>
      route.type === 'home' && route.section === 'catalogue'
        ? {
            domain: route.domain ?? 'All',
            tag: route.tag ?? null,
            query: route.query ?? '',
            sort: route.sort ?? 'featured',
          }
        : DEFAULT_CATALOGUE_FILTERS,
    [route]
  );

  const updateCatalogueFilters = useCallback(
    (changes: Partial<CatalogueFilters>) => {
      const next: CatalogueFilters = {
        ...filters,
        ...changes,
      };
      const hash = buildCatalogueHref(next);
      lastCatalogueHashRef.current = hash;

      const alreadyInCatalogue = route.type === 'home' && route.section === 'catalogue';
      if (alreadyInCatalogue) {
        window.history.replaceState(window.history.state, '', hash);
      } else {
        window.history.pushState(window.history.state, '', hash);
      }
      // Never scroll on filter/search updates
      pendingScrollTargetRef.current = null;
      setRoute(parsePortfolioRoute(hash, window.location.pathname));
    },
    [filters, route]
  );

  const handleOpenCaseStudy = useCallback(
    (slug: ProjectSlug) => {
      if (route.type === 'home') {
        lastScrollYRef.current = window.scrollY;
        if (route.section === 'catalogue') {
          lastCatalogueHashRef.current = window.location.hash || '#catalogue';
        }
      }
      const hash = buildProjectHref(slug);
      window.location.hash = hash;
    },
    [route]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const nextHash = `#${sectionId}`;
      pendingScrollTargetRef.current = sectionId;
      if (route.type === 'home') {
        if (window.location.hash !== nextHash) {
          window.history.pushState(window.history.state, '', nextHash);
        }
        setRoute(parsePortfolioRoute(nextHash, window.location.pathname));
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          pendingScrollTargetRef.current = null;
        }
      } else {
        window.location.hash = nextHash;
      }
    },
    [route.type, reducedMotion]
  );

  const handleCloseCaseStudy = useCallback(() => {
    const returnHash = lastCatalogueHashRef.current || '#projects';
    restoreScrollRef.current = lastScrollYRef.current || null;
    window.location.hash = returnHash;
  }, []);

  const handleExploreProjects = useCallback(
    (domainFilter?: ProjectDomain) => {
      if (domainFilter) {
        const hash = buildCatalogueHref({ ...DEFAULT_CATALOGUE_FILTERS, domain: domainFilter });
        lastCatalogueHashRef.current = hash;
        pendingScrollTargetRef.current = 'catalogue';
        window.history.pushState(window.history.state, '', hash);
        setRoute(parsePortfolioRoute(hash, window.location.pathname));
        return;
      }
      handleNavigateSection('projects');
    },
    [handleNavigateSection]
  );

  const handleChangeThemePreference = useCallback((pref: ThemePreference) => {
    setThemeOverride(pref === 'system' ? null : pref);
  }, []);

  const handleChangeMotionPreference = useCallback((pref: MotionPreference) => {
    setMotionOverride(pref === 'system' ? null : pref);
  }, []);

  const activeCaseStudySlug = route.type === 'project' ? route.project.slug : null;

  return (
    <div className="min-h-screen bg-surface-base text-text-primary antialiased selection:bg-primary-container selection:text-on-accent relative overflow-x-hidden">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById('main-content');
          if (main) {
            main.focus({ preventScroll: true });
            main.scrollIntoView({
              behavior: reducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-primary-container focus:text-on-accent focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        activeCaseStudySlug={activeCaseStudySlug}
        onNavigateSection={handleNavigateSection}
        onCloseCaseStudy={handleCloseCaseStudy}
        onOpenCommandPalette={() => setActiveModal('search')}
        onOpenResumeModal={() => setActiveModal('resume')}
        resolvedTheme={resolvedTheme}
        themePreference={themePreference}
        onChangeThemePreference={handleChangeThemePreference}
        reducedMotion={reducedMotion}
        motionPreference={motionPreference}
        onChangeMotionPreference={handleChangeMotionPreference}
      />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {route.type === 'project' ? (
          <ErrorBoundary
            fallbackTitle="Unable to load case study"
            resetKey={route.project.slug}
            onReset={() => {
              setProjectLoadError(null);
              loadProjectDetails(route.project.slug)
                .then(setLoadedProject)
                .catch((err: unknown) =>
                  setProjectLoadError(err instanceof Error ? err.message : 'Load failed')
                );
            }}
          >
            {projectLoadError ? (
              <div role="alert" className="card-surface rounded-2xl max-w-lg mx-auto my-20 p-8 text-center space-y-4">
                <h1 className="font-display text-xl font-bold text-text-primary">
                  Failed to load case study
                </h1>
                <p className="text-xs text-text-muted">{projectLoadError}</p>
                <div className="flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold"
                  >
                    Reload page
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseCaseStudy}
                    className="px-4 py-2 rounded-lg border border-border-glass text-text-primary text-xs font-medium"
                  >
                    Back to Projects
                  </button>
                </div>
              </div>
            ) : !loadedProject || loadedProject.slug !== route.project.slug ? (
              <div
                role="status"
                className="min-h-[60vh] flex items-center justify-center text-sm text-text-muted"
              >
                Loading case study...
              </div>
            ) : (
              <Suspense
                fallback={
                  <div
                    role="status"
                    className="min-h-[60vh] flex items-center justify-center text-sm text-text-muted"
                  >
                    Loading case study...
                  </div>
                }
              >
                <ProjectCaseStudyPage
                  project={loadedProject}
                  section={route.section}
                  reducedMotion={reducedMotion}
                  onClose={handleCloseCaseStudy}
                  onSelectProject={handleOpenCaseStudy}
                />
              </Suspense>
            )}
          </ErrorBoundary>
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
              onOpenResumeModal={() => setActiveModal('resume')}
              reducedMotion={reducedMotion}
              theme={resolvedTheme}
            />

            <ProjectsSection
              selectedDomain={filters.domain}
              selectedTechTag={filters.tag}
              searchQuery={filters.query}
              sortBy={filters.sort}
              onSelectDomain={(domain) => updateCatalogueFilters({ domain })}
              onSelectTechTag={(tag) => updateCatalogueFilters({ tag })}
              onSearchChange={(query) => updateCatalogueFilters({ query })}
              onSortChange={(sort) => updateCatalogueFilters({ sort })}
              onClearFilters={() => updateCatalogueFilters(DEFAULT_CATALOGUE_FILTERS)}
              onOpenCaseStudy={handleOpenCaseStudy}
              reducedMotion={reducedMotion}
            />

            <TechnicalExpertiseSection onOpenCaseStudy={handleOpenCaseStudy} />

            <ExperienceSection />

            <ResearchSection onOpenCaseStudy={handleOpenCaseStudy} />

            <ContactSection onOpenResumeModal={() => setActiveModal('resume')} />
          </>
        )}
      </main>

      <Footer onNavigateSection={handleNavigateSection} />

      <CommandPalette
        isOpen={activeModal === 'search'}
        onClose={() => setActiveModal(null)}
        onSelectProject={handleOpenCaseStudy}
        onNavigateSection={handleNavigateSection}
        onOpenResume={() => setActiveModal('resume')}
      />

      <ResumeModal isOpen={activeModal === 'resume'} onClose={() => setActiveModal(null)} />
    </div>
  );
}

export default App;
