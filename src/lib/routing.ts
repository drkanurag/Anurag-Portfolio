import type { Project, ProjectDomain } from '../types/portfolio';
import { ALL_PROJECT_DOMAINS, getProjectBySlug } from './catalogueEngine';

export type PortfolioRoute =
  | {
      type: 'home';
      section: string;
      domain?: ProjectDomain | 'All';
      tag?: string | null;
      query?: string;
    }
  | {
      type: 'project';
      project: Project;
    }
  | {
      type: 'not-found';
      requestedSlug: string;
    };

export function parsePortfolioRoute(hash: string): PortfolioRoute {
  const raw = (hash || '').trim();

  if (raw.startsWith('#/projects/')) {
    const withoutPrefix = raw.slice('#/projects/'.length);
    const slug = withoutPrefix.split('?')[0].replace(/\/+$/, '').trim();
    const project = getProjectBySlug(slug);
    return project
      ? { type: 'project', project }
      : { type: 'not-found', requestedSlug: slug || 'unknown' };
  }

  // Support optional query parameters on hash routes, e.g. #catalogue?domain=...&tag=...
  const [sectionPart, queryPart] = raw.replace(/^#\/?/, '').split('?');
  const params = new URLSearchParams(queryPart || '');
  const domainParam = params.get('domain');
  const tagParam = params.get('tag');
  const searchParam = params.get('q');

  const validDomain: ProjectDomain | 'All' | undefined =
    domainParam === 'All'
      ? 'All'
      : domainParam && (ALL_PROJECT_DOMAINS as readonly string[]).includes(domainParam)
        ? (domainParam as ProjectDomain)
        : undefined;

  return {
    type: 'home',
    section: sectionPart || 'hero',
    domain: validDomain,
    tag: tagParam || undefined,
    query: searchParam || undefined,
  };
}

export function buildProjectHref(slug: string): string {
  return `#/projects/${encodeURIComponent(slug)}`;
}

export function buildCatalogueHref(options: {
  domain?: ProjectDomain | 'All';
  tag?: string | null;
}): string {
  const params = new URLSearchParams();
  if (options.domain && options.domain !== 'All') {
    params.set('domain', options.domain);
  }
  if (options.tag) {
    params.set('tag', options.tag);
  }
  const qs = params.toString();
  return qs ? `#catalogue?${qs}` : '#catalogue';
}
