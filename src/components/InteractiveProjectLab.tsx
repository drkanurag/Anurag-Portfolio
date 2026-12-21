import React, { useMemo, useRef, useState } from 'react';
import { Bell, Database, Info, Radar, Shield, Sliders, Zap } from 'lucide-react';
import { LRUCache } from '../lib/lruCache';
import { InteractiveDemoType, Project } from '../types/portfolio';

interface InteractiveProjectLabProps {
  demoType: InteractiveDemoType;
  project: Project;
}

const DisclosureBanner: React.FC<{ text?: string }> = ({ text }) => (
  <div
    role="note"
    className="mb-4 flex items-start gap-2 rounded-lg border border-border-glass bg-surface-elevated p-3 text-xs text-text-muted"
  >
    <Info className="w-4 h-4 text-primary-container shrink-0 mt-0.5" />
    <span>
      {text ||
        'Interactive demonstration using sample data. Results are illustrative and are not live production measurements.'}
    </span>
  </div>
);

const DRISHYA_SAMPLE_ALARMS = [
  { tag: 'TI-204A', console: 'CDU-North', asset: 'Heat Exchanger E-204', activations: 18, state: 'Grouped (Sample)', severity: 'High' },
  { tag: 'PI-118B', console: 'Utilities-West', asset: 'Feed Pump P-118', activations: 9, state: 'Grouped (Sample)', severity: 'Medium' },
  { tag: 'LI-305', console: 'CDU-North', asset: 'Separator Vessel V-305', activations: 5, state: 'Acknowledged In-App', severity: 'Low' },
  { tag: 'TI-204B', console: 'CDU-North', asset: 'Heat Exchanger E-204', activations: 11, state: 'Grouped (Sample)', severity: 'High' },
];

const ROADVISION_SCENARIOS = [
  {
    id: 'nh48-alligator',
    name: 'NH-48 Arterial · Alligator & Pothole',
    inferenceMs: 47.4,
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
    name: 'Monsoon Corridor · Pothole Cluster',
    inferenceMs: 51.2,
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
    name: 'Expressway · Hairline Fissures',
    inferenceMs: 44.8,
    pciScore: 78,
    pciRating: 'Good',
    detections: [
      { id: 'det-e1', code: 'D00', label: 'Longitudinal Crack', confidence: 0.92, severity: 'Low', box: { x: 22, y: 44, w: 18, h: 36 }, color: '#06b6d4' },
      { id: 'det-e2', code: 'D10', label: 'Transverse Crack', confidence: 0.88, severity: 'Low', box: { x: 46, y: 52, w: 38, h: 10 }, color: '#06b6d4' },
    ],
  },
];

const DATALENS_ROLES = [
  {
    roleId: 'GDF',
    title: 'Global Data Foundation',
    scope: 'All 8 Metro Hubs',
    clsAccess: 'Unmasked Compensation Bands',
    activeRows: 1240,
    cities: ['Bengaluru', 'Mumbai', 'New Delhi', 'Hyderabad', 'Pune', 'Chennai', 'Kolkata', 'Gurugram'],
    sampleRecords: [
      { empId: 'EMP-1042', city: 'Bengaluru', dept: 'AI Platform', band: 'L6', ctc: '₹34.5 LPA' },
      { empId: 'EMP-2089', city: 'Mumbai', dept: 'Risk Analytics', band: 'L5', ctc: '₹26.0 LPA' },
      { empId: 'EMP-3114', city: 'Kolkata', dept: 'P&O Ops', band: 'L4', ctc: '₹18.2 LPA' },
    ],
  },
  {
    roleId: 'HRBP-BLR',
    title: 'HRBP — Bengaluru',
    scope: 'Scoped: Bengaluru Only',
    clsAccess: 'Site Band (Simulated CLS)',
    activeRows: 342,
    cities: ['Bengaluru'],
    sampleRecords: [
      { empId: 'EMP-1042', city: 'Bengaluru', dept: 'AI Platform', band: 'L6', ctc: '₹34.5 LPA' },
      { empId: 'EMP-1098', city: 'Bengaluru', dept: 'Cloud Infra', band: 'L5', ctc: '₹25.8 LPA' },
    ],
  },
  {
    roleId: 'HRBP-MUM',
    title: 'HRBP — Mumbai',
    scope: 'Scoped: Mumbai Only',
    clsAccess: 'Site Band (Simulated CLS)',
    activeRows: 215,
    cities: ['Mumbai'],
    sampleRecords: [
      { empId: 'EMP-2089', city: 'Mumbai', dept: 'Risk Analytics', band: 'L5', ctc: '₹26.0 LPA' },
      { empId: 'EMP-2145', city: 'Mumbai', dept: 'FinTech API', band: 'L5', ctc: '₹24.8 LPA' },
    ],
  },
];

