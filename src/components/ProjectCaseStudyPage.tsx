import React, { lazy, Suspense, useEffect, useRef } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { PROJECT_SUMMARIES } from '../data/projectSummaries';
import { buildProjectHref } from '../lib/routing';
import { getSafeExternalUrl } from '../lib/urlValidation';
import { Project, ProjectSlug } from '../types/portfolio';
import { GithubIcon as Github } from './BrandIcons';
import { CaseStudyEngineering } from './CaseStudyEngineering';
import { ErrorBoundary } from './ErrorBoundary';
import { EvidenceBadge } from './EvidenceBadge';

const InteractiveProjectLab = lazy(() =>
  import('./InteractiveProjectLab').then((module) => ({
    default: module.InteractiveProjectLab,
  }))
);

interface ProjectCaseStudyPageProps {
  project: Project;
  section?: string;
  reducedMotion: boolean;
  onClose: () => void;
  onSelectProject: (slug: ProjectSlug) => void;
}

const TOC_ITEMS = [
  { id: 'cs-summary', label: 'Summary' },
  { id: 'cs-demo', label: 'Interactive Demo' },
  { id: 'cs-problem', label: 'Problem & Solution' },
  { id: 'cs-architecture', label: 'Architecture' },
  { id: 'cs-decisions', label: 'Tech Decisions' },
  { id: 'cs-challenges', label: 'Challenges & Outcomes' },
  { id: 'cs-limitations', label: 'Limitations & Roadmap' },
];

