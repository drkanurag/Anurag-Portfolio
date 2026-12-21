import { describe, expect, it } from 'vitest';
import {
  buildCatalogueHref,
  buildProjectHref,
  DEFAULT_CATALOGUE_FILTERS,
  extractProjectSlugFromPathname,
  parsePortfolioRoute,
} from '../lib/routing';

describe('parsePortfolioRoute & URL helpers', () => {
  it('parses valid project routes and optional section anchor', () => {
    const route = parsePortfolioRoute('#/projects/roadvision-ai?section=cs-architecture');
    expect(route.type).toBe('project');
    if (route.type === 'project') {
      expect(route.project.slug).toBe('roadvision-ai');
      expect(route.section).toBe('cs-architecture');
    }
  });

  it('safely decodes malformed URI sequences without throwing', () => {
    const route = parsePortfolioRoute('#/projects/%E0%A4%A');
    expect(route.type).toBe('not-found');
  });

  it('returns not-found for unknown project slugs', () => {
    const route = parsePortfolioRoute('#/projects/does-not-exist');
    expect(route.type).toBe('not-found');
    if (route.type === 'not-found') {
      expect(route.requestedSlug).toBe('does-not-exist');
    }
  });

  it('parses full catalogue filter state including sort from shared URL', () => {
    const route = parsePortfolioRoute(
      '#catalogue?domain=Android+%26+Desktop&q=Speedometer&tag=Python&sort=recent'
    );
    expect(route.type).toBe('home');
    if (route.type === 'home') {
      expect(route.section).toBe('catalogue');
      expect(route.domain).toBe('Android & Desktop');
      expect(route.query).toBe('Speedometer');
      expect(route.tag).toBe('Python');
      expect(route.sort).toBe('recent');
    }
  });

  it('falls back safely on invalid domain or sort query parameters', () => {
    const route = parsePortfolioRoute('#catalogue?domain=InvalidDomain&sort=nonsense');
    expect(route.type).toBe('home');
    if (route.type === 'home') {
      expect(route.domain).toBe('All');
      expect(route.sort).toBe('featured');
    }
  });

  it('extracts project slug from static prerendered pathname (root and Pages subpath)', () => {
    expect(extractProjectSlugFromPathname('/projects/mobiquenza/')).toBe('mobiquenza');
    expect(extractProjectSlugFromPathname('/Anurag-Portfolio/projects/drishya-ai-labs/')).toBe(
      'drishya-ai-labs'
    );
    expect(extractProjectSlugFromPathname('/Anurag-Portfolio/')).toBeNull();
  });

  it('builds consistent project and catalogue hrefs', () => {
    expect(buildProjectHref('mobiquenza')).toBe('#/projects/mobiquenza');
    expect(buildProjectHref('mobiquenza', 'cs-architecture')).toBe(
      '#/projects/mobiquenza?section=cs-architecture'
    );
    expect(buildCatalogueHref(DEFAULT_CATALOGUE_FILTERS)).toBe('#catalogue');
    expect(
      buildCatalogueHref({ domain: 'Android & Desktop', query: 'Speedometer', sort: 'recent' })
    ).toBe('#catalogue?domain=Android+%26+Desktop&q=Speedometer&sort=recent');
  });
});
