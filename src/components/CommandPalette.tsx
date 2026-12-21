import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, FileText, Search, X } from 'lucide-react';
import { BLUME_RESEARCH_DATA } from '../data/research';
import { filterProjectsCatalogue, STATIC_NAV_ROUTES } from '../lib/catalogueEngine';
import { ProjectSlug } from '../types/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (slug: ProjectSlug) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenResume: () => void;
}

type PaletteAction = {
  id: string;
  group: 'Projects' | 'Research' | 'Sections' | 'Actions';
  title: string;
  subtitle: string;
  transfersFocus?: boolean;
  onSelect: () => void;
};

function highlightMatch(text: string, query: string): React.ReactNode {
  const trimmed = query.trim();
  if (!trimmed) return text;
  const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    part.toLowerCase() === trimmed.toLowerCase() ? (
      <mark key={i} className="bg-primary-container/25 text-text-primary rounded px-0.5">
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
  onNavigateSection,
  onOpenResume,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipFocusRestoreRef = useRef(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      skipFocusRestoreRef.current = false;
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) {
        dialog.showModal();
      }
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      if (dialog.open) {
        dialog.close();
      }
      const prev = previousFocusRef.current;
      previousFocusRef.current = null;
      if (!skipFocusRestoreRef.current && prev && prev.isConnected && prev.offsetParent !== null) {
        requestAnimationFrame(() => prev.focus());
      }
      skipFocusRestoreRef.current = false;
    }
  }, [isOpen]);

  const matchingProjects = useMemo(
    () => filterProjectsCatalogue({ searchQuery: query }),
    [query]
  );

  const actions = useMemo<PaletteAction[]>(() => {
    const q = query.trim().toLowerCase();
    const list: PaletteAction[] = [];

    for (const p of matchingProjects) {
      list.push({
        id: `project-${p.slug}`,
        group: 'Projects',
        title: p.title,
        subtitle: `${p.primaryDomain} · ${p.tags.slice(0, 4).join(', ')}`,
        transfersFocus: true,
        onSelect: () => {
          skipFocusRestoreRef.current = true;
          onSelectProject(p.slug);
          onClose();
        },
      });
    }

    const researchBlob = `${BLUME_RESEARCH_DATA.title} ${BLUME_RESEARCH_DATA.uin} ${BLUME_RESEARCH_DATA.journal}`.toLowerCase();
    if (!q || researchBlob.includes(q)) {
      list.push({
        id: 'research-blume',
        group: 'Research',
        title: BLUME_RESEARCH_DATA.shortTitle,
        subtitle: `${BLUME_RESEARCH_DATA.journal} · ${BLUME_RESEARCH_DATA.date}`,
        transfersFocus: true,
        onSelect: () => {
          skipFocusRestoreRef.current = true;
          onSelectProject('blume-research');
          onClose();
        },
      });
    }

    for (const r of STATIC_NAV_ROUTES) {
      if (!q || r.label.toLowerCase().includes(q)) {
        list.push({
          id: `section-${r.id}`,
          group: 'Sections',
          title: `Go to ${r.label}`,
          subtitle: `Section ${r.number}`,
          transfersFocus: true,
          onSelect: () => {
            skipFocusRestoreRef.current = true;
            onNavigateSection(r.id);
            onClose();
          },
        });
      }
    }

    if (!q || 'resume cv pdf download'.includes(q)) {
      list.push({
        id: 'action-resume',
        group: 'Actions',
        title: 'View Résumé',
        subtitle: 'Open summary sheet and download PDF',
        transfersFocus: true,
        onSelect: () => {
          skipFocusRestoreRef.current = true;
          onOpenResume();
        },
      });
    }

    return list;
  }, [matchingProjects, query, onSelectProject, onNavigateSection, onOpenResume, onClose]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    optionRefs.current[activeIndex]?.scrollIntoView?.({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      onClose();
    }
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if (actions.length === 0) return;

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActiveIndex((index) => (index + 1) % actions.length);
        break;
      case 'ArrowUp':
        event.preventDefault();
        setActiveIndex((index) => (index - 1 + actions.length) % actions.length);
        break;
      case 'Enter':
        event.preventDefault();
        actions[activeIndex]?.onSelect();
        break;
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-title"
      onKeyDown={handleDialogKeyDown}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="w-[min(92vw,42rem)] p-0 rounded-2xl bg-surface-card text-text-primary border border-border-glass shadow-2xl overflow-hidden m-auto"
    >
      <div>
        <h2 id="command-palette-title" className="sr-only">
          Search Portfolio
        </h2>

        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-glass">
          <Search className="w-4 h-4 text-primary-container shrink-0" />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-label="Search projects, technologies, research, and sections"
            aria-expanded="true"
            aria-controls="command-palette-list"
            aria-activedescendant={actions[activeIndex]?.id}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Search projects, skills, technologies, research, or sections..."
            className="w-full bg-transparent text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search dialog"
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-elevated transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Polite live region announcing result count */}
        <p role="status" aria-live="polite" className="sr-only">
          {actions.length === 0
            ? 'No matching results'
            : `${actions.length} result${actions.length === 1 ? '' : 's'} available`}
        </p>

        <div
          id="command-palette-list"
          role="listbox"
          aria-label="Search results"
          className="max-h-96 overflow-y-auto p-2"
        >
          {actions.length === 0 ? (
            <div className="py-10 px-4 text-center">
              <p className="text-sm font-medium text-text-primary">No matching results</p>
              <p className="text-xs text-text-muted mt-1">
                Try searching for Python, Airflow, PostgreSQL, RoadVision, or Research.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {actions.map((action, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={action.id}
                    ref={(el) => {
                      optionRefs.current[index] = el;
                    }}
                    id={action.id}
                    role="option"
                    aria-selected={isActive}
                    tabIndex={-1}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={action.onSelect}
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors ${
                      isActive
                        ? 'bg-primary-container/15 text-text-primary'
                        : 'hover:bg-surface-elevated text-text-primary'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      {action.group === 'Research' ? (
                        <BookOpen className="w-4 h-4 text-accent-secondary mt-0.5 shrink-0" />
                      ) : action.group === 'Actions' ? (
                        <FileText className="w-4 h-4 text-primary-container mt-0.5 shrink-0" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-primary-container mt-0.5 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">
                          {highlightMatch(action.title, query)}
                        </div>
                        <div className="text-xs text-text-muted truncate">
                          <span className="font-medium text-accent-secondary">{action.group}</span>
                          {' · '}
                          {highlightMatch(action.subtitle, query)}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-border-glass bg-surface-elevated/60 text-[11px] text-text-muted">
          <span>Use ↑ ↓ arrows to navigate, Enter to select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </dialog>
  );
};
