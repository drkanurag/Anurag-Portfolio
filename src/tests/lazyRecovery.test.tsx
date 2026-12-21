import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../App';
import { loadProjectDetails } from '../lib/projectLoader';

vi.mock('../lib/projectLoader', () => ({
  loadProjectDetails: vi.fn(),
  clearProjectDetailsCache: vi.fn(),
}));

const mockLoad = vi.mocked(loadProjectDetails);

describe('Lazy project loading & error recovery', () => {
  beforeEach(() => {
    mockLoad.mockReset();
    window.history.replaceState(null, '', '/projects/roadvision-ai/');
    window.location.hash = '';
  });

  it('shows chunk reload guidance on failure and recovers on retry', async () => {
    mockLoad
      .mockRejectedValueOnce(new Error('Failed to fetch dynamically imported module'))
      .mockResolvedValueOnce({
        slug: 'roadvision-ai',
        order: 2,
        featured: true,
        featuredRank: '02',
        title: 'RoadVision AI — Test Recovery',
        shortTitle: 'RoadVision AI',
        subtitle: 'Test',
        tagline: 'Test',
        primaryDomain: 'AI & Machine Learning',
        domains: ['AI & Machine Learning'],
        tags: ['YOLOv8'],
        statusBadge: 'Test',
        maturity: 'Deployed',
        lastUpdated: '2026-10-19',
        accentColor: 'cyan',
        interactiveDemoType: 'architecture-overview',
        links: {},
        heroMetrics: [],
        caseStudy: {
          problem: { headline: 'P', context: 'C', painPoints: [] },
          solution: { headline: 'S', summary: 'Sum', keyCapabilities: [] },
          architecture: { patternName: 'Arch', summary: 'Sum', nodes: [], flows: [] },
          technologyDecisions: [],
          engineeringChallenges: [],
          results: { summary: 'Res', metrics: [] },
          limitationsAndNextSteps: { limitations: [], roadmap: [] },
        },
      });

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Reload page to load the latest application version.')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole('button', { name: /retry/i }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /RoadVision AI — Test Recovery/i })).toBeInTheDocument();
    });
  });

  it('handles navigating away cleanly while project details are still pending', async () => {
    let resolveLoad!: () => void;
    mockLoad.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveLoad = () =>
            resolve({
              slug: 'roadvision-ai',
              order: 2,
              featured: true,
              title: 'Delayed RoadVision',
              shortTitle: 'RoadVision AI',
              subtitle: 'Test',
              tagline: 'Test',
              primaryDomain: 'AI & Machine Learning',
              domains: ['AI & Machine Learning'],
              tags: [],
              statusBadge: 'Test',
              maturity: 'Deployed',
              lastUpdated: '2026-10-19',
              accentColor: 'cyan',
              interactiveDemoType: 'architecture-overview',
              links: {},
              heroMetrics: [],
              caseStudy: {
                problem: { headline: 'P', context: 'C', painPoints: [] },
                solution: { headline: 'S', summary: 'Sum', keyCapabilities: [] },
                architecture: { patternName: 'Arch', summary: 'Sum', nodes: [], flows: [] },
                technologyDecisions: [],
                engineeringChallenges: [],
                results: { summary: 'Res', metrics: [] },
                limitationsAndNextSteps: { limitations: [], roadmap: [] },
              },
            });
        })
    );

    render(<App />);
    expect(screen.getByText('Loading case study...')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /all projects|back/i }));
    resolveLoad();

    await waitFor(() => {
      expect(screen.queryByText('Delayed RoadVision')).not.toBeInTheDocument();
    });
  });
});
