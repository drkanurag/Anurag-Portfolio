import { describe, expect, it } from 'vitest';
import { buildProjectHref, parsePortfolioRoute } from '../lib/routing';

describe('parsePortfolioRoute', () => {
  it('parses valid project routes', () => {
    const route = parsePortfolioRoute('#/projects/roadvision-ai');
    expect(route.type).toBe('project');
    if (route.type === 'project') {
      expect(route.project.slug).toBe('roadvision-ai');
    }
  });

  it('returns not-found for unknown project slugs', () => {
    const route = parsePortfolioRoute('#/projects/does-not-exist');
    expect(route.type).toBe('not-found');
    if (route.type === 'not-found') {
      expect(route.requestedSlug).toBe('does-not-exist');
    }
  });

  it('parses section anchors and query parameters', () => {
    const route = parsePortfolioRoute('#catalogue?domain=Research&tag=TensorFlow');
    expect(route.type).toBe('home');
    if (route.type === 'home') {
      expect(route.section).toBe('catalogue');
      expect(route.domain).toBe('Research');
      expect(route.tag).toBe('TensorFlow');
    }
  });

  it('builds consistent project hrefs', () => {
    expect(buildProjectHref('mobiquenza')).toBe('#/projects/mobiquenza');
  });
});
