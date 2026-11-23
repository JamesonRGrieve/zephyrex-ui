// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Input } from './input';

describe('Aceternity/Input (vendored, unmodified)', () => {
  it('accepts typed text and forwards its ref and props', async () => {
    let node: HTMLInputElement | null = null;
    render(
      <Input
        aria-label='Email'
        className='in-x'
        ref={(el) => {
          node = el;
        }}
      />,
    );
    await userEvent.type(screen.getByRole('textbox', { name: 'Email' }), 'a@b.c');
    expect(screen.getByRole('textbox')).toHaveValue('a@b.c');
    expect(screen.getByRole('textbox')).toHaveClass('in-x');
    expect(node).toBeInstanceOf(HTMLInputElement);
  });

  it('survives the hover spotlight', () => {
    const { container } = render(<Input aria-label='x' />);
    expect(() => fireEvent.mouseMove(container.firstElementChild as HTMLElement, { clientX: 5, clientY: 5 })).not.toThrow();
  });
});
