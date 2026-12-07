// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GatewayOverhead, { GatewayOverhead as Named } from './gateway-svg-illustration';

const slot = (root: ParentNode, name: string) => root.querySelector(`[data-slot="${name}"]`);

describe('Cult UI/GatewaySvgIllustration (vendored, unmodified)', () => {
  it('draws three nodes joined to a hub over a grid', () => {
    const { container } = render(<GatewayOverhead className='w-72' />);
    expect(GatewayOverhead).toBe(Named);
    expect(screen.getByTitle('Gateway Overhead')).toBeInTheDocument();
    const svg = slot(container, 'gateway-overhead') as SVGSVGElement;
    expect(svg).toHaveClass('w-72');
    expect(svg.querySelectorAll('[data-slot="gateway-overhead-node-box"]')).toHaveLength(3);
    expect(svg.querySelectorAll('[data-slot="gateway-overhead-settings-icon"]')).toHaveLength(2);
    expect(slot(svg, 'gateway-overhead-center-icon')).not.toBeNull();
    for (const line of ['left', 'center', 'right', 'bottom']) {
      expect(slot(svg, `gateway-overhead-${line}-line`), line).not.toBeNull();
    }
  });

  it('can drop the grid and swap icons', () => {
    const grid = render(<GatewayOverhead />).container.querySelectorAll('*').length;
    const { container } = render(<GatewayOverhead showBackgroundGrid={false} leftIcon={<g data-testid='left' />} centerIcon={<g data-testid='mid' />} />);
    expect(container.querySelectorAll('*').length).toBeLessThan(grid);
    expect(container.querySelector('[data-testid="left"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="mid"]')).not.toBeNull();
    expect(slot(container, 'gateway-overhead-left-icon')).toBeNull();
    expect(slot(container, 'gateway-overhead-center-icon')).toBeNull();
  });

  it('gives each instance its own ids', () => {
    const { container } = render(
      <>
        <GatewayOverhead />
        <GatewayOverhead />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
