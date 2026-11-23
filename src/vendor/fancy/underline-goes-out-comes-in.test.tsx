// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GoesOutComesInUnderline from './underline-goes-out-comes-in';

describe('Fancy/GoesOutComesInUnderline (vendored, unmodified)', () => {
  it('renders its text with a decorative underline hidden from assistive technology', () => {
    const { container } = render(<GoesOutComesInUnderline>hover me</GoesOutComesInUnderline>);
    expect(screen.getByText('hover me')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('renders as the requested element and survives hover', () => {
    render(
      <GoesOutComesInUnderline as='a'>
        link
      </GoesOutComesInUnderline>,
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
      <GoesOutComesInUnderline className='ul-x'>
        x
      </GoesOutComesInUnderline>,
    );
    expect(container.querySelector('.ul-x')).not.toBeNull();
  });
});
