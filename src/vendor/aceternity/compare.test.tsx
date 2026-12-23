// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubCanvas } from '../../../tests/vendor-stubs';
import { Compare } from './compare';

beforeAll(() => {
  stubCanvas();
});
afterAll(() => {
  restoreStubs();
});

function surface(): HTMLElement {
  const first = screen.getByAltText('first image');
  const root = first.closest('.cmp-root');
  if (!(root instanceof HTMLElement)) throw new Error('no root');
  vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 400, height: 400, right: 400, bottom: 400, x: 0, y: 0, toJSON: () => ({}) });
  return root;
}

const clip = () => (screen.getByAltText('first image').parentElement as HTMLElement).style.clipPath;

describe('Aceternity/Compare (vendored, unmodified)', () => {
  it('starts at the initial percentage and shows both images', () => {
    render(<Compare className='cmp-root' firstImage='a.png' secondImage='b.png' initialSliderPercentage={30} />);
    expect(screen.getByAltText('second image')).toHaveAttribute('src', 'b.png');
    expect(clip()).toBe('inset(0 70% 0 0)');
  });

  it('follows the pointer in hover mode and resets on leave', async () => {
    render(<Compare className='cmp-root' firstImage='a.png' secondImage='b.png' />);
    const root = surface();
    fireEvent.mouseEnter(root);
    fireEvent.mouseMove(root, { clientX: 100 });
    await waitFor(() => expect(clip()).toBe('inset(0 75% 0 0)'));
    fireEvent.mouseLeave(root);
    await waitFor(() => expect(clip()).toBe('inset(0 50% 0 0)'));
  });

  it('only moves while dragging in drag mode', async () => {
    render(<Compare className='cmp-root' firstImage='a.png' secondImage='b.png' slideMode='drag' />);
    const root = surface();
    fireEvent.mouseMove(root, { clientX: 100 });
    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });
    expect(clip()).toBe('inset(0 50% 0 0)');
    fireEvent.mouseDown(root, { clientX: 100 });
    fireEvent.mouseMove(root, { clientX: 300 });
    await waitFor(() => expect(clip()).toBe('inset(0 25% 0 0)'));
  });
});
