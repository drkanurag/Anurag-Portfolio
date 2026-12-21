import React, { useState } from 'react';
import { BookOpen, Check, Copy, Download, ExternalLink } from 'lucide-react';
import { BLUME_RESEARCH_DATA } from '../data/research';
import { copyToClipboard } from '../lib/contact';
import { buildStaticProjectUrl } from '../lib/routing';
import { ProjectSlug } from '../types/portfolio';

interface ResearchSectionProps {
  onOpenCaseStudy: (slug: ProjectSlug) => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({ onOpenCaseStudy }) => {
  const [bibtexOpen, setBibtexOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const pub = BLUME_RESEARCH_DATA;

  const bibtexCode = `@article{podder2023blume,
  author    = {Pathak, A. and Bhatt, A. and Podder, Anurag and Sharma, O.},
  title     = {BLUME: Behavioral Learning and Understanding in Malfeasance Evaluation — Crime Identification and Reporting Application},
  journal   = {International Journal of Creative Research Thoughts (IJCRT)},
  volume    = {11},
  number    = {5},
  month     = {May},
  year      = {2023},
  issn      = {2320-2882},
  url       = {https://ijcrt.org/viewfull.php?p_id=IJCRT2305259}
}`;

  const handleCopyBibtex = async () => {
    const ok = await copyToClipboard(bibtexCode);
    setCopyStatus(ok ? 'copied' : 'error');
    window.setTimeout(() => setCopyStatus('idle'), 2500);
  };

  return (
    <section
      id="research"
      className="py-16 sm:py-20 bg-surface-elevated/35 border-t border-border-glass"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-container mb-1">
              Research
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-primary">
              Published Paper
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={pub.publicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-primary-container" />
              <span>View on IJCRT</span>
            </a>

            <a
              data-project-trigger="research-blume-cta"
              href={buildStaticProjectUrl('blume-research')}
              onClick={(e) => {
                if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onOpenCaseStudy('blume-research');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary-container text-on-accent text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Read Case Study</span>
            </a>
          </div>
        </div>

        <article className="card-surface rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-border-glass">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-primary-container text-on-accent text-xs font-semibold">
                Journal Publication
              </span>
              <span className="text-xs font-mono text-text-muted">
                Paper ID: {pub.uin} · ISSN: {pub.issn}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <button
                type="button"
                onClick={() => setBibtexOpen((v) => !v)}
                className="font-medium text-accent-secondary hover:underline"
              >
                {bibtexOpen ? 'Hide BibTeX' : 'Cite (BibTeX)'}
              </button>
              <a
                href={pub.pdfDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary-container hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-text-primary mb-2">
            {pub.title}
          </h3>

          <p className="text-xs text-text-muted mb-4">
            <span>
              {pub.journal} ({pub.volumeIssue}, {pub.date})
            </span>
            <span className="mx-2">·</span>
            <span>Authors: {pub.authors.join(', ')}</span>
          </p>

          <p className="text-sm text-text-muted leading-relaxed mb-6">
            <strong className="text-text-primary">Abstract: </strong>
            {pub.abstract}
          </p>

          {bibtexOpen && (
            <div className="relative bg-surface-base border border-border-glass rounded-xl p-4 mb-6 font-mono text-xs text-text-primary overflow-x-auto">
              <button
                type="button"
                onClick={handleCopyBibtex}
                className="absolute right-3 top-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-surface-elevated border border-border-glass text-xs font-medium hover:border-primary-container"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="w-3 h-3 text-accent-success" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>{copyStatus === 'error' ? 'Copy failed' : 'Copy'}</span>
                  </>
                )}
              </button>
              <pre className="pr-20 leading-relaxed">{bibtexCode}</pre>
            </div>
          )}

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-border-glass text-xs">
            <div>
              <dt className="text-text-muted uppercase tracking-wider text-[11px]">Journal</dt>
              <dd className="text-text-primary font-semibold mt-0.5">IJCRT (Vol. 11, Issue 5)</dd>
            </div>
            <div>
              <dt className="text-text-muted uppercase tracking-wider text-[11px]">Domain</dt>
              <dd className="text-text-primary font-semibold mt-0.5">CCTV Weapon Detection</dd>
            </div>
            <div>
              <dt className="text-text-muted uppercase tracking-wider text-[11px]">Dataset</dt>
              <dd className="text-text-primary font-semibold mt-0.5">600 Augmented Images</dd>
            </div>
            <div>
              <dt className="text-text-muted uppercase tracking-wider text-[11px]">Date</dt>
              <dd className="text-accent-success font-semibold mt-0.5">{pub.date}</dd>
            </div>
          </dl>
        </article>
      </div>
    </section>
  );
};
