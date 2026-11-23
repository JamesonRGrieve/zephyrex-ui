// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ElasticLine from './elastic-line';

describe('Fancy/ElasticLine (vendored, unmodified)', () => {
  it('draws one stroked path in an svg', () => {
    const { container } = render(<ElasticLine strokeWidth={3} className='line-x' />);
    const path = container.querySelector('svg path');
    expect(path).not.toBeNull();
    expect(path?.getAttribute('stroke-width')).toBe('3');
    expect(container.querySelector('.line-x')).not.toBeNull();
  });
});
