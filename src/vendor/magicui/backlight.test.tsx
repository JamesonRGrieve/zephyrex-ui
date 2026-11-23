// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Backlight } from './backlight';

describe('Magic UI/Backlight (vendored, unmodified)', () => {
  it('renders its child content', () => {
    render(
      <Backlight>
        <span>glow me</span>
      </Backlight>,
    );
    expect(screen.getByText('glow me')).toBeInTheDocument();
  });

  it('declares an SVG gaussian-blur filter using the blur prop', () => {
    const { container } = render(
      <Backlight blur={30}>
        <span>x</span>
      </Backlight>,
    );
    const feBlur = container.querySelector('feGaussianBlur');
    expect(feBlur).not.toBeNull();
    expect(feBlur).toHaveAttribute('stdDeviation', '30');
  });

  it('applies the generated filter to the content wrapper', () => {
    const { container } = render(
      <Backlight>
        <span>x</span>
      </Backlight>,
    );
    const filterId = container.querySelector('filter')?.getAttribute('id');
    const wrapper = (container.firstElementChild as HTMLElement).lastElementChild as HTMLElement;
    expect(filterId).toBeTruthy();
    expect(wrapper.style.filter).toBe(`url(#${filterId})`);
  });

  it('applies the className to the outer container', () => {
    const { container } = render(
      <Backlight className='backlight-x'>
        <span>x</span>
      </Backlight>,
    );
    expect(container.firstElementChild).toHaveClass('backlight-x');
  });
});
