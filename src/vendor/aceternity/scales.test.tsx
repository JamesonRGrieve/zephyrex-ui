// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { Scales, ScalesContainer } from './scales';

describe('Aceternity/Scales (vendored, unmodified)', () => {
  it('wraps content in a scaled container', () => {
    render(
      <ScalesContainer containerClassName='sc-x'>
        <p>scaled</p>
      </ScalesContainer>,
    );
    expect(screen.getByText('scaled')).toBeInTheDocument();
    expect(document.querySelector('.sc-x')).not.toBeNull();
  });

  it('renders the scale pattern on its own for each orientation', () => {
    for (const orientation of ['horizontal', 'vertical', 'diagonal'] as const) {
      const { container } = render(<Scales orientation={orientation} className={`s-${orientation}`} />);
      expect(container.querySelector(`.s-${orientation}`)).not.toBeNull();
    }
  });
});
