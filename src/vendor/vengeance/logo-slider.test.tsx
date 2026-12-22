// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LogoSlider } from './logo-slider';

const logos = ['Acme', 'Globex', 'Initech'].map((name) => <span key={name}>{name}</span>);

describe('Vengeance UI/LogoSlider (vendored, unmodified)', () => {
  it('puts each logo in an indexed track item and exposes the count and speed', () => {
    const { container } = render(<LogoSlider logos={logos} speed={30} className='extra' />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass('logo-slider', 'extra');
    expect(root.style.getPropertyValue('--speed')).toBe('30');
    expect(root.style.getPropertyValue('--count')).toBe('3');
    const items = screen.getAllByRole('listitem');
    expect(items.map((li) => li.textContent)).toEqual(['Acme', 'Globex', 'Initech']);
    expect(items.map((li) => li.style.getPropertyValue('--item-index'))).toEqual(['0', '1', '2']);
  });

  it('defaults to a left scroll with eight blur layers on each edge', () => {
    const { container } = render(<LogoSlider logos={logos} />);
    const track = container.querySelector('.logo-slider__container');
    expect(track).toHaveAttribute('data-direction', 'left');
    expect(track).toHaveAttribute('data-pause-on-hover', 'false');
    expect(container.querySelectorAll('.logo-slider__blur--left > div')).toHaveLength(8);
    expect(container.querySelectorAll('.logo-slider__blur--right > div')).toHaveLength(8);
  });

  it('honours direction, hover pause, blur layer count and turning blur off', () => {
    const { container, rerender } = render(
      <LogoSlider logos={logos} direction='right' pauseOnHover blurLayers={3} blurIntensity={2} />,
    );
    const track = container.querySelector('.logo-slider__container');
    expect(track).toHaveAttribute('data-direction', 'right');
    expect(track).toHaveAttribute('data-pause-on-hover', 'true');
    expect(container.querySelectorAll('.logo-slider__blur--left > div')).toHaveLength(3);
    expect((container.firstElementChild as HTMLElement).style.getPropertyValue('--blur')).toBe('2');
    rerender(<LogoSlider logos={logos} showBlur={false} />);
    expect(container.querySelector('.logo-slider__blur')).toBeNull();
  });
});
