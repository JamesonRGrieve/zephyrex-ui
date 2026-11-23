// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';

import { describe, expect, it } from 'vitest';
import { WobbleCard } from './wobble-card';

describe('Aceternity/WobbleCard (vendored, unmodified)', () => {
  it('renders its content and wobbles with the pointer', () => {
    const { container } = render(
      <WobbleCard containerClassName='wc-x'>
        <p>wobble</p>
      </WobbleCard>,
    );
    expect(screen.getByText('wobble')).toBeInTheDocument();
    const root = container.querySelector('.wc-x') as HTMLElement;
    expect(() => {
      fireEvent.mouseEnter(root);
      fireEvent.mouseMove(root, { clientX: 10, clientY: 10 });
      fireEvent.mouseLeave(root);
    }).not.toThrow();
  });
});
