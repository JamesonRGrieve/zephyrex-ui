// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AnimatedRays } from './animated-rays';

const background = (container: HTMLElement) => container.querySelector<HTMLElement>('section > div');

describe('Vengeance UI/AnimatedRays (vendored, unmodified)', () => {
  afterEach(() => document.documentElement.classList.remove('dark'));

  it('renders the aurora layers and centres its children over them', () => {
    const { container } = render(
      <AnimatedRays className='h-64'>
        <h1>Hello</h1>
      </AnimatedRays>,
    );
    expect(container.querySelector('section')).toHaveClass('h-64');
    expect(container.querySelector('.animate-aurora-bg')).not.toBeNull();
    expect(screen.getByRole('heading', { name: 'Hello' }).parentElement).toHaveClass('z-10');
  });

  it('omits the content layer without children', () => {
    const { container } = render(<AnimatedRays />);
    expect(container.querySelector('.z-10')).toBeNull();
  });

  it('follows the document dark class, live', async () => {
    const { container } = render(<AnimatedRays />);
    expect(background(container)?.getAttribute('style')).toContain('invert(100%)');
    await act(async () => {
      document.documentElement.classList.add('dark');
      // MutationObserver callbacks run as microtasks
      await Promise.resolve();
    });
    expect(background(container)?.getAttribute('style')).toContain('saturate(200%)');
  });

  it('stops observing the document when unmounted', () => {
    const disconnect = vi.spyOn(MutationObserver.prototype, 'disconnect');
    const { unmount } = render(<AnimatedRays />);
    unmount();
    expect(disconnect).toHaveBeenCalled();
    disconnect.mockRestore();
  });
});