export const ProjectCaseStudyPage: React.FC<ProjectCaseStudyPageProps> = ({
  project,
  section,
  reducedMotion,
  onClose,
  onSelectProject,
}) => {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const currentIndex = PROJECT_SUMMARIES.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIndex > 0
      ? PROJECT_SUMMARIES[currentIndex - 1]
      : PROJECT_SUMMARIES[PROJECT_SUMMARIES.length - 1];
  const nextProject =
    currentIndex < PROJECT_SUMMARIES.length - 1
      ? PROJECT_SUMMARIES[currentIndex + 1]
      : PROJECT_SUMMARIES[0];

  // Focus heading on new project load
  useEffect(() => {
    if (section) return;
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [project.slug, section]);

  // Route-preserving section scroll when ?section=... is specified
  useEffect(() => {
    if (!section) return;
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [project.slug, section, reducedMotion]);

  const handleTocClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    const nextHref = buildProjectHref(project.slug, sectionId);
    window.history.replaceState(window.history.state, '', nextHref);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const { caseStudy } = project;
  const liveUrl = getSafeExternalUrl(project.links.liveDemo);
  const secondaryUrl = getSafeExternalUrl(project.links.secondaryDemo);
  const paperUrl = getSafeExternalUrl(project.links.paperUrl);
  const paperPdfUrl = getSafeExternalUrl(project.links.paperPdfUrl);
  const githubUrl = getSafeExternalUrl(project.links.github);

  return (
    <div className="pb-20 min-h-screen bg-surface-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Breadcrumb & Prev/Next */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs text-text-muted min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-primary-container hover:underline shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Projects</span>
            </button>
            <span>/</span>
            <span className="text-text-primary font-medium truncate">{project.shortTitle}</span>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <a
              href={buildProjectHref(prevProject.slug)}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(prevProject.slug);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-surface-card border border-border-glass text-text-muted hover:text-text-primary hover:border-primary-container transition-colors truncate max-w-[140px] sm:max-w-none"
            >
              ← {prevProject.shortTitle}
            </a>
            <a
              href={buildProjectHref(nextProject.slug)}
              onClick={(e) => {
                e.preventDefault();
                onSelectProject(nextProject.slug);
              }}
              className="px-2.5 py-1.5 rounded-lg bg-surface-card border border-border-glass text-text-muted hover:text-text-primary hover:border-primary-container transition-colors truncate max-w-[140px] sm:max-w-none"
            >
              {nextProject.shortTitle} →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Desktop TOC */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <nav aria-label="Case study contents" className="card-surface rounded-2xl p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-3">
                On This Page
              </p>
              <ul className="space-y-1.5 text-xs">
                {TOC_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={buildProjectHref(project.slug, item.id)}
                      onClick={(e) => handleTocClick(e, item.id)}
                      aria-current={section === item.id ? 'location' : undefined}
                      className={`block py-1 px-2 rounded-md transition-colors ${
                        section === item.id
                          ? 'bg-primary-container/10 text-primary-container font-medium'
                          : 'text-text-muted hover:text-primary-container hover:bg-surface-elevated'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Case Study Content */}
          <div className="lg:col-span-9 space-y-8 min-w-0">
            {/* Mobile Compact TOC */}
            <nav
              aria-label="Case study sections"
              className="lg:hidden flex gap-2 overflow-x-auto pb-2"
            >
              {TOC_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={buildProjectHref(project.slug, item.id)}
                  onClick={(e) => handleTocClick(e, item.id)}
                  className="px-3 py-1.5 rounded-full bg-surface-card border border-border-glass text-xs text-text-muted whitespace-nowrap hover:text-primary-container"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Executive Summary */}
            <header id="cs-summary" className="card-surface rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {project.featuredRank && (
                  <span className="px-2.5 py-0.5 rounded-md bg-accent-secondary/15 border border-accent-secondary/35 text-xs font-mono font-semibold text-accent-secondary">
                    Flagship #{project.featuredRank}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-md bg-primary-container/10 border border-primary-container/30 text-xs font-medium text-primary-container">
                  {project.primaryDomain}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-surface-elevated border border-border-glass text-xs text-text-muted">
                  {project.statusBadge}
                </span>
              </div>

              <h1
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-3xl sm:text-4xl font-bold text-text-primary tracking-tight focus:outline-none"
              >
                {project.title}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-accent-secondary mt-2">
                {project.subtitle}
              </p>
              <p className="text-sm sm:text-base text-text-muted mt-4 leading-relaxed">
                {project.tagline}
              </p>

              {(caseStudy.personalContribution || project.personalContribution) && (
                <div className="mt-4 p-4 rounded-xl bg-surface-elevated border border-border-glass text-xs leading-relaxed">
                  <strong className="text-text-primary">My contribution: </strong>
                  <span className="text-text-muted">
                    {caseStudy.personalContribution || project.personalContribution}
                  </span>
                </div>
              )}

              {/* Evidence-Backed Metrics Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mt-6 pt-6 border-t border-border-glass">
                {project.heroMetrics.map((m) => {
                  const evidenceHref = getSafeExternalUrl(m.evidenceUrl);
                  return (
                    <div
                      key={m.label}
                      className="p-3.5 rounded-xl bg-surface-elevated border border-border-glass flex flex-col justify-between gap-2"
                    >
                      <div>
                        <div className="text-[11px] text-text-muted">{m.label}</div>
                        <div className="font-display text-lg font-bold text-text-primary mt-0.5">
                          {m.value}
                        </div>
                        <div className="text-[11px] text-text-muted mt-1 leading-snug">
                          {m.detail}
                        </div>
                        {m.methodology && (
                          <p className="text-[10px] text-text-muted mt-1.5 leading-snug">
                            {m.methodology}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <EvidenceBadge status={m.evidenceStatus} />
                        {evidenceHref && (
                          <a
                            href={evidenceHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] text-primary-container underline"
                          >
                            View supporting evidence
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action links */}
              <div className="mt-6 pt-5 border-t border-border-glass flex flex-wrap items-center gap-2.5">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-primary-container text-on-accent text-xs font-semibold hover:opacity-90 transition-opacity"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {secondaryUrl && (
                  <a
                    href={secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-surface-elevated border border-border-glass text-text-primary hover:border-primary-container text-xs font-medium transition-colors"
                  >
                    <span>{project.links.secondaryDemoLabel || 'Additional Link'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {paperUrl && (
                  <a
                    href={paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-accent-secondary text-on-accent text-xs font-semibold"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>View Published Paper</span>
                  </a>
                )}
                {paperPdfUrl && (
                  <a
                    href={paperPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-surface-elevated border border-border-glass text-text-primary hover:border-primary-container text-xs font-medium"
                  >
                    <span>Download Paper PDF</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-surface-elevated border border-border-glass text-text-primary hover:border-primary-container text-xs font-medium"
                  >
                    <Github className="w-4 h-4" />
                    <span>{project.links.githubLabel || 'View GitHub Repository'}</span>
                  </a>
                )}
              </div>
            </header>

            {/* Interactive Lab */}
            <section id="cs-demo" className="scroll-mt-24">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-3">
                Interactive Demonstration
              </p>
              <ErrorBoundary
                fallbackTitle="Interactive demo failed to load"
                resetKey={project.slug}
              >
                <Suspense
                  fallback={
                    <div
                      role="status"
                      className="card-surface rounded-2xl p-6 text-center text-xs text-text-muted"
                    >
                      Loading interactive demonstration...
                    </div>
                  }
                >
                  <InteractiveProjectLab
                    key={project.slug}
                    demoType={project.interactiveDemoType}
                    patternName={caseStudy.architecture.patternName}
                    summary={caseStudy.architecture.summary}
                  />
                </Suspense>
              </ErrorBoundary>
            </section>

            {/* Problem & Solution */}
            <div id="cs-problem" className="grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-24">
              <section className="card-surface rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-warning mb-1">
                  Problem &amp; Context
                </p>
                <h2 className="font-display text-xl font-bold text-text-primary mb-2.5">
                  {caseStudy.problem.headline}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed mb-4">
                  {caseStudy.problem.context}
                </p>
                <ul className="space-y-2">
                  {caseStudy.problem.painPoints.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs text-text-primary p-3 rounded-xl bg-surface-elevated border border-border-glass"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-accent-warning shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="card-surface rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
                  Objective &amp; Solution
                </p>
                <h2 className="font-display text-xl font-bold text-text-primary mb-2.5">
                  {caseStudy.solution.headline}
                </h2>
                <p className="text-sm text-text-muted leading-relaxed mb-4">
                  {caseStudy.solution.summary}
                </p>
                <ul className="space-y-2">
                  {caseStudy.solution.keyCapabilities.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs text-text-primary p-3 rounded-xl bg-surface-elevated border border-border-glass"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary-container shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Architecture */}
            <section
              id="cs-architecture"
              className="card-surface rounded-2xl p-6 sm:p-8 scroll-mt-24"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-secondary mb-1">
                System Architecture &amp; Data Pipeline
              </p>
              <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
                {caseStudy.architecture.patternName}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed mb-6">
                {caseStudy.architecture.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 mb-6">
                {caseStudy.architecture.nodes.map((node) => (
                  <div
                    key={node.id}
                    className="p-3.5 rounded-xl bg-surface-elevated border border-border-glass"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-text-primary">
                        {node.label}
                      </span>
                      <span className="text-[10px] font-mono uppercase text-primary-container">
                        {node.layer}
                      </span>
                    </div>
                    {node.portOrTech && (
                      <div className="font-mono text-[11px] text-accent-secondary mt-1">
                        {node.portOrTech}
                      </div>
                    )}
                    <p className="text-[11px] text-text-muted mt-1">{node.sublabel}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {caseStudy.architecture.flows.map((step) => (
                  <div
                    key={step.step}
                    className="p-3.5 rounded-xl bg-surface-elevated/60 border border-border-glass flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-primary-container shrink-0 w-6 h-6 rounded-full bg-primary-container/10 border border-primary-container/30 flex items-center justify-center">
                      {step.step}
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-semibold text-text-primary">
                        {step.from} → {step.to}
                      </div>
                      <div className="font-mono text-[11px] text-accent-secondary mt-0.5">
                        {step.protocol}
                      </div>
                      <p className="text-[11px] text-text-muted mt-1">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Technical Decisions */}
            <section
              id="cs-decisions"
              className="card-surface rounded-2xl p-6 sm:p-8 scroll-mt-24"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
                Technical Decisions
              </p>
              <h2 className="font-display text-2xl font-bold text-text-primary mb-4">
                Key Stack &amp; Design Choices
              </h2>
              <div className="overflow-x-auto rounded-xl border border-border-glass">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-surface-elevated border-b border-border-glass text-text-muted">
                      <th className="p-3.5 font-semibold">Technology</th>
                      <th className="p-3.5 font-semibold">Category</th>
                      <th className="p-3.5 font-semibold">Rationale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-glass bg-surface-card">
                    {caseStudy.technologyDecisions.map((td) => (
                      <tr key={td.technology}>
                        <td className="p-3.5 font-mono font-semibold text-text-primary">
                          {td.technology}
                        </td>
                        <td className="p-3.5 text-accent-success font-medium">{td.category}</td>
                        <td className="p-3.5 text-text-muted leading-relaxed">{td.rationale}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Challenges & Evidence */}
            <div id="cs-challenges" className="grid grid-cols-1 xl:grid-cols-12 gap-6 scroll-mt-24">
              <section className="xl:col-span-7 card-surface rounded-2xl p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-warning mb-1">
                  Engineering Challenges
                </p>
                <h2 className="font-display text-xl font-bold text-text-primary mb-4">
                  Problems Faced &amp; Solutions
                </h2>
                <div className="space-y-3">
                  {caseStudy.engineeringChallenges.map((ch) => (
                    <div
                      key={ch.title}
                      className="p-4 rounded-xl bg-surface-elevated border border-border-glass space-y-1.5 text-xs"
                    >
                      <h3 className="font-display text-sm font-bold text-text-primary">
                        {ch.title}
                      </h3>
                      <p className="text-text-muted">
                        <strong className="text-accent-warning">Constraint: </strong>
                        {ch.symptomOrConstraint}
                      </p>
                      <p className="text-text-muted">
                        <strong className="text-primary-container">Solution: </strong>
                        {ch.engineeringSolution}
                      </p>
                      <p className="text-accent-success font-medium">Outcome: {ch.outcome}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="xl:col-span-5 card-surface rounded-2xl p-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-success mb-1">
                    Outcomes &amp; Evidence
                  </p>
                  <h2 className="font-display text-xl font-bold text-text-primary mb-2">
                    Results
                  </h2>
                  <p className="text-xs text-text-muted leading-relaxed">
                    {caseStudy.results.summary}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {caseStudy.results.metrics.map((m) => {
                    const evidenceHref = getSafeExternalUrl(m.evidenceUrl);
                    return (
                      <div
                        key={m.label}
                        className="p-3.5 rounded-xl bg-surface-elevated border border-border-glass"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold text-text-primary">{m.label}</span>
                          <span className="font-mono text-xs font-bold text-accent-success shrink-0">
                            {m.value}
                          </span>
                        </div>
                        <p className="text-[11px] text-text-muted mt-1">{m.detail}</p>
                        {m.methodology && (
                          <p className="text-[10px] text-text-muted mt-1">{m.methodology}</p>
                        )}
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <EvidenceBadge status={m.evidenceStatus} />
                          {evidenceHref && (
                            <a
                              href={evidenceHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] text-primary-container underline"
                            >
                              View supporting evidence
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {caseStudy.testingAndValidation && caseStudy.testingAndValidation.length > 0 && (
                  <div className="pt-3 border-t border-border-glass">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2">
                      Testing &amp; Validation
                    </h3>
                    <ul className="list-disc list-inside text-xs text-text-muted space-y-1">
                      {caseStudy.testingAndValidation.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            </div>

            <CaseStudyEngineering caseStudy={caseStudy} />

            {/* Limitations & Roadmap */}
            <section
              id="cs-limitations"
              className="card-surface rounded-2xl p-6 sm:p-8 scroll-mt-24"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-secondary mb-1">
                Transparency
              </p>
              <h2 className="font-display text-2xl font-bold text-text-primary mb-4">
                Limitations &amp; Future Roadmap
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                    Known Limitations
                  </h3>
                  <ul className="space-y-2">
                    {caseStudy.limitationsAndNextSteps.limitations.map((lim) => (
                      <li
                        key={lim}
                        className="p-3 rounded-xl bg-surface-elevated border border-border-glass text-xs text-text-muted leading-relaxed"
                      >
                        {lim}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                    Roadmap Status
                  </h3>
                  <div className="space-y-2.5">
                    {caseStudy.limitationsAndNextSteps.roadmap.map((item) => (
                      <div
                        key={item.feature}
                        className="p-3 rounded-xl bg-surface-elevated border border-border-glass"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-text-primary">
                            {item.feature}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-medium shrink-0 border ${
                              item.status === 'Implemented'
                                ? 'bg-accent-success/10 text-accent-success border-accent-success/35'
                                : 'bg-accent-warning/10 text-accent-warning border-accent-warning/35'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <p className="text-[11px] text-text-muted">{item.notes}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Footer Prev/Next */}
            <div className="pt-6 border-t border-border-glass flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-card border border-border-glass text-text-primary text-xs font-medium hover:border-primary-container transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to All Projects</span>
              </button>

              <a
                href={buildProjectHref(nextProject.slug)}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProject(nextProject.slug);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-accent text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Next: {nextProject.shortTitle}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
