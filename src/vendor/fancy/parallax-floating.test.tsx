// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Floating, { FloatingElement } from './parallax-floating';

describe('Fancy/ParallaxFloating (vendored, unmodified)', () => {
  it('renders floating elements inside the container', () => {
    const { container } = render(
      <Floating className='float-root'>
        <FloatingElement depth={1}>
          <span>near</span>
        </FloatingElement>
        <FloatingElement depth={3}>
          <span>far</span>
        </FloatingElement>
      </Floating>,
    );
    expect(container.querySelector('.float-root')).not.toBeNull();
    expect(screen.getByText('near')).toBeInTheDocument();
    expect(screen.getByText('far')).toBeInTheDocument();
  });

  it('follows the pointer without throwing and unmounts cleanly', () => {
    const { container, unmount } = render(
      <Floating>
        <FloatingElement>
          <span>x</span>
        </FloatingElement>
      </Floating>,
    );
    expect(() => fireEvent.mouseMove(container.firstElementChild as HTMLElement, { clientX: 5, clientY: 5 })).not.toThrow();
    expect(() => unmount()).not.toThrow();
  });
});
