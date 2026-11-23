// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AnimatedSubscribeButton } from './animated-subscribe-button';

describe('Magic UI/AnimatedSubscribeButton (vendored, unmodified)', () => {
  it('shows the first label while unsubscribed', () => {
    render(
      <AnimatedSubscribeButton>
        <span>Subscribe</span>
        <span>Subscribed</span>
      </AnimatedSubscribeButton>,
    );
    expect(screen.getByText('Subscribe')).toBeInTheDocument();
  });

  it('toggles to the second label and fires onClick when clicked (uncontrolled)', () => {
    const onClick = vi.fn();
    render(
      <AnimatedSubscribeButton onClick={onClick}>
        <span>Subscribe</span>
        <span>Subscribed</span>
      </AnimatedSubscribeButton>,
    );
    fireEvent.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Subscribed')).toBeInTheDocument();
  });

  it('honors the controlled subscribeStatus prop', () => {
    render(
      <AnimatedSubscribeButton subscribeStatus>
        <span>Subscribe</span>
        <span>Subscribed</span>
      </AnimatedSubscribeButton>,
    );
    expect(screen.getByText('Subscribed')).toBeInTheDocument();
  });

  it('throws when not given exactly two span children', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <AnimatedSubscribeButton>
          <span>only one</span>
        </AnimatedSubscribeButton>,
      ),
    ).toThrow(/two children/);
    spy.mockRestore();
  });

  it('merges a custom className onto the button', () => {
    render(
      <AnimatedSubscribeButton className='sub-x'>
        <span>Subscribe</span>
        <span>Subscribed</span>
      </AnimatedSubscribeButton>,
    );
    expect(screen.getByRole('button')).toHaveClass('sub-x');
  });
});
