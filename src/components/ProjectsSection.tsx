import React, { lazy, Suspense, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, ExternalLink, FlaskConical, Search, X } from 'lucide-react';
import {
  ALL_PROJECT_DOMAINS,
  ALL_PROJECTS_COUNT,
  FEATURED_PROJECTS,
  filterProjectsCatalogue,
  ProjectSortOption,
} from '../lib/catalogueEngine';
import { buildStaticProjectUrl } from '../lib/routing';
import { getSafeExternalUrl } from '../lib/urlValidation';
import { ProjectDomain, ProjectSlug } from '../types/portfolio';
import { GithubIcon as Github } from './BrandIcons';
import { ErrorBoundary } from './ErrorBoundary';
import { EvidenceBadge } from './EvidenceBadge';

const InteractiveProjectLab = lazy(() =>
  import('./InteractiveProjectLab').then((module) => ({
    default: module.InteractiveProjectLab,
  }))
);

interface ProjectsSectionProps {
  selectedDomain: ProjectDomain | 'All';
  selectedTechTag: string | null;
  searchQuery: string;
  sortBy: ProjectSortOption;
  onSelectDomain: (domain: ProjectDomain | 'All') => void;
  onSelectTechTag: (tag: string | null) => void;
  onSearchChange: (query: string) => void;
  onSortChange: (sort: ProjectSortOption) => void;
  onClearFilters: () => void;
  onOpenCaseStudy: (slug: ProjectSlug) => void;
  reducedMotion: boolean;
}

