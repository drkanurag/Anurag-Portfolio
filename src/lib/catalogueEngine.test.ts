import { describe, expect, it } from 'vitest';
import { PROJECTS_CATALOGUE } from '../data/portfolioData';
import {
  FEATURED_PROJECTS,
  PROJECT_BY_SLUG,
  SKILLS_BY_DOMAIN,
  filterProjectsCatalogue,
  getProjectBySlug,
} from './catalogueEngine';

describe('Portfolio Catalogue Engine', () => {
  it('indexes all projects in PROJECT_BY_SLUG map for O(1) lookup', () => {
    expect(PROJECT_BY_SLUG.size).toBe(PROJECTS_CATALOGUE.length);
    expect(PROJECTS_CATALOGUE.length).toBeGreaterThanOrEqual(18);
    expect(getProjectBySlug('drishya-ai-labs')?.shortTitle).toBe('Drishya Plant Intelligence');
    expect(getProjectBySlug('roadvision-ai')?.shortTitle).toBe('RoadVision AI');
    expect(getProjectBySlug('india-weather-pipeline')?.shortTitle).toBe('India Weather Pipeline');
    expect(getProjectBySlug('mobiquenza')?.shortTitle).toBe('MOBIQUENZA');
    expect(getProjectBySlug('non-existent-slug')).toBeUndefined();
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

  it('filters projects by domain, tech tag, and search tokens', () => {
    const aiProjects = filterProjectsCatalogue({ selectedDomain: 'AI & Machine Learning' });
    expect(aiProjects.some((p) => p.slug === 'drishya-ai-labs')).toBe(true);
    expect(aiProjects.some((p) => p.slug === 'roadvision-ai')).toBe(true);
    expect(aiProjects.some((p) => p.slug === 'pothole-detection')).toBe(true);

    const airflowProjects = filterProjectsCatalogue({ searchQuery: 'Airflow Open-Meteo' });
    expect(airflowProjects.map((p) => p.slug)).toContain('india-weather-pipeline');

    const empty = filterProjectsCatalogue({ searchQuery: 'nonexistent-project-xyz-999' });
    expect(empty).toHaveLength(0);
  });

  it('sorts projects by recent update date', () => {
    const recent = filterProjectsCatalogue({ sortBy: 'recent' });
    expect(recent[0].lastUpdated >= recent[recent.length - 1].lastUpdated).toBe(true);
  });

  it('excludes known 404 links and profile-only BLUME source link', () => {
    const juixer = getProjectBySlug('juixer-archive');
    expect(juixer?.links.github).toBeUndefined();
    expect(juixer?.links.secondaryDemo).toBeUndefined();

    const blume = getProjectBySlug('blume-research');
    expect(blume?.links.github).toBeUndefined();
  });

  it('uses consistent Mphasis location and RoadVision defect taxonomy', () => {
    expect(SKILLS_BY_DOMAIN.size).toBe(6);
    const rv = getProjectBySlug('roadvision-ai');
    expect(JSON.stringify(rv)).not.toContain('8 Defect Classes');
  });
});
