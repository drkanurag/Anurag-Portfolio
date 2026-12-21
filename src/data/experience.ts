import type { TimelineItem } from '../types/portfolio';

/**
 * Single source of truth for education, work experience, and leadership.
 * Rendered consistently by ExperienceSection and ResumeModal.
 */
export const TIMELINE_ITEMS: readonly TimelineItem[] = [
  {
    id: 'tapmi-mba',
    category: 'education',
    roleOrDegree: 'MBA in Artificial Intelligence & Data Science',
    organization: 'T. A. Pai Management Institute (TAPMI), Manipal',
    location: 'Manipal, Karnataka, India',
    period: '2026 – 2028',
    badge: 'In Progress · AACSB & AMBA Accredited',
    summary:
      'Pursuing a specialized MBA in Artificial Intelligence & Data Science, combining software engineering with applied machine learning, data engineering, governance, and business decision-making.',
    highlights: [
      'Architecting end-to-end systems spanning industrial alarm intelligence (Drishya), environmental data pipelines (Airflow + PostgreSQL), and microservices platforms (MOBIQUENZA, DataLens, Rooted).',
      'Focusing on applied ML evaluation, relational data architecture, KPI design, and product strategy.',
    ],
    metrics: [
      { label: 'Status', value: 'In Progress' },
      { label: 'Accreditation', value: 'AACSB & AMBA' },
    ],
    technologies: ['AI Strategy', 'PostgreSQL', 'Python', 'Apache Airflow', 'Data Governance'],
  },
  {
    id: 'mectech-pm',
    category: 'experience',
    roleOrDegree: 'Computer Associate — Project Management & Planning',
    organization: 'MEC Tech Engineering Solutions',
    location: 'West Delhi, India',
    period: 'Jul 2023 – Nov 2024 & Feb 2025 – Aug 2025',
    badge: 'Project Management',
    summary:
      'Coordinated multi-workstream engineering schedules, milestone tracking, and standardized operational reporting across project teams.',
    highlights: [
      'Planned and maintained multi-workstream engineering schedules using Microsoft Project, tracking dependencies, critical paths, and delivery milestones.',
      'Reviewed milestones continuously to surface schedule variance and execution gaps early.',
      'Prepared stakeholder briefings and progress decks for project review sessions.',
      'Standardized operational records using Word, Excel, and AI-assisted documentation workflows (owner-reported +18% reporting consistency).',
    ],
    metrics: [
      { label: 'Methodology', value: 'Critical Path (CPM)' },
      { label: 'Tenure', value: '22 months total' },
    ],
    technologies: ['Microsoft Project', 'Excel', 'PowerPoint', 'Stakeholder Reporting'],
  },
  {
    id: 'mphasis-ase',
    category: 'experience',
    roleOrDegree: 'Associate Software Engineer',
    organization: 'Mphasis',
    location: 'Pune, Maharashtra, India',
    period: 'Dec 2024 – Feb 2025',
    badge: 'Java & Spring Boot',
    summary:
      'Engineered and maintained enterprise Java web applications and RESTful APIs within Agile cross-functional delivery teams.',
    highlights: [
      'Built and maintained enterprise web modules using Core Java, JSP, Servlets, and Spring Boot.',
      'Engineered and integrated RESTful APIs for cross-module communication and backend flows.',
      'Collaborated with QA, UI/UX, and DevOps teams in Agile sprints across development, staging, and release environments.',
    ],
    metrics: [
      { label: 'Location', value: 'Pune, India' },
      { label: 'Stack', value: 'Java · Spring Boot' },
    ],
    technologies: ['Core Java', 'Spring Boot', 'REST APIs', 'JSP & Servlets', 'Apache Tomcat', 'Agile'],
  },
  {
    id: 'srmist-btech',
    category: 'education',
    roleOrDegree: 'B.Tech in Computer Science and Engineering',
    organization: 'SRM Institute of Science and Technology (SRMIST)',
    location: 'Delhi-NCR Campus, Ghaziabad, India',
    period: '2019 – 2023',
    badge: 'Completed · 9.05 CGPA (Distinction)',
    summary:
      'Graduated First Class with Distinction (9.05 / 10 CGPA, 90.50%). Co-authored peer-reviewed computer vision research (BLUME) and mentored student developers.',
    highlights: [
      'Co-authored "BLUME: Behavioral Learning and Understanding in Malfeasance Evaluation" published in IJCRT (Vol. 11, Issue 5, May 2023, Paper ID: IJCRT2305259).',
      'Completed Core Python certification at the Indian School of Ethical Hacking (ISOEH), Apr–Jul 2021.',
    ],
    metrics: [
      { label: 'CGPA', value: '9.05 / 10' },
      { label: 'Percentage', value: '90.50%' },
    ],
    technologies: ['Python', 'Data Structures', 'Deep Learning', 'DBMS', 'Operating Systems'],
    link: {
      label: 'View Published Paper (IJCRT2305259)',
      url: 'https://ijcrt.org/viewfull.php?p_id=IJCRT2305259',
    },
  },
  {
    id: 'mlsa-leadership',
    category: 'leadership',
    roleOrDegree: 'Assistant Club Advisor & Community Volunteer',
    organization: 'Microsoft Learn Student Ambassadors (MLSA) Club SRM · Robin Hood Army · EEES NGO',
    location: 'Delhi-NCR, India',
    period: '2020 – 2023',
    badge: 'Leadership & Volunteering',
    summary:
      'Organized campus technical workshops under the MLSA student club and volunteered on surplus food distribution drives.',
    highlights: [
      'Assistant Club Advisor — MLSA Club SRM: Coordinated coding events, workshops, and peer mentoring.',
      'Volunteer — Robin Hood Army & EEES NGO: Participated in community food redistribution drives that inspired the Rooted platform.',
    ],
    metrics: [
      { label: 'Role', value: 'Assistant Club Advisor' },
      { label: 'Volunteering', value: 'Robin Hood Army · EEES' },
    ],
    technologies: ['Mentorship', 'Workshop Operations', 'Community Impact'],
  },
];