const ROOTED_TABLES = [
  {
    table: 'food_listings',
    pk: 'listing_id (BIGSERIAL PRIMARY KEY)',
    fk: 'donor_id REFERENCES donors(donor_id)',
    sql: `SELECT category, SUM(quantity_kg) AS listed_kg
FROM food_listings
GROUP BY category;`,
  },
  {
    table: 'claims',
    pk: 'claim_id (BIGSERIAL PRIMARY KEY)',
    fk: 'listing_id REFERENCES food_listings(listing_id)',
    sql: `INSERT INTO claims (listing_id, recipient_id, claimed_kg, status)
VALUES (1048, 22, 38.5, 'Collected');`,
  },
  {
    table: 'donors',
    pk: 'donor_id (SERIAL PRIMARY KEY)',
    fk: 'Referenced by food_listings',
    sql: `SELECT org_name, COUNT(*) AS batches
FROM donors JOIN food_listings USING (donor_id)
GROUP BY org_name;`,
  },
];

interface CitySample {
  city: string;
  coords: string;
  tempC: number;
  wetBulbC: number;
  dewPointC: number;
  aqi: number;
}

const AETHER_CITIES: CitySample[] = [
  { city: 'Manipal, IN', coords: '13.35° N, 74.79° E', tempC: 29.4, wetBulbC: 26.1, dewPointC: 24.7, aqi: 42 },
  { city: 'New Delhi, IN', coords: '28.61° N, 77.21° E', tempC: 34.2, wetBulbC: 23.4, dewPointC: 19.1, aqi: 138 },
  { city: 'Bengaluru, IN', coords: '12.97° N, 77.59° E', tempC: 24.8, wetBulbC: 19.8, dewPointC: 17.5, aqi: 54 },
  { city: 'Mumbai, IN', coords: '19.08° N, 72.88° E', tempC: 31.1, wetBulbC: 26.8, dewPointC: 25.2, aqi: 89 },
];

