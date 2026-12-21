import React, { useEffect, useRef, useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { TIMELINE_ITEMS } from '../data/experience';
import { PROFILE_DATA } from '../data/profile';
import { BLUME_RESEARCH_DATA } from '../data/research';
import { PUBLIC_ASSETS } from '../lib/assets';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) {
        dialog.showModal();
      }
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    } else {
      if (dialog.open) {
        dialog.close();
      }
      setShowPdfPreview(false);
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      if (prev && prev.isConnected && prev.offsetParent !== null) {
        requestAnimationFrame(() => prev.focus());
      }
    }
  }, [isOpen]);

  const educationItems = TIMELINE_ITEMS.filter((item) => item.category === 'education');
  const experienceItems = TIMELINE_ITEMS.filter((item) => item.category === 'experience');

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="resume-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="w-[min(95vw,56rem)] max-h-[90vh] p-0 rounded-2xl bg-surface-card text-text-primary border border-border-glass shadow-2xl overflow-hidden m-auto"
    >
      <div className="flex flex-col max-h-[90vh]">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-border-glass bg-surface-elevated/60">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-primary-container shrink-0" />
            <h2 id="resume-modal-title" className="font-display text-base sm:text-lg font-bold">
              {PROFILE_DATA.name} — Résumé
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPdfPreview((v) => !v)}
              className="px-3 py-1.5 rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container text-xs font-medium transition-colors"
            >
              {showPdfPreview ? 'Summary View' : 'Preview PDF'}
            </button>
            <a
              href={PUBLIC_ASSETS.resume}
              download="Anurag_Podder_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-primary-container text-on-accent text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <a
              href={PUBLIC_ASSETS.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-glass bg-surface-card text-text-primary hover:border-primary-container text-xs font-medium transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open PDF</span>
            </a>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close résumé dialog"
              className="p-1.5 rounded-lg border border-border-glass bg-surface-card text-text-muted hover:text-text-primary transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {showPdfPreview ? (
          <div className="flex-1 min-h-[65vh] bg-surface-base p-3">
            <object
              data={PUBLIC_ASSETS.resume}
              type="application/pdf"
              className="w-full h-[65vh] rounded-lg border border-border-glass"
              aria-label="Anurag Podder Résumé PDF preview"
            >
              <div className="p-8 text-center text-sm text-text-muted space-y-3">
                <p>Embedded PDF preview is not supported in this browser.</p>
                <a
                  href={PUBLIC_ASSETS.resume}
                  download="Anurag_Podder_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-container text-on-accent font-semibold"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Anurag_Podder_Resume.pdf</span>
                </a>
              </div>
            </object>
          </div>
        ) : (
          <div className="p-6 overflow-y-auto space-y-6 text-sm">
            <div className="border-b border-border-glass pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl font-bold text-text-primary">
                  {PROFILE_DATA.name}
                </h3>
                <p className="text-xs text-primary-container font-medium mt-1">
                  {PROFILE_DATA.positioningTitle} · MBA Candidate @ TAPMI Manipal
                </p>
              </div>
              <div className="text-xs text-text-muted space-y-0.5 sm:text-right">
                <div>{PROFILE_DATA.contacts.academicEmail}</div>
                <div>{PROFILE_DATA.contacts.personalEmail}</div>
                <div>github.com/drkanurag · linkedin.com/in/anurag-podder-4a86211a6</div>
              </div>
            </div>

            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-accent-secondary mb-3">
                Education
              </h4>
              <div className="space-y-3">
                {educationItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-start justify-between gap-1"
                  >
                    <div>
                      <div className="font-semibold text-text-primary">{item.organization}</div>
                      <div className="text-xs text-text-muted">
                        {item.roleOrDegree} — {item.location}
                      </div>
                    </div>
                    <div className="text-xs font-mono text-primary-container shrink-0">
                      {item.period}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-accent-secondary mb-3">
                Professional Experience
              </h4>
              <div className="space-y-4">
                {experienceItems.map((item) => (
                  <div key={item.id}>
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1">
                      <div>
                        <div className="font-semibold text-text-primary">
                          {item.organization} — {item.roleOrDegree}
                        </div>
                        <div className="text-xs text-text-muted">{item.location}</div>
                      </div>
                      <div className="text-xs font-mono text-primary-container shrink-0">
                        {item.period}
                      </div>
                    </div>
                    <ul className="list-disc list-inside text-xs text-text-muted mt-2 space-y-1">
                      {item.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-accent-secondary mb-2">
                Selected Publication
              </h4>
              <p className="text-xs text-text-muted leading-relaxed">
                <strong className="text-text-primary">{BLUME_RESEARCH_DATA.shortTitle}:</strong>{' '}
                {BLUME_RESEARCH_DATA.title} ({BLUME_RESEARCH_DATA.journal},{' '}
                {BLUME_RESEARCH_DATA.volumeIssue}, {BLUME_RESEARCH_DATA.date}).
              </p>
            </section>
          </div>
        )}
      </div>
    </dialog>
  );
};
