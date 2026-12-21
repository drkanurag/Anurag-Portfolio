import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import App from '../App';

describe('App core interactions', () => {
  beforeEach(() => {
    localStorage.clear();
    window.location.hash = '';
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.dataset.motion = 'normal';
  });

  it('renders homepage headline and toggles light theme attribute', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();

    const toggle = screen.getByRole('button', { name: /toggle theme/i });
    fireEvent.click(toggle);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('portfolio-theme')).toBe('light');
  });

  it('shows empty state when catalogue search has zero matches', () => {
    render(<App />);
    const search = screen.getByRole('searchbox', { name: /search projects/i });
    fireEvent.change(search, { target: { value: 'nonexistent-project-xyz' } });
    expect(screen.getByText('No matching projects')).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /clear all filters/i })[0]);
    expect(screen.queryByText('No matching projects')).not.toBeInTheDocument();
  });

  it('renders custom 404 state for invalid project route', () => {
    window.location.hash = '#/projects/invalid-slug-abc';
    render(<App />);
    expect(screen.getByText('Project page not found')).toBeInTheDocument();
  });

  it('toggles reduced motion preference globally', () => {
    render(<App />);
    const motionBtn = screen.getByRole('button', { name: /reduce motion/i });
    fireEvent.click(motionBtn);
    expect(document.documentElement.dataset.motion).toBe('reduced');
    expect(localStorage.getItem('portfolio-motion')).toBe('reduced');
  });
});
