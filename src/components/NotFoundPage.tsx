import React from 'react';
import { ArrowLeft, FolderGit2 } from 'lucide-react';

interface NotFoundPageProps {
  requestedSlug: string;
  onGoHome: () => void;
  onBrowseProjects: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  requestedSlug,
  onGoHome,
  onBrowseProjects,
}) => (
  <section className="min-h-[70vh] flex items-center justify-center px-4 py-20">
    <div className="card-surface rounded-2xl max-w-lg w-full p-8 text-center">
      <p className="font-mono text-xs font-semibold text-primary-container uppercase tracking-wider mb-2">
        404 · Not Found
      </p>
      <h1 className="font-display text-3xl font-bold text-text-primary mb-3">
        Project page not found
      </h1>
      <p className="text-sm text-text-muted mb-6 leading-relaxed">
        No case study matches <code className="font-mono text-text-primary">{requestedSlug}</code>.
        It may have been renamed or removed.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border-glass bg-surface-elevated text-text-primary text-sm font-medium hover:border-primary-container transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back Home</span>
        </button>
        <button
          type="button"
          onClick={onBrowseProjects}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary-container text-on-accent text-sm font-semibold hover:opacity-90 transition-opacity"
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Browse All Projects</span>
        </button>
      </div>
    </div>
  </section>
);
