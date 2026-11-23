// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Textarea } from './textarea';

describe('shadcn/Textarea (vendored, unmodified)', () => {
  it('accepts typed text', async () => {
    render(<Textarea aria-label='Message' />);
    await userEvent.type(screen.getByRole('textbox'), 'hi there');
    expect(screen.getByRole('textbox')).toHaveValue('hi there');
  });

  it('respects disabled and merges a className', () => {
    render(<Textarea aria-label='Message' disabled className='ta-x' />);
    expect(screen.getByRole('textbox')).toBeDisabled();
    expect(screen.getByRole('textbox')).toHaveClass('ta-x');
  });
});
