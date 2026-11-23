// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { MagneticButton } from './magnetic-button';

describe('Aceternity/MagneticButton (vendored, unmodified)', () => {
  it('renders its child and follows the pointer without throwing', () => {
    const { container } = render(
      <MagneticButton strength={0.5}>
        <button type='button'>Pull</button>
      </MagneticButton>,
    );
    expect(screen.getByRole('button', { name: 'Pull' })).toBeInTheDocument();
    const root = container.firstElementChild as HTMLElement;
    expect(() => {
      fireEvent.mouseMove(root, { clientX: 10, clientY: 10 });
      fireEvent.mouseLeave(root);
    }).not.toThrow();
  });
});
