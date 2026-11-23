// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { GlareCard } from './glare-card';

describe('Aceternity/GlareCard (vendored, unmodified)', () => {
  it('renders its content and survives pointer movement', () => {
    const { container } = render(
      <GlareCard className='gc-x'>
        <p>glare</p>
      </GlareCard>,
    );
    expect(screen.getByText('glare')).toBeInTheDocument();
    const root = container.firstElementChild as HTMLElement;
    expect(() => {
      fireEvent.pointerEnter(root);
      fireEvent.pointerMove(root, { clientX: 5, clientY: 5 });
      fireEvent.pointerLeave(root);
    }).not.toThrow();
  });
});
