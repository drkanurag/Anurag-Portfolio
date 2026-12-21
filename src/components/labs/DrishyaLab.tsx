import React, { useMemo, useState } from 'react';
import { Bell } from 'lucide-react';
import { LabDisclosure } from './LabDisclosure';

const DRISHYA_SAMPLE_ALARMS = [
  { tag: 'TI-204A', console: 'CDU-North', asset: 'Heat Exchanger E-204', activations: 18 },
  { tag: 'PI-118B', console: 'Utilities-West', asset: 'Feed Pump P-118', activations: 9 },
  { tag: 'LI-305', console: 'CDU-North', asset: 'Separator Vessel V-305', activations: 5 },
  { tag: 'TI-204B', console: 'CDU-North', asset: 'Heat Exchanger E-204', activations: 11 },
];

export const DrishyaLab: React.FC = () => {
  const [consoleFilter, setConsoleFilter] = useState<string>('All');
  const [ackTags, setAckTags] = useState<string[]>(['LI-305']);

  const filtered = useMemo(
    () =>
      consoleFilter === 'All'
        ? DRISHYA_SAMPLE_ALARMS
        : DRISHYA_SAMPLE_ALARMS.filter((a) => a.console === consoleFilter),
    [consoleFilter]
  );

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <LabDisclosure text="Simulation preview using sample alarm records. No external plant is connected, there is no plant write path, and the chattering classifier is disabled." />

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
              onClick={() => setConsoleFilter(c)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                consoleFilter === c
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
            {filtered.map((alarm) => {
              const acked = ackTags.includes(alarm.tag);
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
                        setAckTags((prev) =>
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
};

export default DrishyaLab;
