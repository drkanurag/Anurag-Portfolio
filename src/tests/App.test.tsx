import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';

describe('App production-readiness interactions', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
    window.location.hash = '';
    document.documentElement.dataset.theme = 'dark';
    document.documentElement.dataset.motion = 'normal';
  });

  it('renders homepage headline and cycles explicit theme override (system -> light -> dark -> system)', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    // No auto-persisted override on initial load
    expect(localStorage.getItem('portfolio-theme-override')).toBeNull();

    const themeBtn = screen.getByRole('button', { name: /theme:/i });
    fireEvent.click(themeBtn);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem('portfolio-theme-override')).toBe('light');

    fireEvent.click(themeBtn);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(localStorage.getItem('portfolio-theme-override')).toBe('dark');

    fireEvent.click(themeBtn);
    expect(localStorage.getItem('portfolio-theme-override')).toBeNull();
  });

  it('restores URL-driven catalogue filters and clears atomically', () => {
    window.location.hash = '#catalogue?domain=Android+%26+Desktop&q=Speedometer&sort=recent';
    render(<App />);

    const search = screen.getByRole('searchbox', { name: /search projects/i });
    expect(search).toHaveValue('Speedometer');
    expect(screen.getByRole('combobox', { name: /sort projects/i })).toHaveValue('recent');

    fireEvent.click(screen.getAllByRole('button', { name: /clear all filters/i })[0]);
    expect(search).toHaveValue('');
    expect(window.location.hash).toBe('#catalogue');
  });

  it('preserves route when activating skip-to-content link on 404 route', () => {
    window.location.hash = '#/projects/invalid-slug-abc';
    render(<App />);
    expect(screen.getByText('Project page not found')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Skip to main content' }));
    expect(window.location.hash).toBe('#/projects/invalid-slug-abc');
    expect(document.getElementById('main-content')).toHaveFocus();
  });

  it('cycles motion override preference explicitly without silently persisting OS defaults', () => {
    render(<App />);
    expect(localStorage.getItem('portfolio-motion-override')).toBeNull();

    const motionBtn = screen.getByRole('button', { name: /motion:/i });
    fireEvent.click(motionBtn);
    expect(document.documentElement.dataset.motion).toBe('reduced');
    expect(localStorage.getItem('portfolio-motion-override')).toBe('reduced');

    fireEvent.click(motionBtn);
    expect(document.documentElement.dataset.motion).toBe('normal');
    expect(localStorage.getItem('portfolio-motion-override')).toBe('normal');

    fireEvent.click(motionBtn);
    expect(localStorage.getItem('portfolio-motion-override')).toBeNull();
  });

  it('closes command palette on single Escape when search returns zero results', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /search portfolio/i }));
    const input = screen.getByRole('combobox', {
      name: /search projects, technologies, research, and sections/i,
    });
    fireEvent.change(input, { target: { value: 'zzzz-no-match-999' } });
    expect(screen.getAllByText('No matching results').length).toBeGreaterThanOrEqual(1);

    fireEvent.keyDown(input, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('does not trigger search selection when pressing Enter on close button', () => {
    render(<App />);
    const before = window.location.href;
    fireEvent.click(screen.getByRole('button', { name: /search portfolio/i }));
    const closeBtn = screen.getByRole('button', { name: 'Close search dialog' });
    closeBtn.focus();
    fireEvent.keyDown(closeBtn, { key: 'Enter' });
    expect(window.location.href).toBe(before);
  });

  it('rejects malformed email in contact form without calling fetch', () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    render(<App />);

    const emailInput = screen.getByLabelText(/email address/i) as HTMLInputElement;
    fireEvent.change(screen.getByLabelText(/your name/i), { target: { value: 'Test User' } });
    fireEvent.change(emailInput, { target: { value: 'not-an-email' } });
    fireEvent.change(screen.getByLabelText(/message/i), { target: { value: 'Hello!' } });
    // Native constraint validation blocks submission
    expect(emailInput.validity.valid).toBe(false);
    // Explicitly fire submit to verify JS-side inline validation also blocks fetch
    fireEvent.submit(emailInput.closest('form')!);

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/valid email address/i)).toBeInTheDocument();
    fetchSpy.mockRestore();
  });
});
