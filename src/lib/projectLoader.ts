import type { Project } from '../types/portfolio';

const projectDetailModules = import.meta.glob<{ default: Project }>(
  '../data/projectDetails/*.ts'
);

const cache = new Map<string, Project>();

export async function loadProjectDetails(slug: string): Promise<Project> {
  const cached = cache.get(slug);
  if (cached) {
    return cached;
  }

  const key = `../data/projectDetails/${slug}.ts`;
  const loader = projectDetailModules[key];

  if (!loader) {
    throw new Error(`Project details not found for slug: ${slug}`);
  }

  const mod = await loader();
  const project = mod.default;
  cache.set(slug, project);
  return project;
}

export function clearProjectDetailsCache(): void {
  cache.clear();
}
