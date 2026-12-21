import type { DataStructureSpec } from '../types/portfolio';

export const PORTFOLIO_DATA_STRUCTURES: readonly DataStructureSpec[] = [
  {
    requirement: 'Project Catalogue',
    structure: 'Typed Readonly Array',
    typescriptSignature: 'readonly Project[]',
    complexity: 'O(N) sequential render · O(N log N) sort',
    rationale: 'Predictable, immutable ordering for featured case studies and full catalogue grids.',
  },
  {
    requirement: 'Case-Study Lookup by Slug',
    structure: 'Hash Map Keyed by Slug',
    typescriptSignature: 'ReadonlyMap<ProjectSlug, Project>',
    complexity: 'O(1) average lookup',
    rationale: 'Instantaneous route resolution (#/projects/:slug) and skill-to-project cross-referencing without array scans.',
  },
  {
    requirement: 'Skill Categories by Domain',
    structure: 'Domain-Keyed Map',
    typescriptSignature: 'ReadonlyMap<SkillDomainId, SkillCategory>',
    complexity: 'O(1) domain access',
    rationale: 'Groups engineering competencies by domain rather than arbitrary proficiency percentages.',
  },
  {
    requirement: 'Multi-Tag & Domain Filtering',
    structure: 'Hash Set of Active Tags',
    typescriptSignature: 'ReadonlySet<string>',
    complexity: 'O(1) membership check (.has)',
    rationale: 'Fast membership verification and automatic duplicate prevention when combining domain and tech filters.',
  },
  {
    requirement: 'Instant Catalogue Search',
    structure: 'Pre-Normalized Token Index',
    typescriptSignature: 'ReadonlyMap<ProjectSlug, string>',
    complexity: 'O(1) token retrieval per project',
    rationale: 'Pre-concatenates and lowercases title, problem, stack, and metric tokens once at boot to avoid repeated string allocations.',
  },
  {
    requirement: 'Navigation & Deep Linking',
    structure: 'Static Route Table',
    typescriptSignature: 'Record<RouteId, RouteDefinition>',
    complexity: 'O(1) route resolution',
    rationale: 'Deterministic section scrolling and shareable case-study URLs without unnecessary state bloat.',
  },
];
