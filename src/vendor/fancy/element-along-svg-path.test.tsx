// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ElementAlongPath from './element-along-svg-path';

describe('Fancy/ElementAlongPath (vendored, unmodified)', () => {
  it('draws the path and renders the travelling element', () => {
    const { container } = render(
      <ElementAlongPath path='M0,0 L100,0' viewBox='0 0 100 10' showPath>
        <span>dot</span>
      </ElementAlongPath>,
    );
    expect(container.querySelector('svg')?.getAttribute('viewBox')).toBe('0 0 100 10');
    expect(container.querySelector('path')?.getAttribute('d')).toBe('M0,0 L100,0');
    expect(screen.getByText('dot')).toBeInTheDocument();
  });
});
