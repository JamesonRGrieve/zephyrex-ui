// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import createGlobe from 'cobe';
import { Globe } from './globe';

// cobe needs a real WebGL context; happy-dom has none, so mock the engine and
// assert the wrapper/canvas structure and the interaction wiring instead.
vi.mock('cobe', () => ({ default: vi.fn(() => ({ destroy: vi.fn() })) }));

describe('Magic UI/Globe (vendored, unmodified)', () => {
  // The component schedules a setTimeout(0) that touches the canvas ref; fake
  // timers keep it from firing after unmount (which would null-deref the ref).
  beforeEach(() => {
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders a wrapper div containing a canvas', () => {
    const { container } = render(<Globe />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.tagName).toBe('DIV');
    expect(wrapper.querySelector('canvas')).not.toBeNull();
  });

  it('initializes the cobe engine against the canvas', () => {
    render(<Globe />);
    expect(createGlobe).toHaveBeenCalled();
  });

  it('switches the cursor to grabbing on pointer down', () => {
    const { container } = render(<Globe />);
    const canvas = container.querySelector('canvas') as HTMLCanvasElement;
    fireEvent.pointerDown(canvas, { clientX: 100 });
    expect(canvas.style.cursor).toBe('grabbing');
  });

  it('merges a custom className onto the wrapper', () => {
    const { container } = render(<Globe className='globe-x' />);
    expect(container.firstElementChild).toHaveClass('globe-x');
  });
});
