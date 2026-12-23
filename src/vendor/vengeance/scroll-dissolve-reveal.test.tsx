// SPDX-License-Identifier: AGPL-3.0-or-later
import type * as Fiber from '@react-three/fiber';
import { render, screen } from '@testing-library/react';
import { createRef, type ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { ScrollDissolveReveal } from './scroll-dissolve-reveal';

// happy-dom has no WebGL: the Canvas stand-in records its settings and skips the scene.
vi.mock('@react-three/fiber', async (importOriginal) => ({
  ...(await importOriginal<typeof Fiber>()),
  Canvas: ({ dpr, frameloop, gl }: { dpr: number; frameloop: string; gl: object; children: ReactNode }) => (
    <div data-testid='r3f-canvas' data-dpr={dpr} data-frameloop={frameloop} data-gl={JSON.stringify(gl)} />
  ),
}));

describe('Vengeance UI/ScrollDissolveReveal (vendored, unmodified)', () => {
  it('pins a canvas in a sticky stage inside a three-screen scroll track', () => {
    const { container } = render(
      <ScrollDissolveReveal imageFront='/front.jpg' imageBack='/back.jpg' className='bg-black' containerClassName='h-[200vh]' />,
    );
    const track = container.firstElementChild as HTMLElement;
    expect(track).toHaveClass('relative', 'h-[200vh]');
    const stage = track.firstElementChild as HTMLElement;
    expect(stage).toHaveClass('sticky', 'top-0', 'h-screen', 'bg-black');
    expect(stage.firstElementChild).toBe(screen.getByTestId('r3f-canvas'));
  });

  it('renders on demand at device-pixel-ratio 1, without antialiasing or alpha', () => {
    render(<ScrollDissolveReveal imageFront='/front.jpg' imageBack='/back.jpg' />);
    const canvas = screen.getByTestId('r3f-canvas');
    expect(canvas.dataset.frameloop).toBe('demand');
    expect(canvas.dataset.dpr).toBe('1');
    expect(JSON.parse(canvas.dataset.gl as string)).toEqual({ antialias: false, alpha: false });
  });

  it('defaults to a 300vh track and accepts a custom scroll container', () => {
    const scroller = document.createElement('div');
    document.body.append(scroller);
    const ref = createRef<HTMLElement>();
    (ref as { current: HTMLElement | null }).current = scroller;
    const { container } = render(<ScrollDissolveReveal imageFront='/f.jpg' imageBack='/b.jpg' scrollContainerRef={ref} />);
    expect(container.firstElementChild).toHaveClass('h-[300vh]');
    scroller.remove();
  });
});
