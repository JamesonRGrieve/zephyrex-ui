// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Kbd, KbdGroup } from './kbd';

describe('Watermelon UI/Kbd (vendored, unmodified)', () => {
  it('renders a kbd element with a data-slot', () => {
    render(<Kbd>Esc</Kbd>);
    const kbd = screen.getByText('Esc');
    expect(kbd.tagName).toBe('KBD');
    expect(kbd).toHaveAttribute('data-slot', 'kbd');
  });

  it('merges custom classes', () => {
    render(<Kbd className='ml-2'>X</Kbd>);
    expect(screen.getByText('X')).toHaveClass('ml-2');
  });

  it('groups multiple keys under a kbd-group slot', () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>C</Kbd>
      </KbdGroup>,
    );
    expect(container.querySelector('[data-slot="kbd-group"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-slot="kbd"]')).toHaveLength(2);
  });
});