const LabSkeleton: React.FC = () => (
  <div
    role="status"
    className="rounded-xl border border-border-glass bg-surface-elevated p-6 text-center text-xs text-text-muted"
  >
    Loading interactive demonstration...
  </div>
);

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  selectedDomain,
  selectedTechTag,
  searchQuery,
  sortBy,
  onSelectDomain,
  onSelectTechTag,
  onSearchChange,
  onSortChange,
  onClearFilters,
  onOpenCaseStudy,
  reducedMotion,
}) => {
  const [expandedInteractiveSlug, setExpandedInteractiveSlug] = useState<ProjectSlug | ''>('');

  const techTagSet = useMemo(
    () => (selectedTechTag ? new Set([selectedTechTag]) : undefined),
    [selectedTechTag]
  );

  const filteredAllProjects = useMemo(
    () =>
      filterProjectsCatalogue({
        selectedDomain,
        selectedTechTags: techTagSet,
        searchQuery,
        sortBy,
      }),
    [selectedDomain, techTagSet, searchQuery, sortBy]
  );

  const hasActiveFilters =
    selectedDomain !== 'All' || Boolean(selectedTechTag) || searchQuery.trim().length > 0;

  const handleTagClick = (tag: string) => {
    const next = selectedTechTag === tag ? null : tag;
    onSelectTechTag(next);
    if (next) {
      document.getElementById('catalogue')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      {/* Featured Projects */}
      <section
        id="projects"
        className="py-16 sm:py-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
              Featured Work
            </p>
            <h2
              id="projects-heading"
              tabIndex={-1}
              className="font-display text-3xl sm:text-4xl font-bold text-text-primary focus:outline-none"
            >
              Flagship Engineering Projects
            </h2>
          </div>
          <p className="text-sm text-text-muted max-w-md">
            Selected projects across AI, computer vision, data engineering, databases, and
            microservices — with explicit evidence labels and lazy-loaded sample-data demos.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {FEATURED_PROJECTS.map((project) => {
            const isLabOpen = expandedInteractiveSlug === project.slug;
            const hasLab = project.interactiveDemoType !== 'architecture-overview';
            const githubUrl = getSafeExternalUrl(project.links.github);
            const liveUrl = getSafeExternalUrl(project.links.liveDemo);

            return (
              <article key={project.slug} className="card-surface rounded-2xl p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                  <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-2.5 py-0.5 rounded-md bg-primary-container/10 border border-primary-container/30 text-primary-container text-xs font-medium">
                          {project.primaryDomain}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-surface-elevated border border-border-glass text-text-muted text-xs font-medium">
                          {project.statusBadge}
                        </span>
                        {project.featuredRank && (
                          <span className="text-xs font-mono text-text-muted">
                            #{project.featuredRank}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary">
                        <a
                          data-project-trigger={`featured-${project.slug}-title`}
                          href={buildStaticProjectUrl(project.slug)}
                          onClick={(e) => {
                            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            onOpenCaseStudy(project.slug);
                          }}
                          className="hover:text-primary-container transition-colors"
                        >
                          {project.title}
                        </a>
                      </h3>

                      <p className="text-sm text-text-muted mt-2.5 leading-relaxed">
                        {project.tagline}
                      </p>

                      {project.personalContribution && (
                        <p className="text-xs text-text-muted mt-2.5 leading-relaxed">
                          <strong className="text-text-primary">My contribution: </strong>
                          {project.personalContribution}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {project.tags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handleTagClick(tag)}
                            className={`px-2 py-0.5 rounded-md font-mono text-[11px] border transition-colors ${
                              selectedTechTag === tag
                                ? 'bg-primary-container text-on-accent border-primary-container'
                                : 'bg-surface-elevated text-text-muted border-border-glass hover:text-text-primary hover:border-primary-container/50'
                            }`}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <a
                        data-project-trigger={`featured-${project.slug}-cta`}
                        href={buildStaticProjectUrl(project.slug)}
                        onClick={(e) => {
                          if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                          e.preventDefault();
                          onOpenCaseStudy(project.slug);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-accent text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Read Case Study</span>
                      </a>

                      {hasLab && (
                        <button
                          type="button"
                          onClick={() => setExpandedInteractiveSlug(isLabOpen ? '' : project.slug)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-glass bg-surface-elevated text-text-primary hover:border-primary-container text-xs sm:text-sm font-medium transition-colors"
                        >
                          <FlaskConical className="w-4 h-4 text-primary-container" />
                          <span>{isLabOpen ? 'Hide Demo' : 'Interactive Demo'}</span>
                        </button>
                      )}

                      {githubUrl && (
                        <a
                          href={githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-glass text-text-muted hover:text-text-primary hover:border-primary-container text-xs font-medium transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}

                      {liveUrl && (
                        <a
                          href={liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-glass text-accent-secondary hover:border-accent-secondary text-xs font-medium transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Key facts & evidence labels */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-3">
                    <div className="grid grid-cols-2 gap-2.5">
                      {project.heroMetrics.slice(0, 4).map((metric) => {
                        const evidenceUrl = getSafeExternalUrl(metric.evidenceUrl);
                        return (
                          <div
                            key={metric.label}
                            className="rounded-xl bg-surface-elevated border border-border-glass p-3"
                          >
                            <div className="text-[11px] text-text-muted truncate">
                              {metric.label}
                            </div>
                            <div className="font-display text-base font-bold text-text-primary mt-0.5 truncate">
                              {metric.value}
                            </div>
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                              <EvidenceBadge status={metric.evidenceStatus} />
                              {evidenceUrl && (
                                <a
                                  href={evidenceUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] text-primary-container underline"
                                >
                                  Source
                                </a>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="rounded-xl bg-surface-elevated/60 border border-border-glass p-3.5 text-xs">
                      <div className="font-semibold text-text-primary mb-1">
                        {project.architecturePatternName}
                      </div>
                      <p className="text-text-muted leading-relaxed">
                        {project.architectureSummary}
                      </p>
                    </div>
                  </div>
                </div>

                {isLabOpen && (
                  <div className="mt-6 pt-6 border-t border-border-glass">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-primary-container">
                        Interactive Lab — {project.shortTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => setExpandedInteractiveSlug('')}
                        className="inline-flex items-center gap-1 text-xs text-text-muted hover:text-text-primary"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Close</span>
                      </button>
                    </div>
                    <ErrorBoundary
                      fallbackTitle="Interactive demo failed to load"
                      resetKey={project.slug}
                    >
                      <Suspense fallback={<LabSkeleton />}>
                        <InteractiveProjectLab
                          key={project.slug}
                          demoType={project.interactiveDemoType}
                          patternName={project.architecturePatternName}
                          summary={project.architectureSummary}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* URL-Synced Searchable All-Projects Catalogue */}
      <section
        id="catalogue"
        className="py-16 sm:py-20 bg-surface-elevated/35 border-t border-border-glass"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
                Project Archive
              </p>
              <h2
                id="catalogue-heading"
                tabIndex={-1}
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary focus:outline-none"
              >
                All Projects ({ALL_PROJECTS_COUNT})
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectDomain('All')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  selectedDomain === 'All'
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-card border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                All Projects ({ALL_PROJECTS_COUNT})
              </button>
              {ALL_PROJECT_DOMAINS.map((domain) => (
                <button
                  key={domain}
                  type="button"
                  onClick={() => onSelectDomain(domain)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    selectedDomain === domain
                      ? 'bg-primary-container text-on-accent border-primary-container'
                      : 'bg-surface-card border-border-glass text-text-muted hover:text-text-primary'
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                aria-label="Search projects"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by project name, technology, or domain..."
                className="w-full rounded-lg bg-surface-card border border-border-glass pl-9 pr-8 py-2.5 text-sm text-text-primary placeholder:text-text-muted/70 focus:border-primary-container outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3">
              <label className="text-xs text-text-muted flex items-center gap-2">
                <span>Sort by</span>
                <select
                  aria-label="Sort projects"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as ProjectSortOption)}
                  className="rounded-lg bg-surface-card border border-border-glass px-2.5 py-2 text-xs text-text-primary focus:border-primary-container outline-none"
                >
                  <option value="featured">Featured Relevance</option>
                  <option value="recent">Recently Updated</option>
                  <option value="domain">Domain</option>
                  <option value="maturity">Maturity</option>
                </select>
              </label>

              <span className="text-xs text-text-muted whitespace-nowrap" role="status">
                {filteredAllProjects.length} shown
              </span>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {selectedDomain !== 'All' && (
                <button
                  type="button"
                  onClick={() => onSelectDomain('All')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-card border border-primary-container/40 text-xs text-text-primary"
                >
                  <span>Domain: {selectedDomain}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {selectedTechTag && (
                <button
                  type="button"
                  onClick={() => onSelectTechTag(null)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-card border border-primary-container/40 text-xs text-text-primary"
                >
                  <span>Tech: {selectedTechTag}</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-card border border-primary-container/40 text-xs text-text-primary"
                >
                  <span>Search: “{searchQuery.trim()}”</span>
                  <X className="w-3 h-3" />
                </button>
              )}
              <button
                type="button"
                onClick={onClearFilters}
                className="text-xs font-medium text-primary-container hover:underline px-2 py-1"
              >
                Clear all filters
              </button>
            </div>
          )}

          {filteredAllProjects.length === 0 ? (
            <div className="card-surface rounded-2xl py-14 px-6 text-center">
              <h3 className="font-display text-xl font-bold text-text-primary">
                No matching projects
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Try another keyword or clear your active filters to view all {ALL_PROJECTS_COUNT}{' '}
                projects.
              </p>
              <button
                type="button"
                onClick={onClearFilters}
                className="mt-5 px-4 py-2.5 rounded-lg bg-primary-container text-on-accent text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredAllProjects.map((project) => {
                const githubUrl = getSafeExternalUrl(project.links.github);
                const liveUrl = getSafeExternalUrl(project.links.liveDemo);
                const paperUrl = getSafeExternalUrl(project.links.paperUrl);

                return (
                  <article
                    key={project.slug}
                    className="card-surface rounded-xl p-5 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2.5">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-surface-elevated border border-border-glass text-primary-container">
                          {project.primaryDomain}
                        </span>
                        <span className="text-[11px] text-text-muted shrink-0">
                          {project.maturity}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold text-text-primary">
                        <a
                          data-project-trigger={`catalogue-${project.slug}-title`}
                          href={buildStaticProjectUrl(project.slug)}
                          onClick={(e) => {
                            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            onOpenCaseStudy(project.slug);
                          }}
                          className="hover:text-primary-container transition-colors"
                        >
                          {project.shortTitle}
                        </a>
                      </h3>

                      <p className="text-xs text-text-muted mt-1.5 leading-relaxed line-clamp-3">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 3).map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => handleTagClick(tag)}
                            className="px-2 py-0.5 rounded bg-surface-elevated text-text-muted hover:text-text-primary font-mono text-[11px]"
                          >
                            {tag}
                          </button>
                        ))}
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border-glass text-xs">
                        <a
                          data-project-trigger={`catalogue-${project.slug}-cta`}
                          href={buildStaticProjectUrl(project.slug)}
                          onClick={(e) => {
                            if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                            e.preventDefault();
                            onOpenCaseStudy(project.slug);
                          }}
                          className="inline-flex items-center gap-1 font-medium text-primary-container hover:underline"
                        >
                          <span>Case study</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>

                        <div className="flex items-center gap-3 text-text-muted">
                          {githubUrl && (
                            <a
                              href={githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.shortTitle} GitHub repository`}
                              className="hover:text-primary-container transition-colors"
                            >
                              <Github className="w-4 h-4" />
                            </a>
                          )}
                          {liveUrl && (
                            <a
                              href={liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.shortTitle} live demo`}
                              className="hover:text-primary-container transition-colors"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                          {paperUrl && (
                            <a
                              href={paperUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${project.shortTitle} published paper`}
                              className="hover:text-primary-container transition-colors"
                            >
                              <BookOpen className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
