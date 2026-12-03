// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DirectionAwareHover } from './direction-aware-hover';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Aceternity/DirectionAwareHover (vendored, unmodified)', () => {
  it('renders the image and caption', () => {
    render(
      <DirectionAwareHover imageUrl='villa.png' childrenClassName='cap-x'>
        Caption
      </DirectionAwareHover>,
    );
    expect(screen.getByAltText('image')).toHaveAttribute('src', 'villa.png');
    expect(screen.getByText('Caption')).toHaveClass('cap-x');
  });

  it.each([
    [200, 0, 'top'],
    [400, 200, 'right'],
    [200, 400, 'bottom'],
    [0, 200, 'left'],
  ])('reads entry at (%i, %i) as %s', (clientX, clientY, direction) => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => undefined);
    render(<DirectionAwareHover imageUrl='villa.png' className='dah-root'>Caption</DirectionAwareHover>);
    const root = document.querySelector('.dah-root') as HTMLElement;
    vi.spyOn(root, 'getBoundingClientRect').mockReturnValue({ left: 0, top: 0, width: 400, height: 400, right: 400, bottom: 400, x: 0, y: 0, toJSON: () => ({}) });
    fireEvent.mouseEnter(root, { clientX, clientY });
    expect(log).toHaveBeenCalledWith('direction', ['top', 'right', 'bottom', 'left'].indexOf(direction));
  });
});
