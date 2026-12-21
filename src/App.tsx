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
  buildHomeUrl,
  buildStaticProjectUrl,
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
  return parsePortfolioRoute(window.location.hash, window.location.pathname, window.location.search);
}

export function App() {
  const [route, setRoute] = useState<PortfolioRoute>(readCurrentRoute);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [loadedProject, setLoadedProject] = useState<Project | null>(null);
  const [projectLoadError, setProjectLoadError] = useState<string | null>(null);
  const [projectLoadAttempt, setProjectLoadAttempt] = useState<number>(0);
  const [themeOverride, setThemeOverride] = useState<'light' | 'dark' | null>(readThemeOverride);
  const [motionOverride, setMotionOverride] = useState<'reduced' | 'normal' | null>(
    readMotionOverride
  );

  // Preserve last catalogue URL, scroll Y, and stable trigger key for clean return focus after remount
  const lastCatalogueHashRef = useRef<string>('#catalogue');
  const lastScrollYRef = useRef<number>(0);
  const lastProjectTriggerRef = useRef<string | null>(null);
  const pendingScrollTargetRef = useRef<string | null>(
    route.type === 'home' && route.section !== 'hero' ? route.section : null
  );
  const restoreScrollRef = useRef<number | null>(null);
  const restoreTriggerFocusRef = useRef<boolean>(false);

  const systemLight = useSystemPreference('(prefers-color-scheme: light)');
  const systemReducedMotion = useSystemPreference('(prefers-reduced-motion: reduce)');

  const resolvedTheme: 'dark' | 'light' = themeOverride ?? (systemLight ? 'light' : 'dark');
  const reducedMotion: boolean =
    motionOverride !== null ? motionOverride === 'reduced' : systemReducedMotion;

  const themePreference: ThemePreference = themeOverride ?? 'system';
  const motionPreference: MotionPreference = motionOverride ?? 'system';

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

  useEffect(() => {
    const syncRoute = () => {
      const next = parsePortfolioRoute(
        window.location.hash,
        window.location.pathname,
        window.location.search
      );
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

  const activeProjectSlug = route.type === 'project' ? route.project.slug : null;

  // Load full project details ONLY when slug changes (not on section anchor changes!)
  useEffect(() => {
    if (!activeProjectSlug) {
      setLoadedProject(null);
      setProjectLoadError(null);
      return;
    }

    let cancelled = false;
    setProjectLoadError(null);

    loadProjectDetails(activeProjectSlug)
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
  }, [activeProjectSlug, projectLoadAttempt]);

  // Restore scroll/focus or scroll to destination section after home view mounts
  useEffect(() => {
    if (route.type !== 'home') return;

    const frame = requestAnimationFrame(() => {
      if (restoreScrollRef.current !== null) {
        window.scrollTo({ top: restoreScrollRef.current, behavior: 'auto' });
        restoreScrollRef.current = null;
        pendingScrollTargetRef.current = null;
      } else {
        const targetId = pendingScrollTargetRef.current;
        if (targetId) {
          pendingScrollTargetRef.current = null;
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({
              behavior: reducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }
      }

      if (restoreTriggerFocusRef.current) {
        restoreTriggerFocusRef.current = false;
        const triggerKey = lastProjectTriggerRef.current;
        if (triggerKey) {
          const escaped =
            typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
              ? CSS.escape(triggerKey)
              : triggerKey.replace(/["\\]/g, '\\$&');
          const trigger = document.querySelector<HTMLElement>(
            `[data-project-trigger="${escaped}"]`
          );
          if (trigger) {
            trigger.focus({ preventScroll: true });
          }
          lastProjectTriggerRef.current = null;
        } else {
          // Direct shared-URL visit fallback: move focus to the catalogue/projects section heading
          const fallbackEl =
            document.getElementById('catalogue-heading') ||
            document.getElementById('projects-heading');
          fallbackEl?.focus({ preventScroll: true });
        }
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [route, reducedMotion]);

  useEffect(() => {
    if (route.type === 'project') {
      document.title = `${route.project.title} — Case Study | Anurag Podder`;
    } else if (route.type === 'not-found') {
      document.title = 'Project Not Found | Anurag Podder';
    } else {
      document.title = 'Anurag Podder | AI, Data Science & Software Engineering Portfolio';
    }
  }, [route]);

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
      const targetUrl = buildHomeUrl(hash);

      const alreadyInCatalogue = route.type === 'home' && route.section === 'catalogue';
      if (alreadyInCatalogue) {
        window.history.replaceState(window.history.state, '', targetUrl);
      } else {
        window.history.pushState(window.history.state, '', targetUrl);
      }
      pendingScrollTargetRef.current = null;
      setRoute(parsePortfolioRoute(hash, window.location.pathname, window.location.search));
    },
    [filters, route]
  );

  const handleOpenCaseStudy = useCallback(
    (slug: ProjectSlug) => {
      if (route.type === 'home') {
        lastScrollYRef.current = window.scrollY;
        const activeElement = document.activeElement as HTMLElement | null;
        lastProjectTriggerRef.current = activeElement?.dataset.projectTrigger ?? null;
        if (route.section === 'catalogue') {
          lastCatalogueHashRef.current = window.location.hash || '#catalogue';
        }
      }
      const url = buildStaticProjectUrl(slug);
      window.history.pushState(window.history.state, '', url);
      setRoute(parsePortfolioRoute('', new URL(url, window.location.origin).pathname, ''));
    },
    [route]
  );

  const handleNavigateCaseSection = useCallback((slug: ProjectSlug, sectionId: string) => {
    const url = buildStaticProjectUrl(slug, sectionId);
    window.history.replaceState(window.history.state, '', url);
    const parsed = new URL(url, window.location.origin);
    setRoute(parsePortfolioRoute('', parsed.pathname, parsed.search));
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const nextHash = `#${sectionId}`;
      const homeUrl = buildHomeUrl(nextHash);
      pendingScrollTargetRef.current = sectionId;
      window.history.pushState(window.history.state, '', homeUrl);
      setRoute(parsePortfolioRoute(nextHash, new URL(homeUrl, window.location.origin).pathname, ''));

      if (route.type === 'home') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          pendingScrollTargetRef.current = null;
        }
      }
    },
    [route.type, reducedMotion]
  );

  const handleCloseCaseStudy = useCallback(() => {
    const returnHash = lastCatalogueHashRef.current || '#projects';
    const homeUrl = buildHomeUrl(returnHash);
    restoreScrollRef.current = lastScrollYRef.current > 0 ? lastScrollYRef.current : null;
    restoreTriggerFocusRef.current = true;
    window.history.pushState(window.history.state, '', homeUrl);
    setRoute(
      parsePortfolioRoute(returnHash, new URL(homeUrl, window.location.origin).pathname, '')
    );
  }, []);

  const handleExploreProjects = useCallback(
    (domainFilter?: ProjectDomain) => {
      if (domainFilter) {
        const hash = buildCatalogueHref({ ...DEFAULT_CATALOGUE_FILTERS, domain: domainFilter });
        const homeUrl = buildHomeUrl(hash);
        lastCatalogueHashRef.current = hash;
        pendingScrollTargetRef.current = 'catalogue';
        window.history.pushState(window.history.state, '', homeUrl);
        setRoute(parsePortfolioRoute(hash, new URL(homeUrl, window.location.origin).pathname, ''));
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
        activeCaseStudySlug={activeProjectSlug}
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
            resetKey={`${route.project.slug}-${projectLoadAttempt}`}
            onReset={() => setProjectLoadAttempt((n) => n + 1)}
          >
            {projectLoadError ? (
              <div
                role="alert"
                className="card-surface rounded-2xl max-w-lg mx-auto my-20 p-8 text-center space-y-4"
              >
                <h1 className="font-display text-xl font-bold text-text-primary">
                  Failed to load case study
                </h1>
                <p className="text-xs text-text-muted">
                  {/chunk|loading|dynamically imported module|failed to fetch/i.test(
                    projectLoadError
                  )
                    ? 'Reload page to load the latest application version.'
                    : projectLoadError}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setProjectLoadAttempt((n) => n + 1)}
                    className="px-4 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold"
                  >
                    Retry
                  </button>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 rounded-lg border border-border-glass text-text-primary text-xs font-medium"
                  >
                    Reload page
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseCaseStudy}
                    className="px-4 py-2 rounded-lg border border-border-glass text-text-muted text-xs font-medium"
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
                  onNavigateSection={handleNavigateCaseSection}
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
