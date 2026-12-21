import type { SkillCategory } from '../types/portfolio';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'ai-cv-dl',
    title: 'AI, Machine Learning & Computer Vision',
    subtitle: 'Object Detection · Ensembles · Image Processing',
    iconName: 'BrainCircuit',
    accent: 'cyan',
    description:
      'Building and evaluating computer vision pipelines, ensemble detectors, and honest ML experiments with clear limitations.',
    skills: [
      {
        name: 'Python (3.10–3.13)',
        roleContext: 'CV inference, Airflow DAGs, FastAPI services, and desktop utilities',
        appliedInProjects: [
          'drishya-ai-labs',
          'roadvision-ai',
          'india-weather-pipeline',
          'pothole-detection',
          'speedometer',
        ],
        isCoreHighlight: true,
      },
      {
        name: 'YOLOv8 / YOLO11 & Weighted Boxes Fusion (WBF)',
        roleContext: 'Dual-model specialist ensemble in RoadVision AI and YOLO11 microservices in Pothole Detection',
        appliedInProjects: ['roadvision-ai', 'pothole-detection'],
        isCoreHighlight: true,
      },
      {
        name: 'TensorFlow & SSD MobileNet v2',
        roleContext: 'Transfer learning on 600-image CCTV weapon dataset (IJCRT2305259)',
        appliedInProjects: ['blume-research'],
        isCoreHighlight: true,
      },
      {
        name: 'OpenCV & Morphological Analysis',
        roleContext: 'Black-Hat fissure extraction, rim-gradient analysis, and preprocessing',
        appliedInProjects: ['roadvision-ai', 'blume-research'],
      },
      {
        name: 'ONNX Runtime (CPU Execution)',
        roleContext: 'Portable CPU inference serving without discrete GPU requirements',
        appliedInProjects: ['roadvision-ai'],
      },
      {
        name: 'PyTorch & Evaluation Discipline',
        roleContext: 'Model training pipelines and honest gating (disabling failing classifiers as in Drishya)',
        appliedInProjects: ['drishya-ai-labs', 'pothole-detection'],
      },
    ],
  },
  {
    id: 'data-dbms-analytics',
    title: 'Data Engineering, Databases & Analytics',
    subtitle: 'Apache Airflow · PostgreSQL · RLS/CLS · Metabase',
    iconName: 'Database',
    accent: 'emerald',
    description:
      'Designing batch and micro-batch ingestion pipelines, normalized relational schemas, full-text search indexes, and BI dashboards.',
    skills: [
      {
        name: 'Apache Airflow 2.9',
        roleContext: 'Daily batch and 15-minute micro-batch DAGs across 8 Indian cities',
        appliedInProjects: ['india-weather-pipeline'],
        isCoreHighlight: true,
      },
      {
        name: 'PostgreSQL (15 / 18) & PL/pgSQL',
        roleContext: '3NF schemas, Alembic migrations, restricted runtime roles, B-tree & GIN full-text search',
        appliedInProjects: [
          'drishya-ai-labs',
          'india-weather-pipeline',
          'mobiquenza',
          'rooted-food-platform',
        ],
        isCoreHighlight: true,
      },
      {
        name: 'Row-Level & Column-Level Security (RLS/CLS)',
        roleContext: 'Multi-role governance patterns across DataLens and restricted DB roles in Drishya',
        appliedInProjects: ['datalens-global', 'drishya-ai-labs'],
        isCoreHighlight: true,
      },
      {
        name: 'Metabase & Plotly.js Dashboards',
        roleContext: 'Environmental intelligence BI dashboards and surplus-food KPI tracking',
        appliedInProjects: ['india-weather-pipeline', 'rooted-food-platform', 'datalens-global'],
      },
      {
        name: 'Pandas, NumPy & CSV Snapshots',
        roleContext: 'Data cleaning, transformation, and archival snapshot pipelines',
        appliedInProjects: ['india-weather-pipeline', 'rooted-food-platform', 'blume-research'],
      },
    ],
  },
  {
    id: 'backend-enterprise',
    title: 'Backend, APIs & Microservices',
    subtitle: 'Java · Spring Boot · FastAPI · Fastify',
    iconName: 'Server',
    accent: 'indigo',
    description:
      'Developing enterprise Java services and modular Python/TypeScript microservice gateways with strict API boundaries.',
    skills: [
      {
        name: 'Core Java & Spring Boot',
        roleContext: 'Enterprise web applications and RESTful APIs at Mphasis',
        appliedInExperience: ['mphasis-ase'],
        isCoreHighlight: true,
      },
      {
        name: 'FastAPI & Pydantic',
        roleContext: 'Multi-service API gateways across RoadVision, DataLens, Weather Pipeline, and Pothole Detection',
        appliedInProjects: [
          'roadvision-ai',
          'india-weather-pipeline',
          'datalens-global',
          'pothole-detection',
        ],
        isCoreHighlight: true,
      },
      {
        name: 'Fastify & Node.js Gateway',
        roleContext: 'Gateway + Catalog, Identity, and Offers microservices in MOBIQUENZA',
        appliedInProjects: ['mobiquenza'],
        isCoreHighlight: true,
      },
      {
        name: 'JSP, Servlets & Apache Tomcat',
        roleContext: 'Maintained enterprise web modules during tenure at Mphasis',
        appliedInExperience: ['mphasis-ase'],
      },
      {
        name: 'REST Contracts & Security Controls',
        roleContext: 'Host allowlists, scrypt password hashing, honeypots, and least-privilege DB roles',
        appliedInProjects: ['mobiquenza', 'drishya-ai-labs', 'aether-weather'],
      },
    ],
  },
  {
    id: 'frontend-interactive',
    title: 'Frontend, Mobile & Desktop Apps',
    subtitle: 'React · Next.js · TypeScript · Kotlin Android',
    iconName: 'Layout',
    accent: 'violet',
    description:
      'Building accessible, responsive web interfaces alongside native Android and Windows desktop utilities.',
    skills: [
      {
        name: 'React 18 / 19 & TypeScript',
        roleContext: 'Portfolio, MOBIQUENZA storefront, and Weather Pipeline web UI',
        appliedInProjects: ['mobiquenza', 'india-weather-pipeline', 'moviestars', 'omniword-studio'],
        isCoreHighlight: true,
      },
      {
        name: 'Next.js & Tailwind CSS',
        roleContext: 'Cinema discovery app (MovieStars) and Environmental Intelligence UI',
        appliedInProjects: ['moviestars', 'india-weather-pipeline'],
        isCoreHighlight: true,
      },
      {
        name: 'Kotlin & Android BatteryManager',
        roleContext: 'Device-local charging telemetry app (VOLTHERE / Charge Canvas)',
        appliedInProjects: ['charge-canvas'],
      },
      {
        name: 'Data Structures in Practice',
        roleContext: 'LRU Cache, Trie, and spatial lookups illustrated in AETHER',
        appliedInProjects: ['aether-weather'],
      },
      {
        name: 'Python Desktop Packaging',
        roleContext: 'Windows 11 network/system monitor distributed as portable EXE and installer',
        appliedInProjects: ['speedometer'],
      },
    ],
  },
  {
    id: 'devops-quality',
    title: 'DevOps, Testing & Engineering Quality',
    subtitle: 'Docker Compose · GitHub Actions · Vitest · Playwright',
    iconName: 'ShieldCheck',
    accent: 'cyan',
    description:
      'Containerized local orchestration, automated CI gates, accessibility auditing, and reproducible builds.',
    skills: [
      {
        name: 'Docker & Docker Compose v2',
        roleContext: 'Multi-service orchestration for Drishya, Weather Pipeline, MOBIQUENZA, and Pothole Detection',
        appliedInProjects: [
          'drishya-ai-labs',
          'india-weather-pipeline',
          'mobiquenza',
          'pothole-detection',
        ],
        isCoreHighlight: true,
      },
      {
        name: 'GitHub Actions CI/CD',
        roleContext: 'Automated lint, typecheck, test, build, and deployment validation workflows',
        appliedInProjects: ['zdownloader', 'roadvision-ai', 'aether-weather'],
      },
      {
        name: 'Vitest, Testing Library, Playwright & axe',
        roleContext: 'Unit, component, end-to-end, responsive overflow, and accessibility verification',
      },
    ],
  },
  {
    id: 'mba-strategy-pm',
    title: 'Product Strategy, MBA & Project Management',
    subtitle: 'TAPMI MBA · Critical Path · Stakeholder Reporting',
    iconName: 'Briefcase',
    accent: 'amber',
    description:
      'Bridging engineering implementation with structured scheduling, KPI framing, and operational clarity.',
    skills: [
      {
        name: 'MBA in AI & Data Science (TAPMI)',
        roleContext: 'Current candidate (2026–2028) at AACSB & AMBA accredited TAPMI Manipal',
        appliedInExperience: ['tapmi-mba'],
        isCoreHighlight: true,
      },
      {
        name: 'Microsoft Project & Critical Path Tracking',
        roleContext: 'Multi-workstream schedule planning and variance tracking at MEC Tech',
        appliedInExperience: ['mectech-pm'],
      },
      {
        name: 'Agile / Scrum Delivery',
        roleContext: 'Sprint planning, code reviews, and QA/DevOps coordination at Mphasis',
        appliedInExperience: ['mphasis-ase'],
      },
      {
        name: 'KPI Design & Transparent Scoping',
        roleContext: 'Distinguishing measured metrics, targets, and simulation limits across every project',
        appliedInProjects: ['drishya-ai-labs', 'rooted-food-platform', 'datalens-global'],
      },
    ],
  },
];
