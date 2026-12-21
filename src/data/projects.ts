import type {
  EvidenceStatus,
  Project,
  ProjectDomain,
  ProjectMaturity,
  ProjectMetric,
  ProjectSlug,
} from '../types/portfolio';
import { LEGACY_PROJECTS_RAW } from './legacyProjectsRaw';
import { NEW_PROJECTS } from './newProjects';

function mapLegacyDomain(domain: string): ProjectDomain {
  switch (domain) {
    case 'AI & Computer Vision':
      return 'AI & Machine Learning';
    case 'Data & Analytics':
      return 'Data Engineering & Analytics';
    case 'Backend & Microservices':
      return 'Backend & Microservices';
    case 'Frontend & Web UX':
      return 'Full-Stack Development';
    case 'Published Research':
      return 'Research';
    default:
      return 'Full-Stack Development';
  }
}

function normalizeMetric(
  metric: { label: string; value: string; detail: string; verified?: boolean },
  slug: string
): ProjectMetric {
  let evidenceStatus: EvidenceStatus = 'documented';
  if (slug === 'blume-research' && metric.label.toLowerCase().includes('map')) {
    evidenceStatus = 'simulated';
  } else if (metric.verified === false) {
    evidenceStatus = 'target';
  } else if (
    metric.value.includes('48 ms') ||
    metric.value.includes('45–55') ||
    metric.value.includes('85.1') ||
    metric.value.includes('88.5') ||
    metric.label.toLowerCase().includes('latency')
  ) {
    evidenceStatus = 'documented';
  } else if (slug === 'blume-research' && metric.label.toLowerCase().includes('ijcrt')) {
    evidenceStatus = 'published';
  }
  return {
    label: metric.label,
    value: metric.value,
    detail: metric.detail,
    verified: metric.verified,
    evidenceStatus,
  };
}

const LEGACY_METADATA: Record<
  string,
  {
    order: number;
    featured: boolean;
    featuredRank?: string;
    maturity: ProjectMaturity;
    lastUpdated: string;
    statusBadgeOverride?: string;
  }
> = {
  'roadvision-ai': {
    order: 2,
    featured: true,
    featuredRank: '02',
    maturity: 'Deployed',
    lastUpdated: '2026-10-19',
    statusBadgeOverride: 'Live Static Demo · 5 FastAPI Services',
  },
  'datalens-global': {
    order: 4,
    featured: true,
    featuredRank: '04',
    maturity: 'Deployed',
    lastUpdated: '2026-10-10',
    statusBadgeOverride: 'Live Demo · RLS/CLS Simulation',
  },
  'rooted-food-platform': {
    order: 6,
    featured: true,
    featuredRank: '06',
    maturity: 'Deployed',
    lastUpdated: '2026-10-10',
    statusBadgeOverride: 'Live Demo · PostgreSQL 18 3NF',
  },
  'blume-research': {
    order: 7,
    featured: true,
    featuredRank: '07',
    maturity: 'Published Research',
    lastUpdated: '2023-05-15',
    statusBadgeOverride: 'Peer-Reviewed · IJCRT2305259',
  },
  'aether-weather': {
    order: 8,
    featured: false,
    maturity: 'Deployed',
    lastUpdated: '2026-10-12',
    statusBadgeOverride: 'Live Demo · GitHub Pages',
  },
  'newsmag-intelligence': {
    order: 11,
    featured: false,
    maturity: 'Deployed',
    lastUpdated: '2026-10-30',
  },
  'omniword-studio': {
    order: 12,
    featured: false,
    maturity: 'Deployed',
    lastUpdated: '2026-10-25',
  },
  'rigwise-pc-recommender': {
    order: 13,
    featured: false,
    maturity: 'Deployed',
    lastUpdated: '2026-10-25',
  },
  'resucraft-pro': {
    order: 14,
    featured: false,
    maturity: 'Deployed',
    lastUpdated: '2026-10-10',
  },
  'juixer-archive': {
    order: 18,
    featured: false,
    maturity: 'Archive',
    lastUpdated: '2023-01-01',
    statusBadgeOverride: 'Archived · Source Unavailable',
  },
};

const normalizedLegacyProjects: Project[] = (LEGACY_PROJECTS_RAW as readonly Record<string, unknown>[]).map(
  (raw) => {
    const slug = raw.slug as ProjectSlug;
    const meta = LEGACY_METADATA[slug];
    const links = (raw.links as Record<string, string | undefined>) ?? {};
    const heroMetrics = ((raw.heroMetrics as Array<{ label: string; value: string; detail: string; verified?: boolean }>) ?? []).map(
      (m) => normalizeMetric(m, slug)
    );
    const cs = raw.caseStudy as Project['caseStudy'];
    const rawDomains = (raw.domains as string[]) ?? [];
    const mappedDomains = Array.from(new Set(rawDomains.map(mapLegacyDomain)));

    // Normalize archive links so 404 URLs are not exposed as active links
    const cleanedLinks: Project['links'] = {
      ...links,
      github: links.github ? links.github : undefined,
      secondaryDemo: links.secondaryDemo ? links.secondaryDemo : undefined,
    };

    if (slug === 'blume-research') {
      delete cleanedLinks.github;
      cleanedLinks.githubLabel = undefined;
    }
    if (slug === 'juixer-archive') {
      delete cleanedLinks.github;
      delete cleanedLinks.secondaryDemo;
      delete cleanedLinks.secondaryDemoLabel;
    }

    return {
      ...(raw as unknown as Project),
      order: meta?.order ?? (raw.order as number),
      featured: meta?.featured ?? Boolean(raw.featured),
      featuredRank: meta?.featuredRank,
      primaryDomain: mapLegacyDomain(raw.primaryDomain as string),
      domains: mappedDomains,
      statusBadge: meta?.statusBadgeOverride ?? (raw.statusBadge as string),
      maturity: meta?.maturity ?? 'Deployed',
      lastUpdated: meta?.lastUpdated ?? '2026-10-01',
      links: cleanedLinks,
      heroMetrics,
      caseStudy: {
        ...cs,
        results: {
          ...cs.results,
          metrics: cs.results.metrics.map((m) => normalizeMetric(m, slug)),
        },
      },
    };
  }
);

export const PROJECTS_CATALOGUE: readonly Project[] = [
  ...NEW_PROJECTS,
  ...normalizedLegacyProjects,
].sort((a, b) => a.order - b.order);

/**
 * Lightweight summary list for catalogue cards & quick command-palette searches.
 */
export const PROJECT_SUMMARIES = PROJECTS_CATALOGUE.map((p) => ({
  slug: p.slug,
  shortTitle: p.shortTitle,
  title: p.title,
  primaryDomain: p.primaryDomain,
  tags: p.tags,
  maturity: p.maturity,
  lastUpdated: p.lastUpdated,
  featured: p.featured,
  featuredRank: p.featuredRank,
}));
