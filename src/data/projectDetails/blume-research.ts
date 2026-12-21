import type { Project } from '../../types/portfolio';

const project: Project = {
  "slug": "blume-research",
  "order": 7,
  "featured": true,
  "featuredRank": "07",
  "title": "BLUME — Behavioral Learning & Understanding in Malfeasance Evaluation",
  "shortTitle": "BLUME (Published Research)",
  "subtitle": "Peer-Reviewed AI Research (IJCRT) · Deep Learning · Real-Time CCTV Threat Detection",
  "tagline": "Published research paper (IJCRT2305259) engineering a real-time CCTV weapon & anomaly identification system using SSD MobileNet Transfer Learning, multi-architecture benchmarking, and automated Telegram threat alerts.",
  "primaryDomain": "Research",
  "domains": [
    "Research",
    "AI & Machine Learning"
  ],
  "tags": [
    "Published Research (IJCRT)",
    "TensorFlow",
    "SSD MobileNet",
    "YOLOv4",
    "Transfer Learning",
    "CNN",
    "Haar Cascade",
    "Telegram Bot API",
    "Python"
  ],
  "statusBadge": "Peer-Reviewed · IJCRT2305259",
  "accentColor": "violet",
  "interactiveDemoType": "blume-benchmark",
  "links": {
    "paperUrl": "https://ijcrt.org/viewfull.php?p_id=IJCRT2305259",
    "paperPdfUrl": "https://ijcrt.org/paperdownload.php?paper=IJCRT2305259"
  },
  "heroMetrics": [
    {
      "label": "Publication Venue",
      "value": "IJCRT Vol. 11",
      "detail": "Issue 5 (May 2023) · ISSN: 2320-2882 · UIN: IJCRT2305259",
      "evidenceStatus": "published",
      "evidenceUrl": "https://ijcrt.org/viewfull.php?p_id=IJCRT2305259",
      "methodology": "Listed in IJCRT Vol. 11, Issue 5 (May 2023), Paper ID IJCRT2305259."
    },
    {
      "label": "Custom Dataset",
      "value": "600+ Images",
      "detail": "Annotated weapon & threat dataset expanded with geometric/photometric augmentation",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Architectures Compared",
      "value": "4 Models",
      "detail": "Benchmarked Haar Cascade, CNN, YOLO, and SSD MobileNet across mAP & FPS",
      "evidenceStatus": "unverified"
    },
    {
      "label": "Alert Dispatch",
      "value": "Real-Time API",
      "detail": "Automated Telegram Bot API push notifications with bounding-box evidence frames",
      "evidenceStatus": "unverified"
    }
  ],
  "caseStudy": {
    "problem": {
      "headline": "Passive CCTV networks record crimes after the fact because human operators cannot monitor hundreds of feeds simultaneously.",
      "context": "Studies in security operations show that human attention degrades sharply after 20 minutes of watching multi-camera CCTV walls. Consequently, surveillance cameras act as post-incident forensic tools rather than proactive prevention systems. Existing rule-based motion detectors generate excessive false alarms, while heavyweight two-stage detectors fail to meet real-time frame rates on edge surveillance hardware.",
      "painPoints": [
        "Human operator fatigue leads to missed weapon brandishing and anomalous behavioral precursors.",
        "Small objects (handguns, knives) under variable CCTV lighting and angles are difficult to localize at high FPS.",
        "Detection without an automated, low-latency alerting channel fails to shorten emergency response times."
      ]
    },
    "solution": {
      "headline": "End-to-end Transfer Learning surveillance pipeline with SSD MobileNet, behavioral clustering, and instant Telegram dispatch.",
      "summary": "Co-authored and published in the International Journal of Creative Research Thoughts (IJCRT2305259), BLUME implements a real-time CCTV threat detection and reporting framework. We curated and augmented a 600-image dataset of dangerous weapons and anomalous activities, fine-tuned SSD MobileNet via TensorFlow Transfer Learning, benchmarked 4 computer vision paradigms (Haar Cascade, CNN, YOLO, SSD), and integrated automated Telegram Bot API alerting.",
      "keyCapabilities": [
        "Real-time video stream ingestion and frame-level weapon/anomaly localization using TensorFlow SSD MobileNet Transfer Learning.",
        "Rigorous quantitative evaluation across Precision, mAP@0.5, mAP@0.5:0.95, training loss, and validation loss trajectories.",
        "Comparative architectural study benchmarking Haar Cascade, CNN, YOLO, and SSD across accuracy, FPS throughput, and small-object detection.",
        "Behavioral crime pattern analysis module combining classification and clustering with instant Telegram Bot API alert dispatch."
      ]
    },
    "architecture": {
      "patternName": "Real-Time Video Inference & Automated Alerting Pipeline",
      "summary": "Live RTSP/webcam frames are preprocessed, passed through the fine-tuned SSD MobileNet TensorFlow graph, filtered by confidence threshold, and dispatched to security responders via Telegram API.",
      "nodes": [
        {
          "id": "bl-cam",
          "label": "CCTV / RTSP Video Stream",
          "sublabel": "Live Frame Capture & OpenCV Preprocessing",
          "layer": "client",
          "portOrTech": "OpenCV VideoCapture"
        },
        {
          "id": "bl-aug",
          "label": "Augmentation & Tensor Input",
          "sublabel": "300×300 Normalization · Photometric Scaling",
          "layer": "gateway",
          "portOrTech": "TensorFlow Input Pipeline"
        },
        {
          "id": "bl-ssd",
          "label": "SSD MobileNet v2 Detector",
          "sublabel": "Transfer Learning on 600-Image Custom Dataset",
          "layer": "service",
          "portOrTech": "TensorFlow Object Detection"
        },
        {
          "id": "bl-beh",
          "label": "Behavioral Pattern Evaluator",
          "sublabel": "Temporal Persistence & Clustering Verification",
          "layer": "service",
          "portOrTech": "Scikit-Learn / Python"
        },
        {
          "id": "bl-tel",
          "label": "Telegram Alert Dispatcher",
          "sublabel": "Instant Frame Snapshot + Timestamp Notification",
          "layer": "external",
          "portOrTech": "Telegram Bot REST API"
        }
      ],
      "flows": [
        {
          "step": "01",
          "from": "CCTV / RTSP Video Stream",
          "to": "Augmentation & Tensor Input",
          "protocol": "OpenCV BGR → RGB Tensor",
          "description": "Captures continuous video frames, resizes to network input resolution, and normalizes pixel intensities."
        },
        {
          "step": "02",
          "from": "Augmentation & Tensor Input",
          "to": "SSD MobileNet v2 Detector",
          "protocol": "Single-Shot MultiBox Forward Pass",
          "description": "Predicts class probabilities and bounding-box offsets in a single forward pass for real-time speed."
        },
        {
          "step": "03",
          "from": "SSD MobileNet v2 Detector",
          "to": "Behavioral Pattern Evaluator",
          "protocol": "Confidence & NMS Filtering",
          "description": "Verifies detection persistence across consecutive frames to suppress single-frame flicker false alarms."
        },
        {
          "step": "04",
          "from": "Behavioral Pattern Evaluator",
          "to": "Telegram Alert Dispatcher",
          "protocol": "HTTPS POST /sendPhoto",
          "description": "Dispatches annotated threat snapshot, camera ID, and timestamp to authorized security personnel."
        }
      ]
    },
    "technologyDecisions": [
      {
        "technology": "SSD MobileNet + TensorFlow Transfer Learning",
        "category": "Real-Time Object Detection",
        "rationale": "Depthwise separable convolutions in MobileNet paired with Single-Shot MultiBox Detection (SSD) provided the optimal balance between real-time CPU/edge FPS and weapon localization accuracy."
      },
      {
        "technology": "600-Image Custom Dataset + Image Augmentation",
        "category": "Data Engineering",
        "rationale": "Applied horizontal flips, rotation, brightness scaling, and occlusion augmentation to prevent overfitting and generalize across indoor/outdoor CCTV lighting."
      },
      {
        "technology": "Telegram Bot API",
        "category": "Incident Response",
        "rationale": "Enabled zero-cost, encrypted mobile push notifications with embedded bounding-box image evidence in under 1.5 seconds of detection."
      }
    ],
    "engineeringChallenges": [
      {
        "title": "Small-Object Weapon Recall vs Real-Time Frame Rate Trade-off",
        "symptomOrConstraint": "Classical Haar Cascades ran fast but suffered high false-positive rates, whereas heavy two-stage CNNs lagged on live video feeds.",
        "engineeringSolution": "Benchmarked 4 distinct architectures and tuned SSD multi-scale feature maps with hard-negative mining during transfer learning.",
        "outcome": "Achieved stable real-time frame rates with reliable bounding-box precision across variable camera distances."
      }
    ],
    "results": {
      "summary": "Peer-reviewed and published in IJCRT (Volume 11, Issue 5, May 2023, Paper ID: IJCRT2305259), validating real-time automated crime anomaly detection and reporting.",
      "metrics": [
        {
          "label": "Peer-Reviewed Paper",
          "value": "IJCRT2305259",
          "detail": "Published in International Journal of Creative Research Thoughts (ISSN: 2320-2882)",
          "evidenceStatus": "published",
          "evidenceUrl": "https://ijcrt.org/viewfull.php?p_id=IJCRT2305259",
          "methodology": "Listed in IJCRT Vol. 11, Issue 5 (May 2023), Paper ID IJCRT2305259."
        },
        {
          "label": "Training Dataset",
          "value": "600 Base + Aug",
          "detail": "Custom annotated weapon & anomaly corpus evaluated on mAP@0.5 & mAP@0.5:0.95",
          "evidenceStatus": "unverified"
        }
      ]
    },
    "limitationsAndNextSteps": {
      "limitations": [
        "Severe motion blur on low-fps (<10 FPS) legacy CCTV cameras or heavy occlusion in dense crowds reduces small-object recall.",
        "Dataset size (600 base images) covers primary handheld weapons but requires expansion for rare disguised threats."
      ],
      "roadmap": [
        {
          "feature": "SSD MobileNet Transfer Learning + 4-Model Benchmark + Telegram Alerting",
          "status": "Implemented",
          "notes": "Published in IJCRT Vol. 11, Issue 5 (IJCRT2305259)."
        },
        {
          "feature": "Spatio-Temporal Action Transformers (VideoMAE / SlowFast)",
          "status": "Planned Next Step",
          "notes": "Model multi-second human pose sequences to detect violent altercations even when no weapon is visible."
        }
      ]
    },
    "sdlc": [
      {
        "phase": "Requirements",
        "status": "Done",
        "summary": "Defined target detection classes (knives, firearms) and real-time CCTV latency requirements for rapid emergency notification."
      },
      {
        "phase": "Design",
        "status": "Done",
        "summary": "Comparative study of 4 computer vision paradigms (Haar Cascades, Custom CNN, YOLO, and SSD MobileNet v2) to establish the optimal speed vs accuracy frontier."
      },
      {
        "phase": "Implementation",
        "status": "Done",
        "summary": "Trained SSD MobileNet with transfer learning on 600 custom-annotated frames; integrated Python OpenCV pipeline with Telegram Bot API."
      },
      {
        "phase": "Testing",
        "status": "Done",
        "summary": "Benchmarked across mAP@0.5, mAP@0.5:0.95, precision, and inference FPS; documented in published paper IJCRT2305259."
      },
      {
        "phase": "CI/CD",
        "status": "Done",
        "summary": "Codebase hosted and versioned on GitHub with reproducible evaluation notebooks."
      },
      {
        "phase": "Deployment",
        "status": "Done",
        "summary": "Demonstration pipeline running on local video feeds and CCTV RTSP streams with automated Telegram alerts."
      },
      {
        "phase": "Monitoring",
        "status": "Designed only",
        "summary": "False positive logging and alert dispatch latency telemetry designed."
      },
      {
        "phase": "Maintenance",
        "status": "Not applicable",
        "summary": "Published academic research project."
      }
    ],
    "systemDesign": {
      "requirements": {
        "functional": [
          "Stream CCTV RTSP video frames into inference pipeline",
          "Detect weapon instances with bounding boxes and confidence scores",
          "Send instant Telegram alert with captured image evidence upon detection"
        ],
        "nonFunctional": [
          "Real-time processing (>= 20 FPS) on edge GPU/CPU without frame lag",
          "Sub-2 second alert delivery to security personnel",
          "Low false-positive rate to prevent alert fatigue"
        ]
      },
      "dataModel": "Frame metadata, detection confidence tensors, and timestamped incident alert records.",
      "apiDesign": [
        "POST /api/v1/stream/analyze — Ingests RTSP stream and applies detection",
        "POST /api/v1/alerts/dispatch — Formats incident payload and dispatches via Telegram Webhook"
      ],
      "scaling": [
        "Decoupled frame capture thread and inference queue using Python multiprocessing",
        "Batch frame inference for multi-camera CCTV feeds"
      ],
      "failureHandling": [
        "Telegram API connection retry with exponential backoff",
        "Local disk buffering of incident images if network is temporarily disconnected"
      ],
      "tradeoffs": [
        {
          "decision": "SSD MobileNet v2 vs Two-Stage Faster R-CNN",
          "chosen": "SSD MobileNet v2 with Transfer Learning",
          "rejected": "Faster R-CNN",
          "reason": "Faster R-CNN provides slightly higher mAP but runs at < 8 FPS on edge hardware. SSD MobileNet achieves 24+ FPS on edge CPUs with 77.8% mAP@0.5, meeting the real-time constraint for live CCTV feeds."
        }
      ]
    }
  },
  "maturity": "Published Research",
  "lastUpdated": "2023-05-15"
};

export default project;
