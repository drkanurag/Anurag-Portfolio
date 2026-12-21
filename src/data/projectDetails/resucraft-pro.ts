import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "resucraft-pro",
  "order": 14,
  "featured": false,
  "title": "ResuCraft Pro — Interactive ATS Resume Builder",
  "shortTitle": "ResuCraft Pro",
  "subtitle": "Frontend Engineering · Live Document Preview · Print/PDF Styling",
  "tagline": "Interactive browser-based resume builder with live two-pane editing, structured section management, and clean print-to-PDF formatting.",
  "primaryDomain": "Full-Stack Development",
  "domains": [
    "Full-Stack Development"
  ],
  "tags": [
    "JavaScript ES6+",
    "HTML5",
    "CSS3",
    "DOM State Management",
    "Print CSS"
  ],
  "statusBadge": "Live Web App",
  "accentColor": "amber",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/ResumeBuilder",
    "liveDemo": "https://drkanurag.github.io/ResumeBuilder/"
  },
  "heroMetrics": [
    {
      "label": "Preview Latency",
      "value": "0 ms Instant",
      "detail": "Real-time reactive DOM synchronization",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Formatting clean, ATS-friendly single-page resumes in word processors is tedious and error-prone.",
      "context": "Students and engineers need a fast, zero-signup tool to structure experience, education, and skills with predictable PDF output.",
      "painPoints": [
        "Manual margin and alignment adjustments break whenever a bullet point is added."
      ]
    },
    "solution": {
      "headline": "A reactive client-side resume builder with structured form inputs and print-calibrated CSS.",
      "summary": "Synchronizes structured form sections directly to a live A4 preview pane for instant PDF printing.",
      "keyCapabilities": [
        "Live split-pane editing and instant browser PDF export."
      ]
    },
    "architecture": {
      "patternName": "Client-Side Reactive State to Print-Media Renderer",
      "summary": "Maps form state directly to print-optimized semantic HTML.",
      "nodes": [
        {
          "id": "rc-ui",
          "label": "Editor & Live A4 Preview",
          "sublabel": "HTML5 / CSS3 / JS",
          "layer": "client"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Form State",
          "to": "A4 Preview",
          "protocol": "DOM Sync",
          "description": "Updates layout in real time."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Vanilla JS + Print Media Queries",
        "category": "Frontend",
        "rationale": "Zero external runtime overhead and deterministic PDF pagination."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Consistent Page Margins Across Browsers",
        "symptomOrConstraint": "Browser print dialogs inject varying default headers and margins.",
        "engineeringSolution": "Applied `@page` CSS rules and standardized A4 aspect-ratio containers.",
        "outcome": "Crisp PDF exports directly from the browser."
      }
    ],
    "results": {
      "summary": "Lightweight, zero-dependency resume builder deployed on GitHub Pages.",
      "metrics": [
        {
          "label": "Runtime Footprint",
          "value": "Zero-Dep JS",
          "detail": "Instant load on mobile and desktop",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Single-device browser state."
      ],
      "roadmap": [
        {
          "feature": "Split-Pane Resume Editor & PDF Export",
          "status": "Implemented",
          "notes": "Live on GitHub Pages."
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-10"
};

export default project;
