import React from 'react';
import { Info } from 'lucide-react';

export const LabDisclosure: React.FC<{ text?: string }> = ({ text }) => (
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
