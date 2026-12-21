import { describe, expect, it } from 'vitest';
import { PROJECT_SUMMARIES } from '../data/projectSummaries';
import {
  ALL_PROJECTS_COUNT,
  FEATURED_PROJECTS,
  filterProjectsCatalogue,
  getProjectSummaryBySlug,
  PROJECT_SUMMARY_BY_SLUG,
  SKILLS_BY_DOMAIN,
} from './catalogueEngine';

describe('Portfolio Catalogue Engine (Lightweight Summaries)', () => {
  it('indexes all 18 project summaries in PROJECT_SUMMARY_BY_SLUG map', () => {
    expect(ALL_PROJECTS_COUNT).toBe(18);
    expect(PROJECT_SUMMARY_BY_SLUG.size).toBe(PROJECT_SUMMARIES.length);
    expect(getProjectSummaryBySlug('drishya-ai-labs')?.shortTitle).toBe('Drishya Plant Intelligence');
    expect(getProjectSummaryBySlug('roadvision-ai')?.shortTitle).toBe('RoadVision AI');
    expect(getProjectSummaryBySlug('india-weather-pipeline')?.shortTitle).toBe('India Weather Pipeline');
    expect(getProjectSummaryBySlug('mobiquenza')?.shortTitle).toBe('MOBIQUENZA');
    expect(getProjectSummaryBySlug('non-existent-slug')).toBeUndefined();
  });

  it('orders the 7 flagship projects in the recommended order', () => {
    expect(FEATURED_PROJECTS.map((p) => p.slug)).toEqual([
      'drishya-ai-labs',
      'roadvision-ai',
      'india-weather-pipeline',
      'datalens-global',
      'mobiquenza',
      'rooted-food-platform',
      'blume-research',
    ]);
  });

  it('filters by domain, tech tag, and search tokens without loading full details', () => {
    const aiProjects = filterProjectsCatalogue({ selectedDomain: 'AI & Machine Learning' });
    expect(aiProjects.some((p) => p.slug === 'drishya-ai-labs')).toBe(true);
    expect(aiProjects.some((p) => p.slug === 'roadvision-ai')).toBe(true);
    expect(aiProjects.some((p) => p.slug === 'pothole-detection')).toBe(true);

    const airflowProjects = filterProjectsCatalogue({ searchQuery: 'Airflow Open-Meteo' });
    expect(airflowProjects.map((p) => p.slug)).toContain('india-weather-pipeline');

    expect(filterProjectsCatalogue({ searchQuery: 'nonexistent-project-xyz-999' })).toHaveLength(0);
  });

  it('sorts projects by recent update date', () => {
    const recent = filterProjectsCatalogue({ sortBy: 'recent' });
    expect(recent[0].lastUpdated >= recent[recent.length - 1].lastUpdated).toBe(true);
  });

  it('excludes known 404 links and profile-only BLUME source link', () => {
    const juixer = getProjectSummaryBySlug('juixer-archive');
    expect(juixer?.links.github).toBeUndefined();
    expect(juixer?.links.secondaryDemo).toBeUndefined();

    const blume = getProjectSummaryBySlug('blume-research');
    expect(blume?.links.github).toBeUndefined();
  });

  it('does not heuristically label legacy unverified metrics as documented', () => {
    const rv = getProjectSummaryBySlug('roadvision-ai');
    expect(rv?.heroMetrics.every((m) => m.evidenceStatus === 'unverified')).toBe(true);
    expect(SKILLS_BY_DOMAIN.size).toBe(6);
  });
});
