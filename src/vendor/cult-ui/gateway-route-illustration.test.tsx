// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GatewayRouting } from './gateway-route-illustration';

const slot = (root: ParentNode, name: string) => root.querySelector(`[data-slot="${name}"]`);

describe('Cult UI/GatewayRouteIllustration (vendored, unmodified)', () => {
  it('draws the routing scene with default icons and a gradient ring', () => {
    const { container } = render(<GatewayRouting className='w-full' />);
    const svg = slot(container, 'gateway-routing') as SVGSVGElement;
    expect(svg).toHaveAttribute('width', '264');
    expect(svg).toHaveClass('w-full');
    expect(slot(svg, 'gateway-routing-gradient-ring')).not.toBeNull();
    expect(svg.querySelectorAll('[data-slot="gateway-routing-icon-bubble"]')).toHaveLength(3);
    for (const icon of ['gemini', 'anthropic', 'cohere']) {
      expect(slot(svg, `gateway-routing-${icon}-icon`)).not.toBeNull();
    }
    expect(slot(svg, 'gateway-routing-top-arc')).toHaveAttribute('stroke', '#0067D6');
  });

  it('takes colours, size and replacement icons, and can drop the ring', () => {
    const { container } = render(
      <GatewayRouting width={100} height={50} showGradientRing={false} topArcColor='red' iconBoxFill='black' topIcon={<g data-testid='top' />} />,
    );
    const svg = slot(container, 'gateway-routing') as SVGSVGElement;
    expect(svg).toHaveAttribute('height', '50');
    expect(slot(svg, 'gateway-routing-gradient-ring')).toBeNull();
    expect(slot(svg, 'gateway-routing-top-arc')).toHaveAttribute('stroke', 'red');
    expect(slot(svg, 'gateway-routing-icon-bubble')).toHaveAttribute('fill', 'black');
    expect(svg.querySelector('[data-testid="top"]')).not.toBeNull();
    expect(slot(svg, 'gateway-routing-gemini-icon')).toBeNull();
  });

  it('gives each instance its own clip ids', () => {
    const { container } = render(
      <>
        <GatewayRouting />
        <GatewayRouting />
      </>,
    );
    const ids = [...container.querySelectorAll('clipPath')].map((clip) => clip.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.every((id) => !id.includes(':'))).toBe(true);
  });
});
