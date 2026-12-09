// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { hasReducedMotionListener, prefersReducedMotion } from 'motion/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PolishedToaster, PolishedToastSurface, showPolishedToast } from './halo-toast';

// Motion reads prefers-reduced-motion once per process and caches it, so the test sets that
// cached preference directly and puts it back afterwards.
const withReducedMotion = (run: () => void) => {
  const saved = [hasReducedMotionListener.current, prefersReducedMotion.current] as const;
  hasReducedMotionListener.current = true;
  prefersReducedMotion.current = true;
  try {
    run();
  } finally {
    [hasReducedMotionListener.current, prefersReducedMotion.current] = saved;
  }
};

describe('Cult UI/HaloToast (vendored, unmodified)', () => {
  // The toaster ships its overrides through Next's styled-jsx `<style global jsx>`; plain React
  // warns about the non-boolean attributes but still renders the stylesheet.
  beforeEach(() => vi.spyOn(console, 'error').mockImplementation(() => undefined));
  afterEach(() => vi.restoreAllMocks());

  it('announces a polite notification card with a glyph-staggered title and body', () => {
    const { container } = render(<PolishedToastSurface title='Saved' description='All good' className='extra' />);
    const live = screen.getByRole('status');
    expect(live).toHaveAttribute('aria-live', 'polite');
    expect(live).toHaveClass('w-full', 'extra');
    const card = screen.getByRole('group', { name: 'Notification' });
    expect(card).toHaveAttribute('data-slot', 'toast-halo-card');
    const [title, body] = container.querySelectorAll('p');
    expect(title).toHaveTextContent('Saved');
    expect(title?.querySelectorAll('span')).toHaveLength(5);
    expect(body).toHaveTextContent('All good');
    expect(container.querySelector('[data-slot="toast-halo-card-surface"]')).toHaveClass('p-4');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('raises an assertive alert when asked', () => {
    render(<PolishedToastSurface title='Failed' politeness='alert' rimVariant='destructive' />);
    expect(screen.getByRole('alert')).toHaveAttribute('aria-live', 'assertive');
    expect(screen.getByRole('group', { name: 'Alert' })).toBeInTheDocument();
  });

  it('prints plain text when the user prefers reduced motion', () => {
    withReducedMotion(() => {
      render(<PolishedToastSurface title='Saved' description='Done' />);
    });
    expect(screen.getByText('Saved').tagName).toBe('P');
    expect(screen.getByText('Done')).toBeInTheDocument();
  });

  it('hosts toasts in a bottom-right Sonner region, with a working dismiss control', async () => {
    const { container } = render(<PolishedToaster />);
    expect(screen.getByRole('region', { name: /notifications/i })).toBeInTheDocument();
    expect(container.querySelector('style')?.textContent).toContain('[data-sonner-toaster].polished-sonner');
    act(() => {
      showPolishedToast({ title: 'Invite sent', description: 'Check your inbox', rimVariant: 'success' });
    });
    const card = await screen.findByRole('group', { name: 'Notification' });
    expect(card).toHaveTextContent('Invite sent');
    expect(document.querySelector('[data-sonner-toaster]')).toHaveClass('polished-sonner');
    fireEvent.click(card.querySelector('button') as HTMLButtonElement);
    await waitFor(() => expect(screen.queryByRole('group', { name: 'Notification' })).toBeNull());
  });

  it('leaves the dismiss control out when closeButton is off', async () => {
    render(<PolishedToaster />);
    act(() => {
      showPolishedToast({ title: 'Quiet', closeButton: false, duration: 100_000 });
    });
    const card = await screen.findByRole('group', { name: 'Notification' });
    expect(card.querySelector('button')).toBeNull();
  });
});
