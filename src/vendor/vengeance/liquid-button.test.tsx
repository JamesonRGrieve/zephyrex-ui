// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createRef, useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame } from '../../../tests/vendor-stubs';
import { DEFAULT_NOISE_FREQUENCY, LiquidButton, parseNoiseFrequency } from './liquid-button';

const inverted = (b: HTMLElement) => b.querySelector('[data-liquid-inverted]') as HTMLElement;

// happy-dom does no layout; give the button a real size so the blob can be placed.
function sizeButtons(width = 160, height = 48) {
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(width);
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(height);
  vi.spyOn(SVGElement.prototype, 'getBoundingClientRect').mockReturnValue({
    x: 0,
    y: 0,
    left: 0,
    top: 0,
    right: width,
    bottom: height,
    width,
    height,
    toJSON: () => ({}),
  } as DOMRect);
}

describe('Vengeance UI/LiquidButton: parseNoiseFrequency', () => {
  it('falls back to the defaults for missing, empty or invalid values', () => {
    const defaults = { baseX: DEFAULT_NOISE_FREQUENCY.baseX, baseY: DEFAULT_NOISE_FREQUENCY.baseY };
    expect(parseNoiseFrequency(undefined)).toEqual(defaults);
    expect(parseNoiseFrequency(null)).toEqual(defaults);
    expect(parseNoiseFrequency('   ')).toEqual(defaults);
    expect(parseNoiseFrequency('-1')).toEqual(defaults);
    expect(parseNoiseFrequency('abc')).toEqual(defaults);
  });

  it('uses one number for both axes and keeps zero', () => {
    expect(parseNoiseFrequency('0.2')).toEqual({ baseX: 0.2, baseY: 0.2 });
    expect(parseNoiseFrequency('0')).toEqual({ baseX: 0, baseY: 0 });
  });

  it('replaces only the invalid axis of a pair', () => {
    expect(parseNoiseFrequency('0.1 0.3')).toEqual({ baseX: 0.1, baseY: 0.3 });
    expect(parseNoiseFrequency('x 0.3')).toEqual({ baseX: DEFAULT_NOISE_FREQUENCY.baseX, baseY: 0.3 });
    expect(parseNoiseFrequency('0.1 -2')).toEqual({ baseX: 0.1, baseY: DEFAULT_NOISE_FREQUENCY.baseY });
  });
});

describe('Vengeance UI/LiquidButton (vendored, unmodified)', () => {
  afterEach(() => {
    restoreStubs();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('renders one accessible label and an inverted copy drawn from attributes', () => {
    render(<LiquidButton>Submit</LiquidButton>);
    const button = screen.getByRole('button', { name: 'Submit' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveAttribute('data-liquid-button');
    expect(button.textContent).toBe('Submit');
    const copy = inverted(button);
    expect(copy).toHaveAttribute('aria-hidden', 'true');
    expect(copy.querySelector('[data-liquid-text]')).toHaveAttribute('data-liquid-text', 'Submit');
  });

  it('strips ids and svg titles from the inverted copy', () => {
    render(
      <LiquidButton>
        <svg id='icon'>
          <title>Arrow</title>
        </svg>
        <span id='label'>Go</span>
      </LiquidButton>,
    );
    const copy = inverted(screen.getByRole('button'));
    expect(copy.querySelector('[id]')).toBeNull();
    expect(copy.querySelector('title')).toBeNull();
    expect(copy.querySelector('[data-liquid-text="Go"]')).not.toBeNull();
  });

  it('keeps the inverted copy in sync when the label changes', async () => {
    function Counter() {
      const [n, setN] = useState(1);
      return <LiquidButton onClick={() => setN((v) => v + 1)}>Pay {n}</LiquidButton>;
    }
    render(<Counter />);
    const button = screen.getByRole('button');
    expect(inverted(button).querySelector('[data-liquid-text]')).toHaveAttribute('data-liquid-text', 'Pay 1');
    fireEvent.click(button);
    await waitFor(() =>
      expect(inverted(button).querySelector('[data-liquid-text]')).toHaveAttribute('data-liquid-text', 'Pay 2'),
    );
  });

  it('applies variant, size, colour overrides and forwards its ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <LiquidButton ref={ref} variant='destructive' size='lg' fillColor='#123456' borderColor='#654321'>
        Delete
      </LiquidButton>,
    );
    const button = screen.getByRole('button', { name: 'Delete' });
    expect(ref.current).toBe(button);
    expect(button.className).toContain('[--liquid-fill:#ef4444]');
    expect(button).toHaveClass('min-h-14');
    expect(button.style.getPropertyValue('--liquid-fill')).toBe('#123456');
    expect(button.style.getPropertyValue('--liquid-border')).toBe('#654321');
    expect(button.style.getPropertyValue('--liquid-clip')).toMatch(/^url\(#liquid-ink-.*-clip\)$/);
  });

  it('presses in on pointer down and springs back on release, still calling the caller', () => {
    stubAnimationFrame();
    const onPointerDown = vi.fn();
    const onPointerUp = vi.fn();
    render(
      <LiquidButton onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        Press
      </LiquidButton>,
    );
    const button = screen.getByRole('button');
    fireEvent.pointerDown(button, { clientX: 10, clientY: 10 });
    expect(button).toHaveClass('scale-[0.96]');
    expect(onPointerDown).toHaveBeenCalled();
    fireEvent.pointerUp(button);
    expect(button).not.toHaveClass('scale-[0.96]');
    expect(onPointerUp).toHaveBeenCalled();
  });

  it('fires an ink ripple from the press point once it has a size', () => {
    vi.useFakeTimers();
    stubAnimationFrame();
    sizeButtons();
    const { container } = render(<LiquidButton>Ink</LiquidButton>);
    const button = screen.getByRole('button');
    const ripple = container.querySelector('circle') as SVGCircleElement;
    const turbulence = container.querySelector('feTurbulence') as SVGElement;
    expect(ripple.style.display).toBe('none');

    fireEvent.pointerDown(button, { clientX: 40, clientY: 20 });
    expect(turbulence.getAttribute('seed')).not.toBe('8');
    act(() => {
      vi.advanceTimersByTime(48);
    });
    expect(ripple.style.display).toBe('block');
    expect(Number(ripple.getAttribute('r'))).toBeGreaterThan(0);
  });

  it('ignores presses while disabled', () => {
    stubAnimationFrame();
    const onPointerDown = vi.fn();
    render(
      <LiquidButton disabled onPointerDown={onPointerDown}>
        Off
      </LiquidButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    fireEvent.pointerDown(button);
    expect(button).not.toHaveClass('scale-[0.96]');
    expect(onPointerDown).not.toHaveBeenCalled();
  });

  it('cancels a running frame on unmount', () => {
    vi.useFakeTimers();
    stubAnimationFrame();
    sizeButtons();
    const { unmount } = render(<LiquidButton>Bye</LiquidButton>);
    fireEvent.pointerEnter(screen.getByRole('button'), { clientX: 5, clientY: 5 });
    unmount();
    expect(window.cancelAnimationFrame).toHaveBeenCalled();
  });
});
