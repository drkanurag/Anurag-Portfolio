import React, { lazy, Suspense } from 'react';
import type { InteractiveDemoType } from '../types/portfolio';
import { ErrorBoundary } from './ErrorBoundary';

const DrishyaLab = lazy(() => import('./labs/DrishyaLab'));
const RoadVisionLab = lazy(() => import('./labs/RoadVisionLab'));
const DataLensLab = lazy(() => import('./labs/DataLensLab'));
const RootedLab = lazy(() => import('./labs/RootedLab'));
const BlumeLab = lazy(() => import('./labs/BlumeLab'));
const AetherLab = lazy(() => import('./labs/AetherLab'));
const ArchitectureLab = lazy(() => import('./labs/ArchitectureLab'));

interface InteractiveProjectLabProps {
  demoType: InteractiveDemoType;
  patternName: string;
  summary: string;
}

const LabLoading: React.FC = () => (
  <div
    role="status"
    className="rounded-xl border border-border-glass bg-surface-elevated p-6 text-center text-xs text-text-muted"
  >
    Loading interactive demonstration...
  </div>
);

export const InteractiveProjectLab: React.FC<InteractiveProjectLabProps> = ({
  demoType,
  patternName,
  summary,
}) => {
  const renderLab = () => {
    switch (demoType) {
      case 'drishya-alarm-lab':
        return <DrishyaLab />;
      case 'roadvision-inspector':
        return <RoadVisionLab />;
      case 'datalens-governance':
        return <DataLensLab />;
      case 'rooted-schema-kpi':
        return <RootedLab />;
      case 'blume-benchmark':
        return <BlumeLab />;
      case 'aether-dsa-lab':
        return <AetherLab />;
      default:
        return <ArchitectureLab patternName={patternName} summary={summary} />;
    }
  };

  return (
    <ErrorBoundary fallbackTitle="Interactive demo failed to load" resetKey={demoType}>
      <Suspense fallback={<LabLoading />}>{renderLab()}</Suspense>
    </ErrorBoundary>
  );
};
