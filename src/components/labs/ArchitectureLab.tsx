import React from 'react';
import { LabDisclosure } from './LabDisclosure';

interface ArchitectureLabProps {
  patternName: string;
  summary: string;
}

export const ArchitectureLab: React.FC<ArchitectureLabProps> = ({ patternName, summary }) => (
  <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
    <LabDisclosure text="Architecture overview based on repository documentation. Open the case study for full component diagrams and limitations." />
    <div className="text-xs font-semibold text-text-primary mb-1">{patternName}</div>
    <p className="text-xs text-text-muted leading-relaxed">{summary}</p>
  </div>
);

export default ArchitectureLab;
