import React, { useState } from 'react';
import { Radar } from 'lucide-react';
import { LabDisclosure } from './LabDisclosure';

const ROWS = [
  { name: 'SSD MobileNet v2 (BLUME Core)', mAP50: 85.1, precision: 88.5, fpsCpuOrEdge: 31, highlight: true },
  { name: 'YOLO Single-Stage Detector', mAP50: 83.5, precision: 86.2, fpsCpuOrEdge: 24, highlight: false },
  { name: 'Custom Multi-Layer CNN', mAP50: 72.4, precision: 78.6, fpsCpuOrEdge: 14, highlight: false },
  { name: 'Haar Cascade Baseline', mAP50: 51.2, precision: 58.4, fpsCpuOrEdge: 38, highlight: false },
];

const META = {
  mAP50: { label: 'mAP@0.5 (%)', unit: '%', max: 100 },
  precision: { label: 'Precision (%)', unit: '%', max: 100 },
  fpsCpuOrEdge: { label: 'Throughput (FPS)', unit: ' FPS', max: 45 },
};

export const BlumeLab: React.FC = () => {
  const [metric, setMetric] = useState<keyof typeof META>('mAP50');

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <LabDisclosure text="Illustrative model comparison values summarized alongside IJCRT2305259. Consult the published PDF for exact original evaluation figures." />

      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
          <Radar className="w-4 h-4" />
          <span>Model Comparison (Illustrative)</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(META) as Array<keyof typeof META>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setMetric(k)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                metric === k
                  ? 'bg-primary-container text-on-accent border-primary-container'
                  : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
              }`}
            >
              {META[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {ROWS.map((r) => {
          const val = r[metric];
          const pct = Math.min(100, (val / META[metric].max) * 100);
          return (
            <div key={r.name} className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
              <div className="flex justify-between text-xs mb-1.5">
                <span className={r.highlight ? 'font-semibold text-text-primary' : 'text-text-muted'}>
                  {r.name}
                </span>
                <span className="font-mono text-primary-container">
                  {val}
                  {META[metric].unit}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-base overflow-hidden">
                <div
                  className={`h-full rounded-full ${r.highlight ? 'bg-primary-container' : 'bg-accent-secondary/60'}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BlumeLab;
