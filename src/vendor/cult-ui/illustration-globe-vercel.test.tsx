// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DemoDefault, { DEFAULT_NODES, DemoGlobeVercel, DeployGlobe, MERIDIANS, ROWS } from './illustration-globe-vercel';

const markers = (root: HTMLElement) => root.querySelectorAll('[data-slot="deploy-globe-node-marker"]');
const routes = (root: HTMLElement) => root.querySelectorAll('path[stroke^="url(#"]');

describe('Cult UI/IllustrationGlobeVercel (vendored, unmodified)', () => {
  it('draws a wireframe half-globe with a route and marker per node', () => {
    const { container } = render(<DeployGlobe className='extra' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-slot', 'deploy-globe');
    expect(root).toHaveClass('extra');
    const svg = root.querySelector('[data-slot="deploy-globe-svg"]') as SVGSVGElement;
    expect(svg).toHaveAttribute('viewBox', '-1 -1 802 402');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(markers(root)).toHaveLength(DEFAULT_NODES.length);
    expect(routes(root)).toHaveLength(DEFAULT_NODES.length);
    expect(screen.getByText('deployed')).toBeInTheDocument();
    expect([MERIDIANS.length, ROWS.length]).toEqual([9, 9]);
  });

  it('labels each status, and drops the routes when the deploy failed', () => {
    const { container, rerender } = render(<DeployGlobe status='deploying' />);
    expect(screen.getByText('deploying…')).toBeInTheDocument();
    rerender(<DeployGlobe status='error' />);
    expect(screen.getByText('failed')).toBeInTheDocument();
    expect(routes(container)).toHaveLength(0);
    expect(markers(container)).toHaveLength(DEFAULT_NODES.length);
  });

  it('replays the animation by remounting the drawing', () => {
    const onReplay = vi.fn();
    const { container } = render(<DeployGlobe onReplay={onReplay} />);
    const before = container.querySelector('[data-slot="deploy-globe-svg"]');
    fireEvent.click(screen.getByRole('button', { name: 'Replay globe animation' }));
    expect(onReplay).toHaveBeenCalledOnce();
    expect(container.querySelector('[data-slot="deploy-globe-svg"]')).not.toBe(before);
  });

  it('marks node ends with a built-in icon, a custom path, or a plain dot', () => {
    const { container } = render(
      <DeployGlobe
        nodes={[
          { id: 'a', trajectory: [[1, 0], [1, 1]], icon: 'triangle' },
          { id: 'b', trajectory: [[-1, 0], [-1, 1]], icon: { d: 'M0 0H4V4Z', viewBox: '0 0 4 4' } },
          { id: 'c', trajectory: [[0, 0], [0, 1]] },
        ]}
      />,
    );
    const [triangle, custom, dot] = [...markers(container)];
    expect(triangle?.querySelector('path')).toHaveAttribute('d', 'M8 1L15 14H1L8 1Z');
    expect(custom?.querySelector('path')).toHaveAttribute('d', 'M0 0H4V4Z');
    expect(dot?.querySelector('path')).toBeNull();
    expect(dot?.querySelector('circle[r="8"]')).not.toBeNull();
  });

  it('lets the demo switch status, node icons and accent colour', () => {
    const { container } = render(<DemoDefault />);
    expect(DemoDefault).toBe(DemoGlobeVercel);
    expect(container.querySelector('[data-slot="deploy-globe-controls"]')).not.toBeNull();
    expect(markers(container)[0]?.querySelector('path')).toHaveAttribute('d', 'M8 1L15 14H1L8 1Z');
    fireEvent.click(screen.getByRole('button', { name: 'Dots' }));
    expect(markers(container)[0]?.querySelector('path')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'error' }));
    expect(screen.getByText('failed')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'deploying' }));
    fireEvent.click(screen.getByTitle('Rose'));
    expect(screen.getByText('deploying…')).toBeInTheDocument();
    expect(container.innerHTML).toContain('#F43F5E');
  });
});
