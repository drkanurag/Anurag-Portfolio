import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "charge-canvas",
  "order": 15,
  "featured": false,
  "title": "VOLTHERE (Charge Canvas) — Native Android Charging Dashboard",
  "shortTitle": "Charge Canvas",
  "subtitle": "Kotlin · Native Android · BatteryManager Telemetry · Device-Local",
  "tagline": "Deliberately device-local Kotlin Android charging dashboard reading live voltage, current, battery-side power, and a locally learned time-to-full estimate with zero network permissions.",
  "primaryDomain": "Android & Desktop",
  "domains": [
    "Android & Desktop"
  ],
  "tags": [
    "Kotlin",
    "Android",
    "BatteryManager",
    "Local-First"
  ],
  "statusBadge": "Native Android App",
  "maturity": "Prototype",
  "lastUpdated": "2026-11-27",
  "accentColor": "emerald",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/VOLTHERE"
  },
  "heroMetrics": [
    {
      "label": "Privacy Model",
      "value": "Offline-Only",
      "detail": "Zero account, server, or network permissions",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/VOLTHERE#readme"
    },
    {
      "label": "Target OS",
      "value": "Android 8.0+",
      "detail": "Built with Kotlin in Android Studio",
      "evidenceStatus": "documented"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Charging utilities often demand unnecessary network access or hide hardware-level telemetry limitations.",
      "context": "Android exposes battery-side readings rather than USB-PD negotiated adapter wattage, and OEMs restrict background activity launches.",
      "painPoints": [
        "Over-engineered apps add accounts and cloud servers for local sensor data.",
        "Unavailable driver readings should display honestly instead of fabricated values."
      ]
    },
    "solution": {
      "headline": "A privacy-first Kotlin charging dashboard with honest platform boundaries.",
      "summary": "Reads voltage, current, and charging state from Android `BatteryManager`, calculates battery-side power, learns a local time-to-full estimate as percentage advances, and displays `—` whenever hardware drivers omit a reading.",
      "keyCapabilities": [
        "Live battery voltage, current, battery-side charging power, and level (`xx.xx%`).",
        "Device-local operation with zero network permissions.",
        "Transparent documentation of OEM background-launch and Always-On Display limits."
      ]
    },
    "architecture": {
      "patternName": "Single-Device Android Sensor App",
      "summary": "Direct local integration with Android BatteryManager and notifications fallback.",
      "nodes": [
        {
          "id": "cc-app",
          "label": "Charge Canvas (Kotlin)",
          "sublabel": "BatteryManager → Local Telemetry UI",
          "layer": "client"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "BatteryManager",
          "to": "Charge Canvas UI",
          "protocol": "Android System API",
          "description": "Streams voltage/current readings locally without external servers."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Kotlin + Zero Network Permissions",
        "category": "Android",
        "rationale": "Keeps the app lightweight, private, and free of unnecessary microservices."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Honest Driver & OEM Boundaries",
        "symptomOrConstraint": "Not all Android handsets report decimal capacity or allow automatic wake-on-charge.",
        "engineeringSolution": "Displays `—` for missing readings and provides a notification tap-to-open fallback.",
        "outcome": "Reliable, honest behavior across diverse Android hardware."
      }
    ],
    "results": {
      "summary": "Open-source Kotlin Android project built without cloud dependencies.",
      "metrics": [
        {
          "label": "Network Permissions",
          "value": "None",
          "detail": "100% device-local telemetry",
          "evidenceStatus": "documented"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Cannot replace system low-power Always-On Display or bypass OEM background-launch restrictions.",
        "Reports battery-side rather than USB-PD negotiated adapter-side voltage/current."
      ],
      "roadmap": [
        {
          "feature": "Live charging dashboard & honest fallback states",
          "status": "Implemented",
          "notes": "Available on GitHub."
        }
      ]
    }
  }
};

export default project;
