// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UnderlineToBackground from './underline-to-background';

describe('Fancy/UnderlineToBackground (vendored, unmodified)', () => {
  it('renders its text with a decorative underline hidden from assistive technology', () => {
    const { container } = render(<UnderlineToBackground targetTextColor='#ffffff'>hover me</UnderlineToBackground>);
    expect(screen.getByText('hover me')).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
  });

  it('renders as the requested element and survives hover', () => {
    render(
      <UnderlineToBackground as='a' targetTextColor='#ffffff'>
        link
      </UnderlineToBackground>,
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
      <UnderlineToBackground className='ul-x' targetTextColor='#ffffff'>
        x
      </UnderlineToBackground>,
    );
    expect(container.querySelector('.ul-x')).not.toBeNull();
  });
});
