import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "speedometer",
  "order": 16,
  "featured": false,
  "title": "Speedometer — Windows 11 Network & System Monitor",
  "shortTitle": "Speedometer",
  "subtitle": "Python · Windows Network Adapter Counters · Portable EXE & Installer",
  "tagline": "Lightweight TrafficMonitor-inspired Windows 11 taskbar strip displaying real-time upload/download throughput from native adapter counters alongside CPU and memory utilization.",
  "primaryDomain": "Android & Desktop",
  "domains": [
    "Android & Desktop"
  ],
  "tags": [
    "Python",
    "Windows 11",
    "System Monitor",
    "GitHub Releases"
  ],
  "statusBadge": "Windows Release Available",
  "maturity": "Deployed",
  "lastUpdated": "2026-11-27",
  "accentColor": "cyan",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/SPEEDOMETER",
    "liveDemo": "https://github.com/drkanurag/SPEEDOMETER/releases",
    "secondaryDemoLabel": "GitHub Releases"
  },
  "heroMetrics": [
    {
      "label": "Packaging",
      "value": "EXE + Setup",
      "detail": "Standalone Speedometer.exe & Speedometer-Setup.exe installer",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/SPEEDOMETER/releases"
    },
    {
      "label": "Measurement Source",
      "value": "OS Counters",
      "detail": "Reads Windows network adapter counters — not synthetic speed tests",
      "evidenceStatus": "documented"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Synthetic browser speed tests waste bandwidth and do not show continuous live adapter usage.",
      "context": "Windows 11 users often want a compact taskbar-aligned throughput and resource monitor without installing heavy suites.",
      "painPoints": [
        "Running Python scripts manually is inconvenient for everyday desktop use.",
        "Users need live upload/download rates and historical traffic statistics at a glance."
      ]
    },
    "solution": {
      "headline": "A packaged Windows 11 taskbar utility reading real OS network counters.",
      "summary": "Provides both a portable executable and an installer on GitHub Releases with window skins, taskbar alignment, connection details, and historical traffic statistics.",
      "keyCapabilities": [
        "Real-time upload/download throughput from Windows network adapter counters.",
        "Live CPU and memory utilization in a taskbar-sized strip.",
        "Portable `.exe` and `%LOCALAPPDATA%` installer via GitHub Releases."
      ]
    },
    "architecture": {
      "patternName": "Standalone Packaged Desktop Utility",
      "summary": "Polls native Windows adapter counters and renders a compact always-accessible overlay.",
      "nodes": [
        {
          "id": "sp-app",
          "label": "Speedometer Desktop UI",
          "sublabel": "Taskbar Strip · System Tray · History",
          "layer": "client"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Windows Counters",
          "to": "Taskbar Strip",
          "protocol": "Local OS Polling",
          "description": "Calculates live throughput deltas without sending traffic."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Native Adapter Counters",
        "category": "Telemetry",
        "rationale": "Zero synthetic bandwidth consumption and accurate reflection of real app traffic."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Zero-Dependency End-User Distribution",
        "symptomOrConstraint": "Most Windows users do not have a local Python runtime configured.",
        "engineeringSolution": "Packaged standalone portable `Speedometer.exe` and `Speedometer-Setup.exe` published on GitHub Releases.",
        "outcome": "Double-click launch on Windows 11 with no manual Python setup."
      }
    ],
    "results": {
      "summary": "Published Windows 11 desktop utility with portable and installer releases.",
      "metrics": [
        {
          "label": "Distribution",
          "value": "GitHub Releases",
          "detail": "Portable EXE and Windows Installer",
          "evidenceStatus": "documented"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Built specifically for Windows 11 taskbar and adapter counters."
      ],
      "roadmap": [
        {
          "feature": "Taskbar strip, tray menu, skins & releases",
          "status": "Implemented",
          "notes": "Published on GitHub Releases."
        }
      ]
    }
  }
};

export default project;
