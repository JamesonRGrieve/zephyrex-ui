// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { InteractiveHoverButton } from './interactive-hover-button';

describe('Vengeance UI/InteractiveHoverButton (vendored, unmodified)', () => {
  it('renders the label twice: the resting copy and the hover-reveal copy with an arrow', () => {
    const { container } = render(<InteractiveHoverButton>Explore</InteractiveHoverButton>);
    const button = screen.getByRole('button');
    expect(screen.getAllByText('Explore')).toHaveLength(2);
    // the reveal layer starts hidden and carries the lucide arrow
    const reveal = button.querySelector('.absolute');
    expect(reveal).toHaveClass('opacity-0', 'group-hover:opacity-100');
    expect(reveal?.querySelector('svg')).not.toBeNull();
    expect(container.querySelectorAll('svg')).toHaveLength(1);
  });

  it('passes through the click handler, attributes and classes', () => {
    const onClick = vi.fn();
    render(
      <InteractiveHoverButton aria-label='Go' className='w-40' onClick={onClick}>
        Explore
      </InteractiveHoverButton>,
    );
    const button = screen.getByRole('button', { name: 'Go' });
    expect(button).toHaveClass('group', 'w-40');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
