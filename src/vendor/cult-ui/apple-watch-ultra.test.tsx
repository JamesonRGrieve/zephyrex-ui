// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppleWatchUltra } from './apple-watch-ultra';

const flashing = (root: HTMLElement) =>
  /ff6d0a|255, 109, 10/i.test((root.querySelector('.rounded-\\[68px\\]') as HTMLElement).style.backgroundColor);

describe('Cult UI/AppleWatchUltra (vendored, unmodified)', () => {
  it('shows the time face with four labelled complications', () => {
    render(<AppleWatchUltra />);
    expect(screen.getByText('10:09')).toBeInTheDocument();
    for (const name of ['UV Index', 'Temperature', 'Heading', 'Altitude']) {
      expect(screen.getByRole('button', { name })).toHaveClass('hover:scale-110');
    }
    expect(screen.getByRole('button', { name: 'Temperature' })).toHaveTextContent('72°');
  });

  it('opens a complication in the centre, then returns to the time', async () => {
    render(<AppleWatchUltra />);
    act(() => {
      fireEvent.click(screen.getByRole('button', { name: 'UV Index' }));
    });
    expect(screen.getByRole('button', { name: 'UV Index' })).toHaveClass('scale-125');
    expect(await screen.findByText('Moderate')).toBeInTheDocument();
    expect(screen.getAllByText('UV Index').length).toBeGreaterThan(0);
    await waitFor(() => expect(screen.getByText('10:09')).toBeInTheDocument(), { timeout: 3500 });
  });

  it('rotates the compass with the crown and flashes on the action button', async () => {
    const { container } = render(<AppleWatchUltra />);
    const rotated = () => container.querySelector('[style*="rotate(15deg)"]');
    expect(rotated()).toBeNull();
    fireEvent.click(screen.getByTitle('Click to rotate compass'));
    expect(rotated()).not.toBeNull();
    expect(flashing(container)).toBe(false);
    act(() => {
      fireEvent.click(screen.getByTitle('Action Button'));
    });
    expect(flashing(container)).toBe(true);
    await waitFor(() => expect(flashing(container)).toBe(false));
  });
});
