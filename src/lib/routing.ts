import type { ProjectDomain, ProjectSummary } from '../types/portfolio';
import {
  ALL_PROJECT_DOMAINS,
  getProjectSummaryBySlug,
  ProjectSortOption,
  VALID_SORT_OPTIONS,
} from './catalogueEngine';

export interface CatalogueFilters {
  domain: ProjectDomain | 'All';
  tag: string | null;
  query: string;
  sort: ProjectSortOption;
}

export const DEFAULT_CATALOGUE_FILTERS: CatalogueFilters = {
  domain: 'All',
  tag: null,
  query: '',
  sort: 'featured',
};

export type PortfolioRoute =
  | {
      type: 'home';
      section: string;
      domain: ProjectDomain | 'All';
      tag: string | null;
      query: string;
      sort: ProjectSortOption;
    }
  | {
      type: 'project';
      project: ProjectSummary;
      section?: string;
    }
  | {
      type: 'not-found';
      requestedSlug: string;
    };

function safeDecodeURIComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function extractProjectSlugFromPathname(pathname: string): string | null {
  const match = pathname.match(/(?:^|\/)projects\/([^/]+)\/?$/);
  if (!match) return null;
  return safeDecodeURIComponent(match[1]).trim() || null;
}

export function parsePortfolioRoute(
  hash: string,
  pathname = '',
  search = ''
): PortfolioRoute {
  const raw = (hash || '').trim();

  if (raw.startsWith('#/projects/')) {
    const withoutPrefix = raw.slice('#/projects/'.length);
    const [slugPart, queryPart] = withoutPrefix.split('?');
    const slug = safeDecodeURIComponent(slugPart.replace(/\/+$/, '').trim());
    const params = new URLSearchParams(queryPart || '');
    const section = params.get('section') || undefined;
    const project = getProjectSummaryBySlug(slug);
    return project
      ? { type: 'project', project, section }
      : { type: 'not-found', requestedSlug: slug || 'unknown' };
  }

  // Canonical static prerendered /projects/<slug>/ pathname route
  if (pathname) {
    const pathSlug = extractProjectSlugFromPathname(pathname);
    if (pathSlug) {
      const project = getProjectSummaryBySlug(pathSlug);
      const searchParams = new URLSearchParams(search || '');
      const hashSection = raw && !raw.startsWith('#/') ? raw.slice(1) : undefined;
      const section = searchParams.get('section') || hashSection || undefined;
      return project
        ? { type: 'project', project, section }
        : { type: 'not-found', requestedSlug: pathSlug };
    }
  }

  const [sectionPart, queryPart] = raw.replace(/^#\/?/, '').split('?');
  const params = new URLSearchParams(queryPart || '');
  const domainParam = params.get('domain');
  const tagParam = params.get('tag');
  const searchParam = params.get('q');
  const sortParam = params.get('sort');

  const validDomain: ProjectDomain | 'All' =
    domainParam && (ALL_PROJECT_DOMAINS as readonly string[]).includes(domainParam)
      ? (domainParam as ProjectDomain)
      : 'All';

  const validSort: ProjectSortOption =
    VALID_SORT_OPTIONS.find((option) => option === sortParam) ?? 'featured';

  return {
    type: 'home',
    section: sectionPart || 'hero',
    domain: validDomain,
    tag: tagParam ? tagParam.trim() || null : null,
    query: searchParam ?? '',
    sort: validSort,
  };
}

export function buildHomeUrl(hash = '#hero'): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
  return `${normalizedBase}${normalizedHash}`;
}

export function buildStaticProjectUrl(slug: string, section?: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const path = `${normalizedBase}projects/${encodeURIComponent(slug)}/`;
  if (!section) return path;
  const params = new URLSearchParams({ section });
  return `${path}?${params.toString()}`;
}

export function buildProjectHref(slug: string, section?: string): string {
  const base = `#/projects/${encodeURIComponent(slug)}`;
  if (!section) return base;
  const params = new URLSearchParams({ section });
  return `${base}?${params.toString()}`;
}

export function buildCatalogueHref(filters: Partial<CatalogueFilters> = {}): string {
  const params = new URLSearchParams();

  if (filters.domain && filters.domain !== 'All') {
    params.set('domain', filters.domain);
  }
  if (filters.tag) {
    params.set('tag', filters.tag);
  }
  if (filters.query) {
    params.set('q', filters.query);
  }
  if (filters.sort && filters.sort !== 'featured') {
    params.set('sort', filters.sort);
  }

  const query = params.toString();
  return query ? `#catalogue?${query}` : '#catalogue';
}
