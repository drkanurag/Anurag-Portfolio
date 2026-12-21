export type ProjectSlug =
  | 'drishya-ai-labs'
  | 'roadvision-ai'
  | 'india-weather-pipeline'
  | 'datalens-global'
  | 'mobiquenza'
  | 'rooted-food-platform'
  | 'blume-research'
  | 'aether-weather'
  | 'pothole-detection'
  | 'moviestars'
  | 'newsmag-intelligence'
  | 'omniword-studio'
  | 'rigwise-pc-recommender'
  | 'resucraft-pro'
  | 'charge-canvas'
  | 'speedometer'
  | 'zdownloader'
  | 'juixer-archive';

export type ProjectDomain =
  | 'AI & Machine Learning'
  | 'Data Engineering & Analytics'
  | 'Backend & Microservices'
  | 'Full-Stack Development'
  | 'Android & Desktop'
  | 'Research';

export type ProjectMaturity =
  | 'Active Development'
  | 'Simulation / Review'
  | 'Prototype'
  | 'Deployed'
  | 'Published Research'
  | 'Archive';

export type EvidenceStatus =
  | 'measured'
  | 'published'
  | 'documented'
  | 'simulated'
  | 'target'
  | 'unverified';

export type InteractiveDemoType =
  | 'roadvision-inspector'
  | 'datalens-governance'
  | 'rooted-schema-kpi'
  | 'blume-benchmark'
  | 'aether-dsa-lab'
  | 'drishya-alarm-lab'
  | 'architecture-overview';

export interface ProjectMetric {
  label: string;
  value: string;
  detail: string;
  evidenceStatus: EvidenceStatus;
  evidenceUrl?: string;
  methodology?: string;
  measuredAt?: string;
}

export interface ProjectSummary {
  slug: ProjectSlug;
  order: number;
  featured: boolean;
  featuredRank?: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  primaryDomain: ProjectDomain;
  domains: ProjectDomain[];
  tags: string[];
  statusBadge: string;
  maturity: ProjectMaturity;
  lastUpdated: string;
  personalContribution?: string;
  accentColor: Project['accentColor'];
  interactiveDemoType: InteractiveDemoType;
  links: Project['links'];
  heroMetrics: ProjectMetric[];
  architecturePatternName: string;
  architectureSummary: string;
  searchText: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'client' | 'gateway' | 'service' | 'data' | 'external';
  portOrTech?: string;
}

export interface ArchitectureFlowStep {
  step: string;
  from: string;
  to: string;
  protocol: string;
  description: string;
}

export interface TechDecision {
  technology: string;
  category: string;
  rationale: string;
}

export interface EngineeringChallenge {
  title: string;
  symptomOrConstraint: string;
  engineeringSolution: string;
  outcome: string;
}

export interface ProjectRoadmapItem {
  feature: string;
  status: 'Implemented' | 'Planned Next Step';
  notes: string;
}

export interface SdlcPhaseNote {
  phase:
    | 'Requirements'
    | 'Design'
    | 'Implementation'
    | 'Testing'
    | 'CI/CD'
    | 'Deployment'
    | 'Monitoring'
    | 'Maintenance';
  summary: string;
  status: 'Done' | 'Designed only' | 'Simulated' | 'Not applicable';
}

export interface ServiceSpec {
  name: string;
  responsibility: string;
  ownsData: string;
  exposes: string;
  techStack: string;
}

export interface SystemDesignNotes {
  requirements: {
    functional: string[];
    nonFunctional: string[];
  };
  dataModel: string;
  apiDesign: string[];
  scaling: string[];
  failureHandling: string[];
  tradeoffs: {
    decision: string;
    chosen: string;
    rejected: string;
    reason: string;
  }[];
  services?: ServiceSpec[];
}

export interface DataStructureSpec {
  requirement: string;
  structure: string;
  typescriptSignature: string;
  complexity: string;
  rationale: string;
}

export interface ProjectCaseStudy {
  problem: {
    headline: string;
    context: string;
    painPoints: string[];
  };
  solution: {
    headline: string;
    summary: string;
    keyCapabilities: string[];
  };
  architecture: {
    patternName: string;
    summary: string;
    nodes: ArchitectureNode[];
    flows: ArchitectureFlowStep[];
  };
  technologyDecisions: TechDecision[];
  engineeringChallenges: EngineeringChallenge[];
  results: {
    summary: string;
    metrics: ProjectMetric[];
  };
  limitationsAndNextSteps: {
    limitations: string[];
    roadmap: ProjectRoadmapItem[];
  };
  personalContribution?: string;
  testingAndValidation?: string[];
  sdlc?: SdlcPhaseNote[];
  systemDesign?: SystemDesignNotes;
  algorithms?: DataStructureSpec[];
}

export interface Project {
  slug: ProjectSlug;
  order: number;
  featured: boolean;
  featuredRank?: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  tagline: string;
  primaryDomain: ProjectDomain;
  domains: ProjectDomain[];
  tags: string[];
  statusBadge: string;
  maturity: ProjectMaturity;
  lastUpdated: string;
  personalContribution?: string;
  accentColor: 'indigo' | 'cyan' | 'emerald' | 'violet' | 'amber';
  interactiveDemoType: InteractiveDemoType;
  links: {
    github?: string;
    githubLabel?: string;
    liveDemo?: string;
    secondaryDemo?: string;
    secondaryDemoLabel?: string;
    paperUrl?: string;
    paperPdfUrl?: string;
  };
  heroMetrics: ProjectMetric[];
  caseStudy: ProjectCaseStudy;
}

export type SkillDomainId =
  | 'ai-cv-dl'
  | 'backend-enterprise'
  | 'data-dbms-analytics'
  | 'frontend-interactive'
  | 'devops-quality'
  | 'mba-strategy-pm';

export interface SkillItem {
  name: string;
  roleContext: string;
  appliedInProjects?: ProjectSlug[];
  appliedInExperience?: string[];
  isCoreHighlight?: boolean;
}

export interface SkillCategory {
  id: SkillDomainId;
  title: string;
  subtitle: string;
  iconName: string;
  accent: string;
  description: string;
  skills: SkillItem[];
}

export interface TimelineItem {
  id: string;
  category: 'experience' | 'education' | 'leadership';
  roleOrDegree: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  technologies: string[];
  link?: { label: string; url: string };
}

export interface ModelBenchmarkRow {
  model: string;
  roleInStudy: string;
  precision: number;
  mAP50: number;
  mAP50_95: number;
  fpsCpuOrEdge: number;
  smallObjectCapability: 'Low' | 'Moderate' | 'High' | 'Very High';
  verdict: string;
}

export interface ResearchPublication {
  id: string;
  uin: string;
  issn: string;
  title: string;
  shortTitle: string;
  authors: string[];
  journal: string;
  volumeIssue: string;
  date: string;
  publicationUrl: string;
  pdfDownloadUrl: string;
  abstract: string;
  researchQuestion: string;
  datasetDetails: string;
  methodologySteps: {
    step: string;
    title: string;
    detail: string;
  }[];
  benchmarks: ModelBenchmarkRow[];
  keyFindings: string[];
  limitations: string[];
}
