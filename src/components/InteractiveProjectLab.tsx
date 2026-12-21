import React, { useEffect, useState } from 'react';
import type { InteractiveDemoType } from '../types/portfolio';
import { ErrorBoundary } from './ErrorBoundary';

type LabComponent = React.ComponentType;

const LAB_LOADERS: Partial<Record<InteractiveDemoType, () => Promise<{ default: LabComponent }>>> = {
  'drishya-alarm-lab': () => import('./labs/DrishyaLab'),
  'roadvision-inspector': () => import('./labs/RoadVisionLab'),
  'datalens-governance': () => import('./labs/DataLensLab'),
  'rooted-schema-kpi': () => import('./labs/RootedLab'),
  'blume-benchmark': () => import('./labs/BlumeLab'),
  'aether-dsa-lab': () => import('./labs/AetherLab'),
};

interface InteractiveProjectLabProps {
  demoType: InteractiveDemoType;
  patternName: string;
  summary: string;
}

export const InteractiveProjectLab: React.FC<InteractiveProjectLabProps> = ({
  demoType,
  patternName,
  summary,
}) => {
  const [attempt, setAttempt] = useState(0);
  const [LoadedLab, setLoadedLab] = useState<LabComponent | null>(null);
  const [ArchLab, setArchLab] = useState<React.ComponentType<{ patternName: string; summary: string }> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setLoadedLab(null);
    setArchLab(null);

    const specificLoader = LAB_LOADERS[demoType];
    if (specificLoader) {
      specificLoader()
        .then((mod) => {
          if (!cancelled) setLoadedLab(() => mod.default);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(
              err instanceof Error ? err.message : 'Unable to load interactive demonstration.'
            );
          }
        });
    } else {
      import('./labs/ArchitectureLab')
        .then((mod) => {
          if (!cancelled) setArchLab(() => mod.default);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : 'Unable to load architecture view.');
          }
        });
    }

    return () => {
      cancelled = true;
    };
  }, [demoType, attempt]);

  if (error) {
    const isChunkError = /chunk|loading|dynamically imported module|failed to fetch/i.test(error);
    return (
      <div
        role="alert"
        className="rounded-xl border border-border-glass bg-surface-elevated p-6 text-center space-y-3"
      >
        <p className="text-sm font-semibold text-text-primary">Interactive demo failed to load</p>
        <p className="text-xs text-text-muted">
          {isChunkError ? 'Reload page to load the latest application version.' : error}
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setAttempt((n) => n + 1)}
            className="px-3.5 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold"
          >
            Retry
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-3.5 py-2 rounded-lg border border-border-glass bg-surface-card text-text-primary text-xs font-medium"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary
      fallbackTitle="Interactive demo failed to render"
      resetKey={`${demoType}-${attempt}`}
      onReset={() => setAttempt((n) => n + 1)}
    >
      {LoadedLab ? (
        <LoadedLab />
      ) : ArchLab ? (
        <ArchLab patternName={patternName} summary={summary} />
      ) : (
        <div
          role="status"
          className="rounded-xl border border-border-glass bg-surface-elevated p-6 text-center text-xs text-text-muted"
        >
          Loading interactive demonstration...
        </div>
      )}
    </ErrorBoundary>
  );
};
