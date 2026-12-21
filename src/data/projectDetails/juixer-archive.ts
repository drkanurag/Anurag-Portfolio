import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "juixer-archive",
  "order": 18,
  "featured": false,
  "title": "JUIXER & Frontend Web Foundations Archive",
  "shortTitle": "JUIXER · Spotify · Shoe UI",
  "subtitle": "Early Frontend Foundations · Responsive Layouts · Mood & Season Recommender",
  "tagline": "Early undergraduate web development projects including JUIXER (mood & season beverage recommender), Spotify UI Clone, and responsive event/product showcases.",
  "primaryDomain": "Full-Stack Development",
  "domains": [
    "Full-Stack Development"
  ],
  "tags": [
    "HTML5",
    "CSS3",
    "JavaScript",
    "Responsive Design",
    "UI Foundations"
  ],
  "statusBadge": "Archived · Source Unavailable",
  "accentColor": "violet",
  "interactiveDemoType": "architecture-overview",
  "links": {},
  "heroMetrics": [
    {
      "label": "Repositories",
      "value": "3 Archive Projects",
      "detail": "juixer, Spotify-Clone, shoe-website",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Building core fluency in semantic HTML, responsive CSS layouts, and interactive DOM manipulation.",
      "context": "Created during B.Tech CSE studies at SRMIST to practice recommendation logic, media player interfaces, and responsive landing pages.",
      "painPoints": [
        "Translating static design concepts into responsive multi-screen layouts without heavy UI frameworks."
      ]
    },
    "solution": {
      "headline": "A collection of foundational web interfaces demonstrating progressive mastery of frontend fundamentals.",
      "summary": "Includes JUIXER (an interactive beverage recommender based on season, mood, and occasion), a Spotify web player clone, and a responsive showcase website.",
      "keyCapabilities": [
        "JUIXER (archived repository — currently unavailable on GitHub): Rule-based recommendation engine matching drinks to season, emotional state, and occasion.",
        "Spotify Clone (archived repository — currently unavailable on GitHub): Interactive audio player, playlist management, and responsive layout.",
        "Shoe Website (`github.com/drkanurag/shoe-website`): Clean responsive HTML/CSS showcase."
      ]
    },
    "architecture": {
      "patternName": "Static Multi-Page & DOM Event Architecture",
      "summary": "Pure HTML5, CSS3 Flexbox/Grid, and modular vanilla JavaScript event handlers.",
      "nodes": [
        {
          "id": "jx-ui",
          "label": "Responsive Web Interfaces",
          "sublabel": "HTML5 · CSS3 · Vanilla JS",
          "layer": "client"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "User Input",
          "to": "DOM Renderer",
          "protocol": "Event Listeners",
          "description": "Updates recommendations and audio playback state."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Semantic HTML5 & CSS3 Grid/Flexbox",
        "category": "Core Web",
        "rationale": "Established strong fundamentals prior to adopting React and TypeScript."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Cross-Device Audio Controls & Layout Responsiveness",
        "symptomOrConstraint": "Custom audio timelines and card grids needed to adapt cleanly to mobile viewports.",
        "engineeringSolution": "Used fluid Flexbox layouts and HTML5 Audio API event bindings.",
        "outcome": "Responsive interactive prototypes across desktop and mobile."
      }
    ],
    "results": {
      "summary": "Preserved in the project archive to show the progression from undergraduate web foundations to enterprise AI & microservices systems.",
      "metrics": [
        {
          "label": "Progression",
          "value": "B.Tech Foundations",
          "detail": "Open-source repositories on GitHub",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Static undergraduate prototypes superseded by newer full-stack systems (RoadVision AI, DataLens, Rooted, AETHER)."
      ],
      "roadmap": [
        {
          "feature": "Preserved Open-Source Repositories",
          "status": "Implemented",
          "notes": "Available on GitHub."
        }
      ]
    }
  },
  "maturity": "Archive",
  "lastUpdated": "2023-01-01"
};

export default project;
