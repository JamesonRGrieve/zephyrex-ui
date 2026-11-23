// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Particles } from './particles';

describe('Magic UI/Particles (vendored, unmodified)', () => {
  it('renders a decorative, non-interactive canvas', () => {
    const { container } = render(<Particles />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('aria-hidden', 'true');
    expect(root).toHaveClass('pointer-events-none');
    expect(root.querySelector('canvas')).not.toBeNull();
  });

  it('merges a className and forwards props', () => {
    const { getByTestId } = render(<Particles className='particles-x' data-testid='pt' />);
    expect(getByTestId('pt')).toHaveClass('particles-x');
  });

  it('stops animating and listening on unmount', () => {
    const remove = vi.spyOn(window, 'removeEventListener');
    const { unmount } = render(<Particles quantity={5} />);
    unmount();
    expect(remove).toHaveBeenCalledWith('resize', expect.any(Function));
    expect(remove).toHaveBeenCalledWith('mousemove', expect.any(Function));
    remove.mockRestore();
  });
});
