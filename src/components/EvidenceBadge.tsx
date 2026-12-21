import React from 'react';
import type { EvidenceStatus } from '../types/portfolio';

const LABELS: Record<EvidenceStatus, string> = {
  measured: 'Measured',
  published: 'Published',
  documented: 'Documented',
  simulated: 'Simulated / Sample',
  target: 'Target',
  unverified: 'Unverified',
};

const STYLES: Record<EvidenceStatus, string> = {
  measured: 'bg-accent-success/10 text-accent-success border-accent-success/35',
  published: 'bg-primary-container/10 text-primary-container border-primary-container/35',
  documented: 'bg-accent-secondary/10 text-accent-secondary border-accent-secondary/35',
  simulated: 'bg-accent-warning/10 text-accent-warning border-accent-warning/35',
  target: 'bg-surface-elevated text-text-muted border-border-glass',
  unverified: 'bg-surface-elevated text-text-muted border-border-glass',
};

export const EvidenceBadge: React.FC<{ status: EvidenceStatus }> = ({ status }) => (
  <span
    className={`inline-block px-2 py-0.5 rounded-full border text-[10px] font-medium ${STYLES[status]}`}
  >
    {LABELS[status]}
  </span>
);
