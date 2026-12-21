import React from 'react';
import type { ProjectCaseStudy } from '../types/portfolio';

const Card: React.FC<{
  kicker: string;
  title: string;
  children: React.ReactNode;
}> = ({ kicker, title, children }) => (
  <section className="card-surface rounded-2xl p-6 sm:p-8">
    <p className="text-xs font-semibold uppercase tracking-wider text-accent-secondary mb-1">
      {kicker}
    </p>
    <h2 className="font-display text-2xl font-bold text-text-primary mb-4">{title}</h2>
    {children}
  </section>
);

const Bullets: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div>
    <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
      {title}
    </h3>
    <ul className="space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="p-3 rounded-xl bg-surface-elevated border border-border-glass text-xs text-text-primary leading-relaxed"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export const CaseStudyEngineering: React.FC<{ caseStudy: ProjectCaseStudy }> = ({ caseStudy }) => {
  const { systemDesign, algorithms } = caseStudy;
  if (!systemDesign && !algorithms) return null;

  return (
    <>
      {systemDesign && (
        <Card kicker="System Design" title="Requirements, Schema & Trade-offs">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Bullets title="Functional requirements" items={systemDesign.requirements.functional} />
            <Bullets
              title="Non-functional requirements"
              items={systemDesign.requirements.nonFunctional}
            />
            <Bullets title="API design" items={systemDesign.apiDesign} />
            <Bullets title="Scaling approach" items={systemDesign.scaling} />
            <Bullets title="Failure handling" items={systemDesign.failureHandling} />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-2.5">
                Data model
              </h3>
              <p className="p-3 rounded-xl bg-surface-elevated border border-border-glass text-xs text-text-primary leading-relaxed">
                {systemDesign.dataModel}
              </p>
            </div>
          </div>

          {systemDesign.services && systemDesign.services.length > 0 && (
            <div className="mt-6 overflow-x-auto rounded-xl border border-border-glass">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-surface-elevated border-b border-border-glass text-text-muted">
                    <th className="p-3 font-semibold">Service</th>
                    <th className="p-3 font-semibold">Responsibility</th>
                    <th className="p-3 font-semibold">Owns Data</th>
                    <th className="p-3 font-semibold">Exposes</th>
                    <th className="p-3 font-semibold">Stack</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-glass bg-surface-card">
                  {systemDesign.services.map((s) => (
                    <tr key={s.name} className="text-text-primary">
                      <td className="p-3 font-mono font-semibold">{s.name}</td>
                      <td className="p-3 text-text-muted">{s.responsibility}</td>
                      <td className="p-3 text-text-muted">{s.ownsData}</td>
                      <td className="p-3 font-mono text-primary-container">{s.exposes}</td>
                      <td className="p-3 font-mono text-accent-secondary">{s.techStack}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="mt-6 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Design trade-offs
            </h3>
            {systemDesign.tradeoffs.map((t) => (
              <div
                key={t.decision}
                className="p-4 rounded-xl bg-surface-elevated border border-border-glass text-xs space-y-1.5"
              >
                <div className="font-display text-sm font-bold text-text-primary">{t.decision}</div>
                <div className="text-accent-success">
                  <strong className="font-semibold">Chosen: </strong>
                  {t.chosen}
                </div>
                <div className="text-accent-warning">
                  <strong className="font-semibold">Rejected: </strong>
                  {t.rejected}
                </div>
                <div className="text-text-muted">
                  <strong className="text-text-primary">Why: </strong>
                  {t.reason}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {algorithms && algorithms.length > 0 && (
        <Card kicker="Data Structures & Algorithms" title="Implementation Fundamentals">
          <div className="overflow-x-auto rounded-xl border border-border-glass">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-surface-elevated border-b border-border-glass text-text-muted">
                  <th className="p-3 font-semibold">Problem</th>
                  <th className="p-3 font-semibold">Structure</th>
                  <th className="p-3 font-semibold">Signature</th>
                  <th className="p-3 font-semibold">Complexity</th>
                  <th className="p-3 font-semibold">Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-glass bg-surface-card">
                {algorithms.map((a) => (
                  <tr key={a.requirement}>
                    <td className="p-3 font-semibold text-text-primary">{a.requirement}</td>
                    <td className="p-3 font-mono text-primary-container">{a.structure}</td>
                    <td className="p-3 font-mono text-accent-secondary">{a.typescriptSignature}</td>
                    <td className="p-3 font-mono text-accent-success">{a.complexity}</td>
                    <td className="p-3 text-text-muted">{a.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </>
  );
};
