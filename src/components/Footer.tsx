import React from 'react';
import { STATIC_NAV_ROUTES } from '../lib/catalogueEngine';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  return (
    <footer className="w-full bg-surface-base border-t border-border-glass">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 sm:px-6 lg:px-8 max-w-[1320px] mx-auto py-8 gap-4">
        <div className="text-center md:text-left">
          <span className="font-display text-sm font-bold text-text-primary">Anurag Podder</span>
          <span className="mx-2 text-text-muted">·</span>
          <span className="text-xs text-text-muted">
            © 2026 Anurag Podder. Built with React, TypeScript &amp; Tailwind CSS.
          </span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-5 text-xs">
          {STATIC_NAV_ROUTES.map((route) => (
            <a
              key={route.id}
              href={route.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(route.id);
              }}
              className="text-text-muted hover:text-primary-container transition-colors"
            >
              {route.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
};
