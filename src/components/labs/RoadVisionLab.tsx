import React, { useState } from 'react';
import { Sliders } from 'lucide-react';
import { LabDisclosure } from './LabDisclosure';

const ROADVISION_SCENARIOS = [
  {
    id: 'nh48-alligator',
    name: 'NH-48 Arterial',
    pciScore: 48,
    pciRating: 'Poor',
    detections: [
      { id: 'det-1', code: 'D40', label: 'Pothole', confidence: 0.94, severity: 'High', box: { x: 18, y: 52, w: 28, h: 26 }, color: '#ef4444' },
      { id: 'det-2', code: 'D20', label: 'Alligator Crack', confidence: 0.91, severity: 'Medium', box: { x: 52, y: 48, w: 34, h: 32 }, color: '#f59e0b' },
      { id: 'det-3', code: 'D00', label: 'Longitudinal Crack', confidence: 0.86, severity: 'Low', box: { x: 10, y: 38, w: 24, h: 12 }, color: '#06b6d4' },
    ],
  },
  {
    id: 'monsoon-pothole',
    name: 'Monsoon Corridor',
    pciScore: 31,
    pciRating: 'Critical',
    detections: [
      { id: 'det-m1', code: 'D40', label: 'Primary Pothole', confidence: 0.96, severity: 'High', box: { x: 24, y: 46, w: 36, h: 34 }, color: '#ef4444' },
      { id: 'det-m2', code: 'D40', label: 'Secondary Pothole', confidence: 0.89, severity: 'High', box: { x: 64, y: 54, w: 24, h: 24 }, color: '#ef4444' },
      { id: 'det-m3', code: 'D10', label: 'Transverse Crack', confidence: 0.84, severity: 'Medium', box: { x: 12, y: 36, w: 68, h: 9 }, color: '#f59e0b' },
    ],
  },
  {
    id: 'expressway-fissure',
    name: 'Expressway',
    pciScore: 78,
    pciRating: 'Good',
    detections: [
      { id: 'det-e1', code: 'D00', label: 'Longitudinal Crack', confidence: 0.92, severity: 'Low', box: { x: 22, y: 44, w: 18, h: 36 }, color: '#06b6d4' },
      { id: 'det-e2', code: 'D10', label: 'Transverse Crack', confidence: 0.88, severity: 'Low', box: { x: 46, y: 52, w: 38, h: 10 }, color: '#06b6d4' },
    ],
  },
];

export const RoadVisionLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [threshold, setThreshold] = useState(0.75);
  const scenario = ROADVISION_SCENARIOS[idx];
  const visibleDetections = scenario.detections.filter((d) => d.confidence >= threshold);

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <LabDisclosure text="Sample bounding-box visualization illustrating the 4 standardized RoadVision defect categories and confidence thresholding. Not live model inference." />

      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
          <Sliders className="w-4 h-4" />
          <span>Sample Pavement Inspector</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ROADVISION_SCENARIOS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                idx === i
                  ? 'bg-primary-container text-on-accent border-primary-container'
                  : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-7">
          <svg
            viewBox="0 0 400 220"
            className="w-full rounded-lg border border-border-glass bg-slate-900"
            role="img"
            aria-label={`Illustrative pavement distress boxes for ${scenario.name}`}
          >
            <rect x="0" y="0" width="400" height="220" fill="#1e293b" />
            <line x1="200" y1="0" x2="200" y2="220" stroke="#475569" strokeDasharray="10 10" strokeWidth="2" />
            {visibleDetections.map((d) => (
              <g key={d.id}>
                <rect
                  x={d.box.x * 4}
                  y={d.box.y * 2.2}
                  width={d.box.w * 4}
                  height={d.box.h * 2.2}
                  fill={`${d.color}22`}
                  stroke={d.color}
                  strokeWidth="2"
                  rx="4"
                />
                <text
                  x={d.box.x * 4 + 4}
                  y={d.box.y * 2.2 + 13}
                  fill="#f8fafc"
                  fontSize="10"
                  fontFamily="monospace"
                >
                  {d.code} {Math.round(d.confidence * 100)}%
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs">
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <label htmlFor="rv-threshold" className="flex justify-between mb-1.5 font-medium text-text-primary">
              <span>Confidence threshold</span>
              <span className="font-mono text-primary-container">{Math.round(threshold * 100)}%</span>
            </label>
            <input
              id="rv-threshold"
              type="range"
              min="0.5"
              max="0.98"
              step="0.02"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
              <div className="text-text-muted">Sample PCI</div>
              <div className="font-display text-lg font-bold text-text-primary">
                {scenario.pciScore} ({scenario.pciRating})
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
              <div className="text-text-muted">Visible Boxes</div>
              <div className="font-display text-lg font-bold text-primary-container">
                {visibleDetections.length} / {scenario.detections.length}
              </div>
            </div>
          </div>

          <ul className="space-y-1.5">
            {visibleDetections.map((d) => (
              <li
                key={d.id}
                className="p-2 rounded-lg bg-surface-elevated border border-border-glass flex justify-between"
              >
                <span className="text-text-primary font-medium">{d.label}</span>
                <span className="font-mono text-text-muted">{d.severity}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default RoadVisionLab;
