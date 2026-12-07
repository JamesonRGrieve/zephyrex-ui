// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { GatewayEndpoint } from './gateway-endpoint-illustration';

const slot = (root: ParentNode, name: string) => root.querySelector(`[data-slot="${name}"]`);

describe('Cult UI/GatewayEndpointIllustration (vendored, unmodified)', () => {
  it('draws four provider bubbles around the Vercel hub', () => {
    const { container } = render(<GatewayEndpoint className='mx-auto' />);
    const svg = slot(container, 'gateway-endpoint') as SVGSVGElement;
    expect(svg).toHaveClass('mx-auto');
    for (const corner of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) {
      expect(slot(svg, `gateway-endpoint-${corner}-icon`), corner).not.toBeNull();
      expect(slot(svg, `gateway-endpoint-${corner}-line`), corner).not.toBeNull();
    }
    expect(slot(svg, 'gateway-endpoint-openai-icon')).not.toBeNull();
    expect(slot(svg, 'gateway-endpoint-more-icon')).not.toBeNull();
    expect(slot(svg, 'gateway-endpoint-vercel-logo')).toHaveAttribute('fill', 'black');
    expect(slot(svg, 'gateway-endpoint-top-left-line')).toHaveAttribute('stroke', '#0067D6');
  });

  it('accepts colours, size and custom icons, and can hide the radial circles', () => {
    const plain = render(<GatewayEndpoint showRadialCircles={false} />).container;
    const full = render(<GatewayEndpoint />).container;
    expect(plain.querySelectorAll('circle').length).toBeLessThan(full.querySelectorAll('circle').length);
    const { container } = render(
      <GatewayEndpoint width={200} height={90} logoColor='white' topLeftLineColor='lime' topLeftIcon={<g data-testid='custom' />} />,
    );
    const svg = slot(container, 'gateway-endpoint') as SVGSVGElement;
    expect(svg).toHaveAttribute('width', '200');
    expect(slot(svg, 'gateway-endpoint-top-left-line')).toHaveAttribute('stroke', 'lime');
    expect(slot(svg, 'gateway-endpoint-vercel-logo')).toHaveAttribute('fill', 'white');
    expect(svg.querySelector('[data-testid="custom"]')).not.toBeNull();
    expect(slot(svg, 'gateway-endpoint-openai-icon')).toBeNull();
  });
});
