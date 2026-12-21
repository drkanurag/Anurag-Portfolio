import { PROJECT_SUMMARIES } from '../data/projectSummaries';
import { SKILL_CATEGORIES } from '../data/skills';
import type {
  ProjectDomain,
  ProjectMaturity,
  ProjectSlug,
  ProjectSummary,
  SkillCategory,
  SkillDomainId,
} from '../types/portfolio';

export type ProjectSortOption = 'featured' | 'recent' | 'domain' | 'maturity';

export const VALID_SORT_OPTIONS: readonly ProjectSortOption[] = [
  'featured',
  'recent',
  'domain',
  'maturity',
];

const MATURITY_RANK: Record<ProjectMaturity, number> = {
  Deployed: 1,
  'Published Research': 2,
  'Active Development': 3,
  'Simulation / Review': 4,
  Prototype: 5,
  Archive: 6,
};

export const ALL_PROJECTS_COUNT = PROJECT_SUMMARIES.length;

export const PROJECT_SUMMARY_BY_SLUG: ReadonlyMap<ProjectSlug, ProjectSummary> = new Map(
  PROJECT_SUMMARIES.map((project) => [project.slug, project])
);

export const SKILLS_BY_DOMAIN: ReadonlyMap<SkillDomainId, SkillCategory> = new Map(
  SKILL_CATEGORIES.map((category) => [category.id, category])
);

export const ALL_PROJECT_DOMAINS: readonly ProjectDomain[] = [
  'AI & Machine Learning',
  'Data Engineering & Analytics',
  'Backend & Microservices',
  'Full-Stack Development',
  'Android & Desktop',
  'Research',
];

export const FEATURED_PROJECTS: readonly ProjectSummary[] = PROJECT_SUMMARIES.filter(
  (project) => project.featured
);

export function getProjectSummaryBySlug(slug: string | null | undefined): ProjectSummary | undefined {
  if (!slug) return undefined;
  return PROJECT_SUMMARY_BY_SLUG.get(slug as ProjectSlug);
}

/** Backwards-compatible alias referencing lightweight summaries (no full case-study bundle import). */
export const getProjectBySlug = getProjectSummaryBySlug;

export function filterProjectsCatalogue(options: {
  selectedDomain?: ProjectDomain | 'All';
  selectedTechTags?: ReadonlySet<string>;
  searchQuery?: string;
  onlyFeatured?: boolean;
  sortBy?: ProjectSortOption;
}): ProjectSummary[] {
  const {
    selectedDomain = 'All',
    selectedTechTags,
    searchQuery = '',
    onlyFeatured = false,
    sortBy = 'featured',
  } = options;

  const normalizedQuery = searchQuery.toLowerCase().trim();
  const queryTokens = normalizedQuery ? normalizedQuery.split(/\s+/) : [];

  const filtered = PROJECT_SUMMARIES.filter((project) => {
    if (onlyFeatured && !project.featured) {
      return false;
    }

    if (selectedDomain !== 'All') {
      if (!project.domains.includes(selectedDomain)) {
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
      for (const token of queryTokens) {
        if (!project.searchText.includes(token)) {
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
