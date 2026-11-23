// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ButtonsCard } from './tailwindcss-buttons';

describe('Aceternity/TailwindcssButtons (vendored, unmodified)', () => {
  it('renders its child and runs onClick', async () => {
    const onClick = vi.fn();
    render(
      <ButtonsCard onClick={onClick} className='btc-x'>
        <span>card</span>
      </ButtonsCard>,
    );
    await userEvent.click(screen.getByText('card'));
    expect(onClick).toHaveBeenCalled();
    expect(document.querySelector('.btc-x')).not.toBeNull();
  });
});
