// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import {afterAll, beforeAll, describe, expect, it} from 'vitest';
import { restoreStubs, stubCanvas } from '../../../tests/vendor-stubs';
import { Cover } from './cover';

beforeAll(() => {
  stubCanvas();
});
afterAll(() => {
  restoreStubs();
});

describe('Aceternity/Cover (vendored, unmodified)', () => {
  it('renders its text and survives hover', () => {
    render(<Cover className='cv-x'>warp speed</Cover>);
    const text = screen.getByText('warp speed');
    expect(text).toHaveClass('cv-x');
    fireEvent.mouseEnter(text.parentElement as HTMLElement);
    // Hovering re-keys the text, so look it up again before leaving.
    const hoveredText = screen.getByText('warp speed');
    expect(() => fireEvent.mouseLeave(hoveredText.parentElement as HTMLElement)).not.toThrow();
  });
});
