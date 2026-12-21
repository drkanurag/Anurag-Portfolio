import React from 'react';
import { ArrowRight, Download, FolderGit2, Mail, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { ProjectDomain, ProjectSlug } from '../types/portfolio';
import { CyberneticShaderBackground } from './CyberneticShaderBackground';
import portraitImg from '../assets/Design uten navn.png';

interface HeroSectionProps {
  onExploreProjects: (domainFilter?: ProjectDomain) => void;
  onOpenCaseStudy: (slug: ProjectSlug) => void;
  onOpenResumeModal: () => void;
  reducedMotion: boolean;
  theme: 'dark' | 'light';
}

const CORE_STACK = [
  'Python',
  'Java & Spring Boot',
  'PostgreSQL',
  'Apache Airflow',
  'FastAPI',
  'Fastify',
  'React & TypeScript',
  'Docker Compose',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProjects,
  onOpenResumeModal,
  reducedMotion,
  theme,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-72px)] flex items-center py-14 sm:py-20 border-b border-border-glass overflow-hidden"
    >
      <CyberneticShaderBackground reducedMotion={reducedMotion} theme={theme} />
      <div className="absolute inset-0 hero-radial-mask pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-surface-card border border-border-glass text-text-muted text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-accent-success shrink-0" />
              <span>AI &amp; Data Science · Software Engineering · TAPMI MBA (2026–2028)</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-primary leading-[1.08]">
              Building{' '}
              <span className="text-primary-container">reliable AI systems</span> and data-driven
              software.
            </h1>

            <p className="text-base sm:text-lg text-text-muted max-w-2xl leading-relaxed">
              <span className="text-text-primary font-semibold">{PROFILE_DATA.name}</span> —{' '}
              {PROFILE_DATA.subheadline}
            </p>

            <p className="text-sm text-text-muted max-w-2xl">
              {PROFILE_DATA.availability}
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onExploreProjects()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary-container text-on-accent text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface-card border border-border-glass text-text-primary text-sm font-medium hover:border-primary-container hover:text-primary-container transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-surface-elevated border border-border-glass text-text-primary text-sm font-medium hover:border-primary-container transition-colors"
              >
                <Download className="w-4 h-4 text-primary-container" />
                <span>Résumé</span>
              </button>
            </div>

            {/* Verified highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              <div className="card-surface rounded-lg p-3.5">
                <div className="font-display text-lg font-bold text-primary-container">TAPMI</div>
                <div className="text-xs text-text-muted mt-0.5">MBA (AI &amp; DS) · 2026–28</div>
              </div>
              <div className="card-surface rounded-lg p-3.5">
                <div className="font-display text-lg font-bold text-accent-success">9.05 CGPA</div>
                <div className="text-xs text-text-muted mt-0.5">B.Tech CSE, SRMIST</div>
              </div>
              <div className="card-surface rounded-lg p-3.5">
                <div className="font-display text-lg font-bold text-accent-secondary">Mphasis</div>
                <div className="text-xs text-text-muted mt-0.5">Ex-Software Engineer</div>
              </div>
              <div className="card-surface rounded-lg p-3.5">
                <div className="font-display text-lg font-bold text-text-primary">IJCRT</div>
                <div className="text-xs text-text-muted mt-0.5">Published Author (2023)</div>
              </div>
            </div>
          </div>

          {/* Right column: Profile Card */}
          <div className="lg:col-span-5">
            <div className="card-surface rounded-2xl p-5 sm:p-6 shadow-card">
              <div className="relative overflow-hidden rounded-xl border border-border-glass aspect-[4/3] bg-surface-elevated mb-5">
                <img
                  src={portraitImg}
                  alt="Portrait of Anurag Podder"
                  width={640}
                  height={480}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2 border-b border-border-glass pb-3">
                  <div>
                    <h2 className="font-display text-lg font-bold text-text-primary">
                      {PROFILE_DATA.name}
                    </h2>
                    <p className="text-xs text-text-muted mt-0.5">
                      {PROFILE_DATA.positioningTitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-surface-elevated border border-border-glass text-[11px] font-medium text-text-muted shrink-0">
                    <MapPin className="w-3 h-3 text-primary-container" />
                    India
                  </span>
                </div>

                <dl className="space-y-2 text-xs">
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-muted">Focus Areas</dt>
                    <dd className="text-text-primary font-medium text-right">
                      AI/ML · Data Engineering · Backend
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-muted">Languages</dt>
                    <dd className="text-text-primary font-medium text-right">
                      Python · Java · TypeScript · SQL
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-text-muted">Platforms</dt>
                    <dd className="text-text-primary font-medium text-right">
                      PostgreSQL · Airflow · Docker · FastAPI
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>

        {/* Core stack row */}
        <div className="mt-12 pt-6 border-t border-border-glass flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-text-muted">
            Core Technologies
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {CORE_STACK.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-surface-card border border-border-glass text-text-primary font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
