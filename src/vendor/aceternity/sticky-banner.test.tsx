// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { StickyBanner } from './sticky-banner';

describe('Aceternity/StickyBanner (vendored, unmodified)', () => {
  it('shows its message and fades out when the close button is pressed', async () => {
    render(
      <StickyBanner>
        <p>Announcement</p>
      </StickyBanner>,
    );
    expect(screen.getByText('Announcement')).toBeInTheDocument();
    // Upstream leaves the close button without an accessible name.
    const banner = screen.getByText('Announcement').parentElement as HTMLElement;
    await userEvent.click(screen.getByRole('button'));
    expect(banner.style.opacity).toBe('0');
  });
});
