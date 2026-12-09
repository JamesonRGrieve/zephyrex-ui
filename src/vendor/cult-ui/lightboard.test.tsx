// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame, stubCanvas } from '../../../tests/vendor-stubs';
import { LightBoard } from './lightboard';

describe('Cult UI/LightBoard (vendored, unmodified)', () => {
  let context: ReturnType<typeof stubCanvas>;
  beforeEach(() => {
    stubAnimationFrame();
    context = stubCanvas(['arc', 'clearRect']);
    // The board fits as many lights as its container's width allows.
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
  });
  afterEach(restoreStubs);

  const canvasOf = (container: HTMLElement) => container.querySelector('canvas') as HTMLCanvasElement;

  it('sizes a canvas of lights to the container and scrolls the text frame by frame', async () => {
    const { container } = render(<LightBoard text='Hi' />);
    const canvas = canvasOf(container);
    expect(canvas.width).toBe(100);
    expect(canvas.height).toBe(25);
    expect(canvas.style.cursor).toBe('default');
    await waitFor(() => expect(context.clearRect).toHaveBeenCalled());
    expect(context.arc).toHaveBeenCalledWith(2, 2, 2, 0, 2 * Math.PI);
  });

  it('draws nothing until the container has a width', () => {
    vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(0);
    const { container } = render(<LightBoard text='Hi' />);
    expect(canvasOf(container)).toBeNull();
  });

  it('lights a cell under the pointer only when drawing is enabled', () => {
    const { container, rerender } = render(<LightBoard text='Hi' />);
    context.arc.mockClear();
    fireEvent.mouseDown(canvasOf(container), { clientX: 1, clientY: 1 });
    expect(context.arc).not.toHaveBeenCalled();
    rerender(<LightBoard text='Hi' disableDrawing={false} />);
    expect(canvasOf(container).style.cursor).toBe('pointer');
    context.arc.mockClear();
    fireEvent.mouseDown(canvasOf(container), { clientX: 1, clientY: 1 });
    expect(context.arc).toHaveBeenCalledOnce();
    expect(context.arc).toHaveBeenCalledWith(2, 2, 2, 0, 2 * Math.PI);
    context.arc.mockClear();
    fireEvent.mouseMove(canvasOf(container), { clientX: 11, clientY: 1 });
    expect(context.arc).toHaveBeenCalledWith(12, 2, 2, 0, 2 * Math.PI);
    fireEvent.mouseUp(canvasOf(container));
    context.arc.mockClear();
    fireEvent.mouseMove(canvasOf(container), { clientX: 21, clientY: 1 });
    expect(context.arc).not.toHaveBeenCalled();
  });

  it('reports hover changes, and leaves a controlled hover to its owner', () => {
    const onHoverStateChange = vi.fn();
    const { container, rerender } = render(<LightBoard text='Hi' onHoverStateChange={onHoverStateChange} />);
    fireEvent.mouseEnter(canvasOf(container));
    expect(onHoverStateChange).toHaveBeenLastCalledWith(true);
    fireEvent.mouseLeave(canvasOf(container));
    expect(onHoverStateChange).toHaveBeenLastCalledWith(false);
    onHoverStateChange.mockClear();
    rerender(<LightBoard text='Hi' controlledHoverState onHoverStateChange={onHoverStateChange} />);
    fireEvent.mouseEnter(canvasOf(container));
    fireEvent.mouseLeave(canvasOf(container));
    expect(onHoverStateChange).not.toHaveBeenCalled();
  });

  it('cannot lay out its seven-segment font, which has no letter A (upstream quirk)', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<LightBoard text='10' font='7segment' />)).toThrow(TypeError);
  });
});