export const InteractiveProjectLab: React.FC<InteractiveProjectLabProps> = ({
  demoType,
  project,
}) => {
  // RoadVision state
  const [rvIdx, setRvIdx] = useState(0);
  const [rvThreshold, setRvThreshold] = useState(0.75);

  // Drishya state
  const [drConsole, setDrConsole] = useState<string>('All');
  const [drAckTags, setDrAckTags] = useState<string[]>(['LI-305']);

  // DataLens state
  const [dlIdx, setDlIdx] = useState(0);

  // Rooted state
  const [rtIdx, setRtIdx] = useState(0);
  const [rtBatches, setRtBatches] = useState(0);

  // BLUME state
  const [blMetric, setBlMetric] = useState<'mAP50' | 'precision' | 'fpsCpuOrEdge'>('mAP50');

  // AETHER state backed by a REAL capacity-2 LRU Cache
  const lruRef = useRef<LRUCache<string, CitySample>>(new LRUCache(2));
  const [aeCity, setAeCity] = useState<CitySample>(AETHER_CITIES[0]);
  const [aeStatus, setAeStatus] = useState<string>('Select a city to query the capacity-2 LRU cache.');
  const [aeStats, setAeStats] = useState({ hits: 0, misses: 0, keys: [] as string[] });

  const filteredAlarms = useMemo(
    () =>
      drConsole === 'All'
        ? DRISHYA_SAMPLE_ALARMS
        : DRISHYA_SAMPLE_ALARMS.filter((a) => a.console === drConsole),
    [drConsole]
  );

  const handleQueryCity = (city: CitySample) => {
    const cache = lruRef.current;
    const cached = cache.get(city.city);
    if (cached) {
      setAeCity(cached);
      setAeStatus(`CACHE HIT — "${city.city}" served directly from LRU cache (capacity 2).`);
    } else {
      const evicted = cache.set(city.city, city);
      setAeCity(city);
      setAeStatus(
        evicted
          ? `CACHE MISS — Loaded "${city.city}" from sample dataset and evicted "${evicted}".`
          : `CACHE MISS — Loaded "${city.city}" into LRU cache (capacity 2).`
      );
    }
    setAeStats({
      hits: cache.hits,
      misses: cache.misses,
      keys: cache.keysMostRecentFirst(),
    });
  };

  const handleResetCache = () => {
    lruRef.current.clear();
    setAeStats({ hits: 0, misses: 0, keys: [] });
    setAeStatus('LRU cache cleared. Next city selection will be a cache miss.');
  };

  if (demoType === 'drishya-alarm-lab') {
    return (
      <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
        <DisclosureBanner text="Simulation preview using sample alarm records. No external plant is connected, there is no plant write path, and the chattering classifier is disabled." />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
            <Bell className="w-4 h-4" />
            <span>Sample Alarm Grouping Workspace</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['All', 'CDU-North', 'Utilities-West'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setDrConsole(c)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                  drConsole === c
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border-glass">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-elevated border-b border-border-glass text-text-muted">
                <th className="p-2.5 font-semibold">Tag</th>
                <th className="p-2.5 font-semibold">Console</th>
                <th className="p-2.5 font-semibold">Asset</th>
                <th className="p-2.5 font-semibold">Activations</th>
                <th className="p-2.5 font-semibold">In-App State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass bg-surface-card">
              {filteredAlarms.map((alarm) => {
                const acked = drAckTags.includes(alarm.tag);
                return (
                  <tr key={alarm.tag}>
                    <td className="p-2.5 font-mono font-semibold text-text-primary">{alarm.tag}</td>
                    <td className="p-2.5 text-text-muted">{alarm.console}</td>
                    <td className="p-2.5 text-text-muted">{alarm.asset}</td>
                    <td className="p-2.5 font-mono text-text-primary">{alarm.activations}</td>
                    <td className="p-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setDrAckTags((prev) =>
                            prev.includes(alarm.tag)
                              ? prev.filter((t) => t !== alarm.tag)
                              : [...prev, alarm.tag]
                          )
                        }
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                          acked
                            ? 'bg-accent-success/10 text-accent-success border-accent-success/35'
                            : 'bg-surface-elevated text-text-muted border-border-glass hover:text-text-primary'
                        }`}
                      >
                        {acked ? 'Acknowledged (local)' : 'Acknowledge locally'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (demoType === 'roadvision-inspector') {
    const scenario = ROADVISION_SCENARIOS[rvIdx];
    const visibleDetections = scenario.detections.filter((d) => d.confidence >= rvThreshold);

    return (
      <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
        <DisclosureBanner text="Sample bounding-box visualization illustrating the 4 standardized RoadVision defect categories and confidence thresholding. Not live model inference." />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
            <Sliders className="w-4 h-4" />
            <span>Sample Pavement Inspector</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ROADVISION_SCENARIOS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setRvIdx(idx)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                  rvIdx === idx
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                {s.name.split('·')[0].trim()}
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
                <span className="font-mono text-primary-container">{Math.round(rvThreshold * 100)}%</span>
              </label>
              <input
                id="rv-threshold"
                type="range"
                min="0.5"
                max="0.98"
                step="0.02"
                value={rvThreshold}
                onChange={(e) => setRvThreshold(Number(e.target.value))}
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
  }

  if (demoType === 'datalens-governance') {
    const role = DATALENS_ROLES[dlIdx];
    return (
      <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
        <DisclosureBanner text="Client-side RLS/CLS simulation for demonstration only — not a live security enforcement layer." />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
            <Shield className="w-4 h-4" />
            <span>Role Scope Simulator</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DATALENS_ROLES.map((r, idx) => (
              <button
                key={r.roleId}
                type="button"
                onClick={() => setDlIdx(idx)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                  dlIdx === idx
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                {r.roleId}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 text-xs">
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Active Role</div>
            <div className="font-semibold text-text-primary mt-0.5">{role.title}</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Simulated Scope</div>
            <div className="font-semibold text-primary-container mt-0.5">{role.scope}</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Sample Rows Visible</div>
            <div className="font-semibold text-accent-success mt-0.5">{role.activeRows}</div>
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-border-glass">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-elevated border-b border-border-glass text-text-muted">
                <th className="p-2.5 font-semibold">Employee ID</th>
                <th className="p-2.5 font-semibold">City</th>
                <th className="p-2.5 font-semibold">Department</th>
                <th className="p-2.5 font-semibold">Band</th>
                <th className="p-2.5 font-semibold">Sample CTC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-glass bg-surface-card">
              {role.sampleRecords.map((rec) => (
                <tr key={rec.empId}>
                  <td className="p-2.5 font-mono text-text-primary">{rec.empId}</td>
                  <td className="p-2.5 text-text-muted">{rec.city}</td>
                  <td className="p-2.5 text-text-muted">{rec.dept}</td>
                  <td className="p-2.5 font-mono text-text-primary">{rec.band}</td>
                  <td className="p-2.5 font-mono text-accent-success">{rec.ctc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (demoType === 'rooted-schema-kpi') {
    const active = ROOTED_TABLES[rtIdx];
    const simulatedDiversion = Math.min(75, +(45 + rtBatches * 7.5).toFixed(1));
    return (
      <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
        <DisclosureBanner text="Simulated diversion progress illustrates a target scenario (45% baseline to 75% target), not live operational throughput." />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
            <Database className="w-4 h-4" />
            <span>3NF Schema &amp; Diversion Target Explorer</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ROOTED_TABLES.map((t, idx) => (
              <button
                key={t.table}
                type="button"
                onClick={() => setRtIdx(idx)}
                className={`px-2.5 py-1 rounded-md text-xs font-mono border ${
                  rtIdx === idx
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                {t.table}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
          <div className="md:col-span-7 p-3.5 rounded-lg bg-surface-elevated border border-border-glass space-y-2">
            <div className="font-mono text-text-primary font-semibold">Table: {active.table}</div>
            <div className="text-text-muted font-mono">PK: {active.pk}</div>
            <div className="text-text-muted font-mono">FK: {active.fk}</div>
            <pre className="p-3 rounded-lg bg-surface-base border border-border-glass font-mono text-[11px] text-text-primary overflow-x-auto">
              {active.sql}
            </pre>
          </div>
          <div className="md:col-span-5 p-3.5 rounded-lg bg-surface-elevated border border-border-glass flex flex-col justify-between gap-3">
            <div>
              <div className="flex justify-between font-medium mb-2">
                <span className="text-text-primary">Simulated Target Rate</span>
                <span className="font-mono text-accent-success">{simulatedDiversion}% / 75%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-surface-base border border-border-glass overflow-hidden">
                <div
                  className="h-full bg-primary-container transition-all duration-300"
                  style={{ width: `${(simulatedDiversion / 75) * 100}%` }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setRtBatches((b) => (b < 4 ? b + 1 : 0))}
              className="px-3 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold"
            >
              {rtBatches < 4 ? 'Simulate Pickup Batch (+7.5%)' : 'Reset Simulation'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (demoType === 'blume-benchmark') {
    const rows = [
      { name: 'SSD MobileNet v2 (BLUME Core)', mAP50: 85.1, precision: 88.5, fpsCpuOrEdge: 31, highlight: true },
      { name: 'YOLO Single-Stage Detector', mAP50: 83.5, precision: 86.2, fpsCpuOrEdge: 24, highlight: false },
      { name: 'Custom Multi-Layer CNN', mAP50: 72.4, precision: 78.6, fpsCpuOrEdge: 14, highlight: false },
      { name: 'Haar Cascade Baseline', mAP50: 51.2, precision: 58.4, fpsCpuOrEdge: 38, highlight: false },
    ];
    const meta = {
      mAP50: { label: 'mAP@0.5 (%)', unit: '%', max: 100 },
      precision: { label: 'Precision (%)', unit: '%', max: 100 },
      fpsCpuOrEdge: { label: 'Throughput (FPS)', unit: ' FPS', max: 45 },
    };

    return (
      <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
        <DisclosureBanner text="Illustrative model comparison values summarized alongside IJCRT2305259. Consult the published PDF for exact original evaluation figures." />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
            <Radar className="w-4 h-4" />
            <span>Model Comparison (Illustrative)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(meta) as Array<keyof typeof meta>).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setBlMetric(k)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                  blMetric === k
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                {meta[k].label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {rows.map((r) => {
            const val = r[blMetric];
            const pct = Math.min(100, (val / meta[blMetric].max) * 100);
            return (
              <div
                key={r.name}
                className="p-3 rounded-lg bg-surface-elevated border border-border-glass"
              >
                <div className="flex justify-between text-xs mb-1.5">
                  <span className={r.highlight ? 'font-semibold text-text-primary' : 'text-text-muted'}>
                    {r.name}
                  </span>
                  <span className="font-mono text-primary-container">
                    {val}
                    {meta[blMetric].unit}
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
  }

  if (demoType === 'aether-dsa-lab') {
    return (
      <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
        <DisclosureBanner text="Real in-browser LRUCache (capacity 2) querying sample weather records. Click cities repeatedly or rotate across 3+ cities to observe genuine hits, misses, and evictions." />

        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
            <Zap className="w-4 h-4" />
            <span>Live LRU Cache Demo (Capacity: 2)</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {AETHER_CITIES.map((c) => (
              <button
                key={c.city}
                type="button"
                onClick={() => handleQueryCity(c)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                  aeCity.city === c.city
                    ? 'bg-primary-container text-on-accent border-primary-container'
                    : 'bg-surface-elevated border-border-glass text-text-muted hover:text-text-primary'
                }`}
              >
                {c.city}
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetCache}
              className="px-2.5 py-1 rounded-md text-xs font-medium border border-border-glass text-text-muted hover:text-text-primary"
            >
              Reset Cache
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 text-xs">
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Cache Hits</div>
            <div className="font-mono text-lg font-bold text-accent-success">{aeStats.hits}</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Cache Misses</div>
            <div className="font-mono text-lg font-bold text-accent-warning">{aeStats.misses}</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Dry-Bulb Temp</div>
            <div className="font-mono text-lg font-bold text-text-primary">{aeCity.tempC}°C</div>
          </div>
          <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="text-text-muted">Sample AQI</div>
            <div className="font-mono text-lg font-bold text-primary-container">{aeCity.aqi}</div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-surface-elevated border border-border-glass text-xs space-y-1">
          <div className="font-mono text-text-primary">{aeStatus}</div>
          <div className="text-text-muted">
            Current cache entries (MRU → LRU):{' '}
            <span className="font-mono text-text-primary">
              {aeStats.keys.length > 0 ? aeStats.keys.join(' → ') : '(empty)'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <DisclosureBanner />
      <p className="text-xs text-text-muted mb-3">
        Architecture overview:{' '}
        <strong className="text-text-primary">{project.caseStudy.architecture.patternName}</strong>
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {project.caseStudy.architecture.nodes.map((node) => (
          <div key={node.id} className="p-3 rounded-lg bg-surface-elevated border border-border-glass">
            <div className="font-mono text-xs font-semibold text-primary-container">{node.label}</div>
            <div className="text-[11px] text-text-muted mt-1">{node.sublabel}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
