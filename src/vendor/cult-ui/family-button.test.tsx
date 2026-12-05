// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DefaultButton, { FamilyButton } from './family-button';

describe('Cult UI/FamilyButton (vendored, unmodified)', () => {
  it('starts collapsed with a plus toggle and expands to show its children', () => {
    const { container } = render(<FamilyButton><p>Menu</p></FamilyButton>);
    expect(screen.queryByText('Menu')).toBeNull();
    expect(container.querySelector('svg.lucide-plus')).not.toBeNull();
    fireEvent.click(container.querySelector('svg.lucide-plus')?.parentElement as HTMLElement);
    expect(screen.getByText('Menu')).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('w-[204px]');
    expect(container.querySelector('svg.lucide-x')).not.toBeNull();
  });

  it('collapses again from the close toggle', () => {
    const { container } = render(<DefaultButton><p>Menu</p></DefaultButton>);
    fireEvent.click(container.querySelector('svg.lucide-plus')?.parentElement as HTMLElement);
    fireEvent.click(container.querySelector('svg.lucide-x')?.parentElement as HTMLElement);
    expect(screen.queryByText('Menu')).toBeNull();
    expect(container.firstElementChild).not.toHaveClass('w-[204px]');
  });
});
