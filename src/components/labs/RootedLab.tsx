import React, { useState } from 'react';
import { Database } from 'lucide-react';
import { LabDisclosure } from './LabDisclosure';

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

export const RootedLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [batches, setBatches] = useState(0);
  const active = ROOTED_TABLES[idx];
  const simulatedDiversion = Math.min(75, +(45 + batches * 7.5).toFixed(1));

  return (
    <div className="rounded-xl border border-border-glass bg-surface-card p-4 sm:p-5">
      <LabDisclosure text="Simulated diversion progress illustrates a target scenario (45% baseline to 75% target), not live operational throughput." />

      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-border-glass">
        <div className="flex items-center gap-2 text-xs font-semibold text-primary-container">
          <Database className="w-4 h-4" />
          <span>3NF Schema &amp; Diversion Target Explorer</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ROOTED_TABLES.map((t, i) => (
            <button
              key={t.table}
              type="button"
              onClick={() => setIdx(i)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono border ${
                idx === i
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
            onClick={() => setBatches((b) => (b < 4 ? b + 1 : 0))}
            className="px-3 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold"
          >
            {batches < 4 ? 'Simulate Pickup Batch (+7.5%)' : 'Reset Simulation'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RootedLab;
