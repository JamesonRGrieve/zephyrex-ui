// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextShimmerWave } from './text-shimmer-wave';

describe('Motion Primitives/TextShimmerWave (vendored, unmodified)', () => {
  it('renders the full text', () => {
    const { container } = render(<TextShimmerWave>Wave</TextShimmerWave>);
    expect(container).toHaveTextContent('Wave');
  });

  it('renders one span per character', () => {
    const { container } = render(<TextShimmerWave>Wave</TextShimmerWave>);
    expect(container.querySelectorAll('span')).toHaveLength(4);
  });

  it('renders a paragraph root by default', () => {
    const { container } = render(<TextShimmerWave>Wave</TextShimmerWave>);
    expect((container.firstChild as HTMLElement).tagName).toBe('P');
  });

  it('honors the `as` element type and merges className', () => {
    const { container } = render(
      <TextShimmerWave as='h3' className='text-primary'>
        Hi
      </TextShimmerWave>,
    );
    const root = container.querySelector('h3');
    expect(root).toBeTruthy();
    expect(root).toHaveClass('text-primary');
  });
});
