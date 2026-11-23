// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GooeySvgFilter from './gooey-svg-filter';

describe('Fancy/GooeySvgFilter (vendored, unmodified)', () => {
  it('defines a hidden filter under the given id', () => {
    const { container } = render(<GooeySvgFilter id='goo' />);
    expect(container.querySelector('svg')).toHaveClass('hidden');
    expect(container.querySelector('filter#goo')).not.toBeNull();
    expect(container.querySelector('feGaussianBlur')).not.toBeNull();
  });
});
