// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FluidAIWorkloads } from './fluid-ai-workloads';

const slot = (root: ParentNode, name: string) => root.querySelector(`[data-slot="${name}"]`);

describe('Cult UI/FluidAIWorkloads (vendored, unmodified)', () => {
  it('draws the titled illustration with every part at its default size', () => {
    const { container } = render(<FluidAIWorkloads className='w-full' />);
    expect(screen.getByTitle('Fluid AI workloads illustration')).toBeInTheDocument();
    const svg = slot(container, 'fluid-ai-workloads') as SVGSVGElement;
    expect(svg).toHaveAttribute('width', '448');
    expect(svg).toHaveAttribute('height', '195');
    expect(svg).toHaveClass('w-full');
    for (const part of ['defs', 'shadow-layer', 'left-card', 'connector', 'center-card', 'branch-lines', 'right-cards']) {
      expect(slot(svg, `fluid-ai-workloads-${part}`), part).not.toBeNull();
    }
    const strokes = [...(slot(svg, 'fluid-ai-workloads-branch-lines') as Element).querySelectorAll('path')].map((p) => p.getAttribute('stroke'));
    expect(strokes).toEqual(expect.arrayContaining(['#52AEFF', '#E5484D', '#FFB224', '#45DEC4']));
  });

  it('takes size and colours', () => {
    const { container } = render(<FluidAIWorkloads width={224} height={97} lineColorTop='red' connectorLineColor='blue' backgroundColor='black' />);
    const svg = slot(container, 'fluid-ai-workloads') as SVGSVGElement;
    expect(svg).toHaveAttribute('width', '224');
    expect(slot(svg, 'fluid-ai-workloads-connector')).toHaveAttribute('stroke', 'blue');
    expect(svg.querySelector('rect')).toHaveAttribute('fill', 'black');
    const strokes = [...(slot(svg, 'fluid-ai-workloads-branch-lines') as Element).querySelectorAll('path')].map((p) => p.getAttribute('stroke'));
    expect(strokes).toContain('red');
  });

  it('keeps ids unique across instances', () => {
    const { container } = render(
      <>
        <FluidAIWorkloads />
        <FluidAIWorkloads />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
