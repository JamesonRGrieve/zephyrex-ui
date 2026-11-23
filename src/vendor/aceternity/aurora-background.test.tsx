// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { AuroraBackground } from './aurora-background';

describe('Aceternity/AuroraBackground (vendored, unmodified)', () => {
  it('renders its children over the aurora and merges a className', () => {
    const { container } = render(
      <AuroraBackground className='au-x'>
        <p>hello</p>
      </AuroraBackground>,
    );
    expect(screen.getByText('hello')).toBeInTheDocument();
    expect(container.querySelector('.au-x')).not.toBeNull();
  });

  it('drops the radial mask when showRadialGradient is false', () => {
    const on = render(<AuroraBackground><p>a</p></AuroraBackground>).container.innerHTML;
    const off = render(<AuroraBackground showRadialGradient={false}><p>a</p></AuroraBackground>).container.innerHTML;
    expect(on).not.toBe(off);
  });
});
