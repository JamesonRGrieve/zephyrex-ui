// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ComesInGoesOutUnderline from './underline-comes-in-goes-out';

describe('Fancy/ComesInGoesOutUnderline (vendored, unmodified)', () => {
  it('renders its text with a decorative underline hidden from assistive technology', () => {
    const { container } = render(<ComesInGoesOutUnderline>hover me</ComesInGoesOutUnderline>);
    expect(screen.getByText('hover me')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('renders as the requested element and survives hover', () => {
    render(
      <ComesInGoesOutUnderline as='a'>
        link
      </ComesInGoesOutUnderline>,
    );
    const el = screen.getByText('link').closest('a') as HTMLElement;
    expect(el).not.toBeNull();
    expect(() => {
      fireEvent.mouseEnter(el);
      fireEvent.mouseLeave(el);
    }).not.toThrow();
  });

  it('merges a className', () => {
    const { container } = render(
      <ComesInGoesOutUnderline className='ul-x'>
        x
      </ComesInGoesOutUnderline>,
    );
    expect(container.querySelector('.ul-x')).not.toBeNull();
  });
});
