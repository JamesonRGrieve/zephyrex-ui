// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, renderHook, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { double, restoreStubs, stubAnimationFrame, stubCanvas, stubResizeObserver } from '../../../tests/vendor-stubs';
import { GridBeam, GridBeamDividers, PALETTES, resolveGridBeamPalette, useGridBeam } from './grid-beam';

describe('Cult UI/GridBeam (vendored, unmodified)', () => {
  let context: ReturnType<typeof stubCanvas>;
  beforeEach(() => {
    stubAnimationFrame();
    stubResizeObserver(320, 180);
    context = stubCanvas(['clearRect']);
  });
  afterEach(restoreStubs);

  it('layers dividers, a beam canvas and content in a rounded root', async () => {
    const { container } = render(
      <GridBeam rows={3} cols={4} borderRadius={12} className='extra'>
        <p>Hello</p>
      </GridBeam>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute('data-slot', 'grid-beam');
    expect(root).toHaveClass('relative', 'overflow-hidden', 'extra');
    expect(root.style.borderRadius).toBe('12px');
    expect(root.querySelectorAll('svg line')).toHaveLength(5);
    expect(root.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
    expect((root.querySelector('canvas') as HTMLCanvasElement).style.borderRadius).toBe('12px');
    expect(screen.getByText('Hello').parentElement).toHaveAttribute('data-slot', 'grid-beam-content');
    await waitFor(() => expect(context.clearRect).toHaveBeenCalled());
  });

  it('draws evenly spaced divider lines and never fewer than a 2×2 grid', () => {
    const { container, rerender } = render(<GridBeamDividers rows={4} cols={2} dividerStroke='red' />);
    const lines = () => [...container.querySelectorAll('line')];
    expect(lines().map((line) => line.getAttribute('y1'))).toEqual(['25%', '50%', '75%', '0']);
    expect(lines()[3]).toHaveAttribute('x1', '50%');
    expect(lines()[0]).toHaveAttribute('stroke', 'red');
    expect(container.querySelector('svg')).toHaveAttribute('role', 'presentation');
    rerender(<GridBeam rows={1} cols={0} />);
    expect(lines()).toHaveLength(2);
  });

  it('resolves palettes by variant and scheme, falling back to colourful dark', () => {
    expect(resolveGridBeamPalette('ocean', 'light')).toBe(PALETTES.ocean.light);
    expect(resolveGridBeamPalette('nope' as never, 'dark')).toBe(PALETTES.colorful.dark);
    const { result, rerender } = renderHook((props: Parameters<typeof useGridBeam>[0]) => useGridBeam(props), {
      initialProps: { colorVariant: 'sunset', theme: 'light', rows: 1, cols: 9 },
    });
    expect(result.current.palette).toBe(PALETTES.sunset.light);
    expect([result.current.rows, result.current.cols]).toEqual([2, 9]);
    rerender({ colorVariant: 'mono', theme: 'dark' });
    expect(result.current.resolvedScheme).toBe('dark');
    expect(result.current.palette).toBe(PALETTES.mono.dark);
  });

  it('follows the system colour scheme when the theme is auto', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query) =>
        double<MediaQueryList>({
          matches: query.includes('dark'),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }),
    );
    const { result } = renderHook(() => useGridBeam({ theme: 'auto', colorVariant: 'ocean' }));
    expect(result.current.resolvedScheme).toBe('dark');
    expect(result.current.palette).toBe(PALETTES.ocean.dark);
  });

  it('fades out for 700 ms when deactivated', async () => {
    vi.spyOn(performance, 'now').mockReturnValue(1234);
    const { result, rerender } = renderHook(({ active }) => useGridBeam({ active }), { initialProps: { active: true } });
    expect(result.current.fadingOut).toBe(false);
    act(() => rerender({ active: false }));
    expect(result.current.fadingOut).toBe(true);
    expect(result.current.fadeStart).toBe(1234);
    await waitFor(() => expect(result.current.fadingOut).toBe(false), { timeout: 1500 });
  });
});
