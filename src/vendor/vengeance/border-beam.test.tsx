// SPDX-License-Identifier: AGPL-3.0-or-later
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BorderBeam } from './border-beam';

const beam = (container: HTMLElement) => container.querySelector<HTMLElement>('div');

describe('Vengeance UI/BorderBeam (vendored, unmodified)', () => {
  it('exposes its defaults as CSS variables for the beam animation', () => {
    const { container } = render(<BorderBeam />);
    const el = beam(container);
    expect(el?.style.getPropertyValue('--size')).toBe('200');
    expect(el?.style.getPropertyValue('--duration')).toBe('15');
    expect(el?.style.getPropertyValue('--anchor')).toBe('90');
    expect(el?.style.getPropertyValue('--border-width')).toBe('1.5');
    expect(el?.style.getPropertyValue('--color-from')).toBe('#ffaa40');
    expect(el?.style.getPropertyValue('--color-to')).toBe('#9c40ff');
    expect(el?.style.getPropertyValue('--delay')).toBe('0');
  });

  it('threads every prop and extra classes through', () => {
    const { container } = render(
      <BorderBeam size={80} duration={4} anchor={10} borderWidth={3} colorFrom='red' colorTo='blue' delay={2} className='x' />,
    );
    const el = beam(container);
    expect(el).toHaveClass('absolute', 'x');
    expect(el?.style.getPropertyValue('--size')).toBe('80');
    expect(el?.style.getPropertyValue('--duration')).toBe('4');
    expect(el?.style.getPropertyValue('--anchor')).toBe('10');
    expect(el?.style.getPropertyValue('--border-width')).toBe('3');
    expect(el?.style.getPropertyValue('--color-from')).toBe('red');
    expect(el?.style.getPropertyValue('--color-to')).toBe('blue');
    expect(el?.style.getPropertyValue('--delay')).toBe('2');
  });
});
