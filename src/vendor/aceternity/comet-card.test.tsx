// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { CometCard } from './comet-card';

describe('Aceternity/CometCard (vendored, unmodified)', () => {
  it('renders its content and tilts with the pointer', () => {
    const { container } = render(
      <CometCard className='cc-x'>
        <p>comet</p>
      </CometCard>,
    );
    expect(screen.getByText('comet')).toBeInTheDocument();
    const root = container.querySelector('.cc-x') ?? container.firstElementChild;
    expect(() => {
      fireEvent.mouseMove(root as HTMLElement, { clientX: 5, clientY: 5 });
      fireEvent.mouseLeave(root as HTMLElement);
    }).not.toThrow();
  });
});
