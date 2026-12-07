// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IllustrationGraph, defaultDataPoints } from './illustration-graph';

const lines = (root: ParentNode) => [...(root.querySelector('[data-slot="illustration-graph-lines"]') as Element).querySelectorAll('path')];

describe('Cult UI/IllustrationGraph (vendored, unmodified)', () => {
  it('draws the titled error-rate card with its labels and an overlaid error segment', () => {
    const { container } = render(<IllustrationGraph className='w-full' />);
    expect(screen.getByTitle('API error rate graph')).toBeInTheDocument();
    const svg = container.querySelector('[data-slot="illustration-graph"]') as SVGSVGElement;
    expect(svg).toHaveAttribute('width', '450');
    expect(svg).toHaveClass('w-full');
    for (const text of ['5xx', 'api / api/error rate / error rate', '40%', '20%', '0%', 'now', '12h ago', 'Investigate 12h ago / now']) {
      expect(screen.getByText(text), text).toBeInTheDocument();
    }
    const [full, error] = lines(svg);
    expect(full).toHaveAttribute('stroke', '#0070F3');
    expect(full?.getAttribute('d')).toMatch(/^M40 107 L102 107/);
    expect(full?.getAttribute('d')?.split('L')).toHaveLength(defaultDataPoints.length);
    expect(error?.getAttribute('d')).toMatch(/^M216\.5 107/);
    expect(svg.querySelectorAll('line[stroke-dasharray="1 3"]')).toHaveLength(2);
  });

  it('takes its own data, labels and region, and can hide the highlight', () => {
    const { container, rerender } = render(
      <IllustrationGraph
        badgeText='4xx'
        headerText='edge'
        footerText='Look'
        yAxisLabels={['3', '2', '1']}
        primaryLineColor='green'
        dataPoints={[
          { x: 10, y: 1 },
          { x: 50, y: 2 },
          { x: 90, y: 3 },
        ]}
        errorRegion={{ start: 40, end: 60 }}
      />,
    );
    expect(screen.getByText('4xx')).toBeInTheDocument();
    expect(screen.getByText('Look')).toBeInTheDocument();
    expect(lines(container)[1]).toHaveAttribute('d', 'M50 2');
    expect(lines(container)[0]).toHaveAttribute('stroke', 'green');
    rerender(<IllustrationGraph showHighlightArea={false} />);
    expect(lines(container)).toHaveLength(1);
    expect(container.querySelectorAll('line[stroke-dasharray="1 3"]')).toHaveLength(0);
  });

  it('draws a custom badge icon and keeps filter ids unique', () => {
    const { container } = render(
      <>
        <IllustrationGraph customBadgeIcon={<circle data-testid='icon' />} />
        <IllustrationGraph />
      </>,
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    const ids = [...container.querySelectorAll('filter')].map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
