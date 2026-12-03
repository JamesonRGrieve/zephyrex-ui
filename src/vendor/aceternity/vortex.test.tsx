// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { Vortex } from './vortex';

beforeEach(() => {
  stubAnimationFrame();
});
afterEach(() => {
  restoreStubs();
});

describe('Aceternity/Vortex (vendored, unmodified)', () => {
  it('layers its children above the particle canvas', () => {
    stubCanvas();
    const { container } = render(
      <Vortex containerClassName='vx-root' className='vx-inner'>
        <span>Child</span>
      </Vortex>,
    );
    expect(container.firstElementChild).toHaveClass('vx-root');
    expect(screen.getByText('Child').parentElement).toHaveClass('vx-inner', 'z-10');
    expect(container.querySelector('canvas')).not.toBeNull();
  });

  it('paints the background and particle trails every frame', async () => {
    const context = stubCanvas(['fillRect', 'stroke']);
    render(<Vortex particleCount={5} backgroundColor='black' />);
    await vi.waitFor(() => expect(context.fillRect).toHaveBeenCalled());
    await vi.waitFor(() => expect(context.stroke).toHaveBeenCalled());
  });
});
