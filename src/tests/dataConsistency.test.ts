import { describe, expect, it } from 'vitest';
import { PROJECT_SUMMARIES } from '../data/projectSummaries';
import type { Project } from '../types/portfolio';

const detailModules = import.meta.glob<{ default: Project }>('../data/projectDetails/*.ts', {
  eager: true,
});

describe('Project data consistency (summaries vs authoritative detail modules)', () => {
  it('has unique slugs and a 1:1 mapping with projectDetails/*.ts modules', () => {
    const slugs = PROJECT_SUMMARIES.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(Object.keys(detailModules).length).toBe(PROJECT_SUMMARIES.length);

    for (const slug of slugs) {
      expect(detailModules[`../data/projectDetails/${slug}.ts`]).toBeDefined();
    }
  });

  it('keeps titles, maturities, links, featured ordering, evidence, and search index in sync', () => {
    for (const summary of PROJECT_SUMMARIES) {
      const detail = detailModules[`../data/projectDetails/${summary.slug}.ts`].default;

      expect(summary.title).toBe(detail.title);
      expect(summary.shortTitle).toBe(detail.shortTitle);
      expect(summary.order).toBe(detail.order);
      expect(summary.featured).toBe(detail.featured);
      expect(summary.featuredRank).toBe(detail.featuredRank);
      expect(summary.maturity).toBe(detail.maturity);
      expect(summary.primaryDomain).toBe(detail.primaryDomain);
      expect(summary.links).toEqual(detail.links);
      expect(summary.heroMetrics).toEqual(detail.heroMetrics);
      expect(summary.searchText).toContain(detail.shortTitle.toLowerCase());
      expect(summary.searchText).toContain(detail.primaryDomain.toLowerCase());
      for (const tag of detail.tags) {
        expect(summary.searchText).toContain(tag.toLowerCase());
      }
    }
  });

  it('orders featured projects sequentially without duplicate ranks', () => {
    const featured = PROJECT_SUMMARIES.filter((p) => p.featured);
    const ranks = featured.map((p) => p.featuredRank);
    expect(new Set(ranks).size).toBe(ranks.length);
    expect(featured.map((p) => p.order)).toEqual(
      [...featured.map((p) => p.order)].sort((a, b) => a - b)
    );
  });
});
