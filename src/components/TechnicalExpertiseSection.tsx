import React from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  Database,
  Layout,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { getProjectBySlug } from '../lib/catalogueEngine';
import { buildStaticProjectUrl } from '../lib/routing';
import { ProjectSlug } from '../types/portfolio';

interface TechnicalExpertiseSectionProps {
  onOpenCaseStudy: (slug: ProjectSlug) => void;
}

const ICONS: Record<string, React.FC<{ className?: string }>> = {
  BrainCircuit,
  Database,
  Server,
  Layout,
  ShieldCheck,
  Briefcase,
};

export const TechnicalExpertiseSection: React.FC<TechnicalExpertiseSectionProps> = ({
  onOpenCaseStudy,
}) => {
  return (
    <section
      id="skills"
      className="py-16 sm:py-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-border-glass"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
            Technical Skills
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
            Skills Linked to Real Projects
          </h2>
        </div>
        <p className="text-sm text-text-muted max-w-md">
          Every competency below links directly to the repositories, coursework, or professional
          roles where it was applied.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category) => {
          const Icon = ICONS[category.iconName] || BrainCircuit;
          return (
            <article key={category.id} className="card-surface rounded-2xl p-6 flex flex-col">
              <div className="flex items-start gap-3 pb-4 mb-4 border-b border-border-glass">
                <div className="w-10 h-10 rounded-lg bg-surface-elevated border border-border-glass flex items-center justify-center text-primary-container shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-base font-bold text-text-primary">
                    {category.title}
                  </h3>
                  <p className="text-xs text-text-muted mt-0.5">{category.subtitle}</p>
                </div>
              </div>

              <p className="text-xs text-text-muted mb-4 leading-relaxed">{category.description}</p>

              <ul className="space-y-3 mt-auto">
                {category.skills.map((skill, skillIdx) => (
                  <li key={skill.name} className="text-xs">
                    <div className="font-semibold text-text-primary">{skill.name}</div>
                    <p className="text-text-muted mt-0.5 leading-relaxed">{skill.roleContext}</p>
                    {skill.appliedInProjects && skill.appliedInProjects.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        {skill.appliedInProjects.slice(0, 3).map((slug) => {
                          const proj = getProjectBySlug(slug);
                          if (!proj) return null;
                          return (
                            <a
                              key={slug}
                              data-project-trigger={`skill-${category.id}-${skillIdx}-${slug}`}
                              href={buildStaticProjectUrl(slug)}
                              onClick={(e) => {
                                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                                e.preventDefault();
                                onOpenCaseStudy(slug);
                              }}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-surface-elevated border border-border-glass text-[11px] text-primary-container hover:border-primary-container transition-colors"
                            >
                              <span>{proj.shortTitle}</span>
                              <ArrowRight className="w-2.5 h-2.5" />
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
};
