// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Kbd, KbdGroup } from './kbd';

describe('shadcn/Kbd (vendored, unmodified)', () => {
  it('renders a kbd element with its slot', () => {
    render(<Kbd>Esc</Kbd>);
    const key = screen.getByText('Esc');
    expect(key.tagName).toBe('KBD');
    expect(key).toHaveAttribute('data-slot', 'kbd');
  });

  it('groups keys', () => {
    const { container } = render(
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>,
    );
    expect(container.querySelector('[data-slot="kbd-group"]')?.querySelectorAll('kbd')).toHaveLength(2);
  });
});
