// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HexagonPattern } from './hexagon-pattern';

describe('Magic UI/HexagonPattern (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive svg with a tiling pattern', () => {
    const { container } = render(<HexagonPattern />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('pattern')).not.toBeNull();
  });

  it('draws polygon outlines for a solid stroke', () => {
    const { container } = render(<HexagonPattern strokeDasharray='0' />);
    expect(container.querySelectorAll('pattern polygon').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('pattern line')).toHaveLength(0);
  });

  it('draws deduplicated edge lines for a dashed stroke', () => {
    const { container } = render(<HexagonPattern strokeDasharray='4 2' />);
    expect(container.querySelectorAll('pattern line').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('pattern polygon')).toHaveLength(0);
  });

  it('renders highlighted hexagons for the hexagons prop', () => {
    const { container: without } = render(<HexagonPattern />);
    const { container: withHexes } = render(
      <HexagonPattern
        hexagons={[
          [0, 0],
          [1, 1],
        ]}
      />,
    );
    expect(withHexes.querySelectorAll('polygon').length).toBeGreaterThan(without.querySelectorAll('polygon').length);
  });

  it('merges a custom className onto the svg', () => {
    const { container } = render(<HexagonPattern className='hex-x' />);
    expect(container.querySelector('svg')).toHaveClass('hex-x');
  });
});
