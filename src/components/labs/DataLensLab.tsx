import React, { useState } from 'react';
import { Shield } from 'lucide-react';
import { LabDisclosure } from './LabDisclosure';

const DATALENS_ROLES = [
  {
    roleId: 'GDF',
    title: 'Global Data Foundation',
    scope: 'All 8 Metro Hubs',
    activeRows: 1240,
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
    activeRows: 342,
    sampleRecords: [
      { empId: 'EMP-1042', city: 'Bengaluru', dept: 'AI Platform', band: 'L6', ctc: '₹34.5 LPA' },
      { empId: 'EMP-1098', city: 'Bengaluru', dept: 'Cloud Infra', band: 'L5', ctc: '₹25.8 LPA' },
    ],
  },
  {
    roleId: 'HRBP-MUM',
    title: 'HRBP — Mumbai',
    scope: 'Scoped: Mumbai Only',
    activeRows: 215,
    sampleRecords: [
      { empId: 'EMP-2089', city: 'Mumbai', dept: 'Risk Analytics', band: 'L5', ctc: '₹26.0 LPA' },
      { empId: 'EMP-2145', city: 'Mumbai', dept: 'FinTech API', band: 'L5', ctc: '₹24.8 LPA' },
    ],
  },
];

export const DataLensLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const role = DATALENS_ROLES[idx];

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <LabDisclosure text="Client-side RLS/CLS simulation for demonstration only — not a live security enforcement layer." />

      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
          <Shield className="w-4 h-4" />
          <span>Role Scope Simulator</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DATALENS_ROLES.map((r, i) => (
            <button
              key={r.roleId}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                idx === i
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
};

export default DataLensLab;
