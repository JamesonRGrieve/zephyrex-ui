// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Slider } from './slider';

describe('shadcn/Slider (vendored, unmodified)', () => {
  it('exposes its value on the thumb', () => {
    render(<Slider defaultValue={[40]} max={100} aria-label='Volume' />);
    const thumb = screen.getByRole('slider');
    expect(thumb).toHaveAttribute('aria-valuenow', '40');
    expect(thumb).toHaveAttribute('aria-valuemax', '100');
  });

  it('steps with the arrow keys and reports the change', async () => {
    const onValueChange = vi.fn();
    render(<Slider defaultValue={[40]} step={5} onValueChange={onValueChange} aria-label='Volume' />);
    screen.getByRole('slider').focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('slider')).toHaveAttribute('aria-valuenow', '45');
    expect(onValueChange).toHaveBeenCalledWith([45]);
  });
});
