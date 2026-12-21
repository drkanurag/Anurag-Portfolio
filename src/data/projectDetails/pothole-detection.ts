import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "pothole-detection",
  "order": 9,
  "featured": false,
  "title": "Pothole Detection — YOLO11 Local Microservices Pipeline",
  "shortTitle": "Pothole Detection",
  "subtitle": "Python 3.11 · Ultralytics YOLO11 · 4 Local Microservices · Docker Compose",
  "tagline": "Modular YOLO11 pothole detection system composed of four local microservices (API gateway, inference, dataset validation, and queued model training) with strict dataset preparation guards.",
  "primaryDomain": "AI & Machine Learning",
  "domains": [
    "AI & Machine Learning",
    "Backend & Microservices"
  ],
  "tags": [
    "Python 3.11",
    "YOLO11",
    "Ultralytics",
    "FastAPI",
    "Docker Compose",
    "Computer Vision"
  ],
  "statusBadge": "Prototype · Microservices",
  "maturity": "Prototype",
  "lastUpdated": "2026-11-08",
  "accentColor": "cyan",
  "interactiveDemoType": "architecture-overview",
  "links": {
    "github": "https://github.com/drkanurag/Pothole_Detection_Project"
  },
  "heroMetrics": [
    {
      "label": "Model Family",
      "value": "YOLO11",
      "detail": "Ultralytics one-class pothole detection pipeline",
      "evidenceStatus": "documented",
      "evidenceUrl": "https://github.com/drkanurag/Pothole_Detection_Project#readme"
    },
    {
      "label": "Services",
      "value": "4 Services",
      "detail": "Gateway (:8000), Inference, Dataset (:8002), Training (:8003)",
      "evidenceStatus": "documented"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Bundling dataset prep, training jobs, and image inference into one script makes iteration fragile.",
      "context": "Mixed-source pothole datasets often have mismatched label formats and folder structures.",
      "painPoints": [
        "Incompatible multi-class archives corrupt single-class pothole training if merged blindly.",
        "Training jobs should be decoupled from synchronous detection endpoints."
      ]
    },
    "solution": {
      "headline": "Four decoupled services separating dataset validation, queued CPU training, inference, and API gateway routing.",
      "summary": "Separates compatible one-class pothole datasets from excluded archives, exposes validation checks via `:8002/dataset/summary`, queues training jobs via `:8003/jobs`, and serves detections at `:8000/api/v1/detect`.",
      "keyCapabilities": [
        "Dataset preparation script validates YOLO coordinates and refuses to overwrite existing files.",
        "Excludes incompatible multi-class and image-level archives from the one-class model.",
        "Docker Compose orchestration for Gateway, Inference, Dataset, and Training APIs."
      ]
    },
    "architecture": {
      "patternName": "4-Service Local ML Microservices Architecture",
      "summary": "Separates dataset auditing, training orchestration, and inference behind a gateway.",
      "nodes": [
        {
          "id": "pd-gw",
          "label": "API Gateway",
          "sublabel": "POST /api/v1/detect",
          "layer": "gateway",
          "portOrTech": "Port 8000"
        },
        {
          "id": "pd-inf",
          "label": "Inference Service",
          "sublabel": "Loads MODEL_PATH best.pt",
          "layer": "service"
        },
        {
          "id": "pd-ds",
          "label": "Dataset Service",
          "sublabel": "YOLO label & pair validation",
          "layer": "service",
          "portOrTech": "Port 8002"
        },
        {
          "id": "pd-tr",
          "label": "Training Jobs Service",
          "sublabel": "Queued YOLO11 runs (CPU default)",
          "layer": "service",
          "portOrTech": "Port 8003"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "Dataset Service",
          "to": "Training Jobs Service",
          "protocol": "HTTP JSON",
          "description": "Audits dataset splits before kicking off a queued training job."
        },
        {
          "step": "02",
          "from": "API Gateway",
          "to": "Inference Service",
          "protocol": "Multipart Image",
          "description": "Routes uploaded road photos for bounding-box detection."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "Ultralytics YOLO11",
        "category": "Computer Vision",
        "rationale": "Streamlined training, evaluation, and prediction workflow for single-class detection."
      },
      {
        "technology": "Separate Dataset Validation Guard",
        "category": "Data Quality",
        "rationale": "Prevents mixing incompatible annotations into the default pothole-only model."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Heterogeneous Archive Formats",
        "symptomOrConstraint": "Four provided archives contained mixed labels (pothole-only boxes, multi-class boxes, and unboxed folders).",
        "engineeringSolution": "Used `scripts/prepare_dataset.py` to include only compatible one-class detection data while documenting excluded archives.",
        "outcome": "Clean, repeatable dataset preparation without silent label corruption."
      }
    ],
    "results": {
      "summary": "Reproducible local microservices repository for dataset validation, YOLO11 training, and inference.",
      "metrics": [
        {
          "label": "Service Count",
          "value": "4 Local APIs",
          "detail": "Gateway, Inference, Dataset, Queued Training",
          "evidenceStatus": "documented"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Training defaults to CPU in Docker Compose and requires local execution for full runs.",
        "Inference requires a trained `best.pt` checkpoint from a training run."
      ],
      "roadmap": [
        {
          "feature": "Dataset guard, 4-service Docker Compose stack & CLI tools",
          "status": "Implemented",
          "notes": "Complete in repository."
        },
        {
          "feature": "Publish verified validation mAP report after full GPU training",
          "status": "Planned Next Step",
          "notes": "Add reproducible metrics once trained on GPU."
        }
      ]
    }
  }
};

export default project;
