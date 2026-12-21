import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "omniword-studio",
  "order": 12,
  "featured": false,
  "title": "OmniWord Studio — Enterprise Word 365 Processor, Super-Notepad & Kanban Suite",
  "shortTitle": "OmniWord Studio",
  "subtitle": "React 18 · Python 3.13 & Flask · SQLite3 · Pure-JS DOCX/PDF Engine · Pyodide WASM",
  "tagline": "All-in-one document engineering and productivity platform unifying a 6-tab Word 365 WYSIWYG processor, custom CRC32/PKZIP .DOCX exporter, Python/Markdown Super-Notepad, and Kanban/Pomodoro suite.",
  "primaryDomain": "Full-Stack Development",
  "domains": [
    "Full-Stack Development",
    "Backend & Microservices"
  ],
  "tags": [
    "React 18",
    "Python 3.13",
    "Flask",
    "SQLite3",
    "Pyodide WASM",
    "OpenXML (.DOCX)",
    "KaTeX / Mermaid / Chart.js"
  ],
  "statusBadge": "Full-Stack React + Python 3.13 + WASM",
  "accentColor": "indigo",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/to-do-list",
    "secondaryDemo": "https://raw.githack.com/drkanurag/to-do-list/main/index.html",
    "secondaryDemoLabel": "Instant CDN Launch"
  },
  "heroMetrics": [
    {
      "label": "Export Formats",
      "value": "6 Formats",
      "detail": ".DOCX (OpenXML PKZIP), .DOC, .PDF, .MD, .HTML, .TXT",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Workspaces",
      "value": "4-in-1 Suite",
      "detail": "Word 365 Ribbon, Developer Super-Notepad, Kanban Board & Bento Dashboard",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Developers and analysts juggle separate tools for rich document authoring, code/math notes, and task management.",
      "context": "Browser-based to-do and note apps rarely support real binary `.docx` OpenXML generation, embedded LaTeX/Mermaid diagrams, and live Python execution in a single unified workspace.",
      "painPoints": [
        "Client-side editors often export fake HTML-renamed `.doc` files that fail strict Word 365 OpenXML validation.",
        "Static web deployments cannot execute Python data science snippets without a WebAssembly fallback."
      ]
    },
    "solution": {
      "headline": "A unified Fluent 2 workspace with a pure-JS PKZIP OpenXML `.docx` generator, Python/Pyodide code runner, and SQLite3 backend.",
      "summary": "Built with React 18 and backed by Python 3.13 Flask + SQLite3 (`server.py`) with automatic fallback to in-browser Pyodide WebAssembly and LocalStorage on GitHub Pages.",
      "keyCapabilities": [
        "6-tab Office Ribbon WYSIWYG processor with A4/Letter pagination, KaTeX math, Mermaid diagrams, and Chart.js visualizations.",
        "Custom pure-JS CRC32 + PKZIP OpenXML `.docx` generator (`exportUtils.js`) and high-DPI PDF export.",
        "Developer Super-Notepad with live GFM Markdown split view and Python 3.13 / ES2024 code execution.",
        "3-column Kanban board, 25/5 Pomodoro timer, and Web Audio API procedural focus soundscapes."
      ]
    },
    "architecture": {
      "patternName": "React 18 Fluent Workspace + Python Flask/SQLite3 + Pyodide WASM Fallback",
      "summary": "Synchronizes documents and Kanban state to SQLite3 when connected to `server.py`, or locally in browser storage with WASM Python execution.",
      "nodes": [
        {
          "id": "ow-ui",
          "label": "Fluent 2 Bento & Ribbon UI",
          "sublabel": "Word 365 · Super-Notepad · Kanban",
          "layer": "client"
        },
        {
          "id": "ow-exp",
          "label": "Pure-JS OpenXML Engine",
          "sublabel": "CRC32 + PKZIP .DOCX & PDF Builder",
          "layer": "client"
        },
        {
          "id": "ow-py",
          "label": "Python 3.13 Flask + SQLite3",
          "sublabel": "server.py + Pyodide WASM Fallback",
          "layer": "service"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Fluent 2 Bento & Ribbon UI",
          "to": "Pure-JS OpenXML Engine",
          "protocol": "Binary PKZIP Packaging",
          "description": "Packages `word/document.xml`, styles, and relationships into a standards-compliant `.docx` archive."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Custom CRC32 + PKZIP OpenXML (.docx) Generator",
        "category": "Document Engineering",
        "rationale": "Generates genuine binary `.docx` archives directly in the browser with zero external binary dependencies."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Executing Python + Matplotlib Code Blocks on Static Hosting",
        "symptomOrConstraint": "Visitors opening the GitHub Pages link do not have a local Python Flask server running.",
        "engineeringSolution": "Integrated an automatic runtime bridge that routes execution to `server.py` locally and seamlessly switches to Pyodide WebAssembly in the browser.",
        "outcome": "Full Python execution works everywhere with zero user setup."
      }
    ],
    "results": {
      "summary": "All 7 engineering deliverables (D1–D7) completed and deployed to GitHub Pages.",
      "metrics": [
        {
          "label": "Deliverables",
          "value": "7 / 7 Complete",
          "detail": "Word Processor, DOCX Engine, Studios, Notepad, Kanban, Bento, Backend",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Real-time multi-user CRDT cursor collaboration is not yet enabled on the static mode."
      ],
      "roadmap": [
        {
          "feature": "Word 365 Processor, OpenXML Exporter, Python Notepad & Kanban",
          "status": "Implemented",
          "notes": "Live on GitHub Pages."
        }
      ]
    }
  },
  "maturity": "Deployed",
  "lastUpdated": "2026-10-25"
};

export default project;
