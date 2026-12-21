import { PROJECTS_CATALOGUE, SKILL_CATEGORIES } from '../data/portfolioData';
import type {
  Project,
  ProjectDomain,
  ProjectSlug,
  SkillCategory,
  SkillDomainId,
} from '../types/portfolio';

export type ProjectSortOption = 'featured' | 'recent' | 'domain' | 'maturity';

const MATURITY_RANK: Record<Project['maturity'], number> = {
  Deployed: 1,
  'Published Research': 2,
  'Active Development': 3,
  'Simulation / Review': 4,
  Prototype: 5,
  Archive: 6,
};

/**
 * O(1) lookup map keyed by ProjectSlug.
 */
export const PROJECT_BY_SLUG: ReadonlyMap<ProjectSlug, Project> = new Map(
  PROJECTS_CATALOGUE.map((project) => [project.slug, project])
);

/**
 * O(1) skill category lookup keyed by SkillDomainId.
 */
export const SKILLS_BY_DOMAIN: ReadonlyMap<SkillDomainId, SkillCategory> = new Map(
  SKILL_CATEGORIES.map((category) => [category.id, category])
);

/**
 * Pre-normalized searchable corpus index keyed by ProjectSlug.
 */
export const NORMALIZED_SEARCH_INDEX: ReadonlyMap<ProjectSlug, string> = new Map(
  PROJECTS_CATALOGUE.map((project) => {
    const searchableBlob = [
      project.title,
      project.shortTitle,
      project.subtitle,
      project.tagline,
      project.primaryDomain,
      project.maturity,
      project.statusBadge,
      ...project.domains,
      ...project.tags,
      project.caseStudy.problem.headline,
      project.caseStudy.solution.headline,
      ...project.caseStudy.technologyDecisions.map((t) => t.technology),
      ...project.heroMetrics.map((m) => `${m.label} ${m.value}`),
    ]
      .join(' ')
      .toLowerCase()
      .trim();

    return [project.slug, searchableBlob];
  })
);

export const ALL_PROJECT_DOMAINS: readonly ProjectDomain[] = [
  'AI & Machine Learning',
  'Data Engineering & Analytics',
  'Backend & Microservices',
  'Full-Stack Development',
  'Android & Desktop',
  'Research',
];

export const FEATURED_PROJECTS: readonly Project[] = PROJECTS_CATALOGUE.filter(
  (project) => project.featured
);

export function getProjectBySlug(slug: string | null | undefined): Project | undefined {
  if (!slug) return undefined;
  return PROJECT_BY_SLUG.get(slug as ProjectSlug);
}

export function filterProjectsCatalogue(options: {
  selectedDomain?: ProjectDomain | 'All';
  selectedTechTags?: ReadonlySet<string>;
  searchQuery?: string;
  onlyFeatured?: boolean;
  sortBy?: ProjectSortOption;
}): Project[] {
  const {
    selectedDomain = 'All',
    selectedTechTags,
    searchQuery = '',
    onlyFeatured = false,
    sortBy = 'featured',
  } = options;

  const normalizedQuery = searchQuery.toLowerCase().trim();
  const queryTokens = normalizedQuery ? normalizedQuery.split(/\s+/) : [];

  const filtered = PROJECTS_CATALOGUE.filter((project) => {
    if (onlyFeatured && !project.featured) {
      return false;
    }

    if (selectedDomain !== 'All') {
      const domainSet = new Set<ProjectDomain>(project.domains);
      if (!domainSet.has(selectedDomain)) {
        return false;
      }
    }

    if (selectedTechTags && selectedTechTags.size > 0) {
      const projectTagSet = new Set(project.tags.map((t) => t.toLowerCase()));
      for (const requiredTag of selectedTechTags) {
        if (!projectTagSet.has(requiredTag.toLowerCase())) {
          return false;
        }
      }
    }

    if (queryTokens.length > 0) {
      const indexedText = NORMALIZED_SEARCH_INDEX.get(project.slug) ?? '';
      for (const token of queryTokens) {
        if (!indexedText.includes(token)) {
          return false;
        }
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return b.lastUpdated.localeCompare(a.lastUpdated);
      case 'domain':
        return a.primaryDomain.localeCompare(b.primaryDomain) || a.order - b.order;
      case 'maturity':
        return MATURITY_RANK[a.maturity] - MATURITY_RANK[b.maturity] || a.order - b.order;
      case 'featured':
      default:
        return a.order - b.order;
    }
  });
}

export interface NavRouteDefinition {
  id: string;
  number: string;
  label: string;
  href: string;
}

export const STATIC_NAV_ROUTES: readonly NavRouteDefinition[] = [
  { id: 'hero', number: '01', label: 'About', href: '#hero' },
  { id: 'projects', number: '02', label: 'Projects', href: '#projects' },
  { id: 'skills', number: '03', label: 'Skills', href: '#skills' },
  { id: 'experience', number: '04', label: 'Experience', href: '#experience' },
  { id: 'research', number: '05', label: 'Research', href: '#research' },
  { id: 'contact', number: '06', label: 'Contact', href: '#contact' },
];
