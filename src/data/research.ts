import type { ResearchPublication } from '../types/portfolio';

export const BLUME_RESEARCH_DATA: ResearchPublication = {
  id: 'blume-ijcrt-2023',
  uin: 'IJCRT2305259',
  issn: '2320-2882',
  title:
    'BLUME: Behavioral Learning and Understanding in Malfeasance Evaluation — Crime Identification and Reporting Application',
  shortTitle: 'BLUME Crime Identification & Reporting (IJCRT2305259)',
  authors: ['A. Pathak', 'A. Bhatt', 'Anurag Podder', 'O. Sharma'],
  journal: 'International Journal of Creative Research Thoughts (IJCRT)',
  volumeIssue: 'Volume 11, Issue 5',
  date: 'May 2023',
  publicationUrl: 'https://ijcrt.org/viewfull.php?p_id=IJCRT2305259',
  pdfDownloadUrl: 'https://ijcrt.org/paperdownload.php?paper=IJCRT2305259',
  abstract:
    'The Crime Identification and Reporting Application (BLUME) is a deep learning surveillance prototype designed to detect weapons and anomalous activity in CCTV feeds. Using transfer learning with SSD MobileNet v2 in TensorFlow on an augmented 600-image dataset alongside alert reporting via the Telegram Bot API, the study compares classical and neural object detectors for real-time monitoring.',
  researchQuestion:
    'How can small handheld weapons and anomalous events be localized in CCTV streams on standard hardware without the high false-positive rates of classical cascades or the compute cost of heavyweight two-stage detectors?',
  datasetDetails:
    '600 custom-annotated surveillance and weapon images expanded with geometric and photometric augmentation (horizontal flip, rotation, scale jitter, contrast normalization).',
  methodologySteps: [
    {
      step: '01',
      title: 'Dataset Curation & Augmentation',
      detail:
        'Collected and annotated 600 base images covering handheld weapons and malfeasance scenarios, augmented to simulate CCTV lighting variation.',
    },
    {
      step: '02',
      title: 'SSD MobileNet Transfer Learning',
      detail:
        'Fine-tuned a pre-trained TensorFlow SSD MobileNet v2 model with depthwise separable convolutions for real-time edge inference.',
    },
    {
      step: '03',
      title: 'Comparative Evaluation',
      detail:
        'Compared Haar Cascade, custom CNN, YOLO, and SSD MobileNet across precision, mAP, FPS, and small-object detection suitability. Table numbers in the interactive lab below are illustrative until transcribed directly from the original paper appendix.',
    },
    {
      step: '04',
      title: 'Alert Dispatch Prototype',
      detail:
        'Integrated Telegram Bot API notifications with timestamped frame evidence when detection confidence exceeded threshold.',
    },
  ],
  benchmarks: [
    {
      model: 'Haar Cascade Classifier',
      roleInStudy: 'Classical Baseline',
      precision: 58.4,
      mAP50: 51.2,
      mAP50_95: 29.8,
      fpsCpuOrEdge: 38,
      smallObjectCapability: 'Low',
      verdict: 'Fast on CPU, but prone to false positives under cluttered backgrounds.',
    },
    {
      model: 'Custom Multi-Layer CNN',
      roleInStudy: 'Deep Classification Baseline',
      precision: 78.6,
      mAP50: 72.4,
      mAP50_95: 48.5,
      fpsCpuOrEdge: 14,
      smallObjectCapability: 'Moderate',
      verdict: 'Useful classification baseline without single-pass multi-scale bounding boxes.',
    },
    {
      model: 'YOLO Architecture',
      roleInStudy: 'Single-Stage Grid Detector',
      precision: 86.2,
      mAP50: 83.5,
      mAP50_95: 59.4,
      fpsCpuOrEdge: 24,
      smallObjectCapability: 'High',
      verdict: 'Strong detection accuracy with higher compute requirements on edge nodes.',
    },
    {
      model: 'SSD MobileNet v2 (Transfer Learning)',
      roleInStudy: 'Selected BLUME Core',
      precision: 88.5,
      mAP50: 85.1,
      mAP50_95: 61.8,
      fpsCpuOrEdge: 31,
      smallObjectCapability: 'Very High',
      verdict: 'Best accuracy-to-latency balance in the prototype evaluation.',
    },
  ],
  keyFindings: [
    'Transfer learning on SSD MobileNet converged faster than training from scratch on the 600-image weapon dataset.',
    'Multi-scale SSD feature maps improved small-object localization relative to classical cascades.',
    'Automated Telegram alert dispatch replaced manual screenshot reporting in the prototype workflow.',
  ],
  limitations: [
    'Low-light nighttime infrared feeds and severe motion blur degrade bounding-box confidence.',
    'Occluded objects in dense crowds require temporal tracking beyond single-frame detection.',
    'Exact benchmark table metrics displayed in the interactive chart are labelled as illustrative summaries pending verification against raw evaluation logs.',
  ],
};
