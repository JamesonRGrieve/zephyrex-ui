// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CornerButton } from './corner-button';

describe('Vengeance UI/CornerButton (vendored, unmodified)', () => {
  it('renders the default label with the pencil icon inside its corner frame', () => {
    const { container } = render(<CornerButton />);
    const button = screen.getByRole('button', { name: 'Start designing' });
    expect(button).toHaveClass('corner-btn');
    expect(button.querySelector('svg.corner-btn-svg')).not.toBeNull();
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper.querySelectorAll('.corner-line[aria-hidden="true"]')).toHaveLength(4);
    expect(wrapper.querySelectorAll('.corner-dot[aria-hidden="true"]')).toHaveLength(4);
  });

  it('derives the accent and its glow from accentColor', () => {
    const { container } = render(<CornerButton accentColor='#00ccff' wrapperClassName='frame' />);
    const wrapper = container.firstElementChild as HTMLElement;
    expect(wrapper).toHaveClass('corner-btn-wrapper', 'frame');
    expect(wrapper.style.getPropertyValue('--accent')).toBe('#00ccff');
    expect(wrapper.style.getPropertyValue('--accent-glow')).toBe('#00ccff55');
  });

  it('swaps in a custom icon, or drops the icon when showIcon is false', () => {
    const { rerender } = render(<CornerButton icon={<span data-testid='star'>*</span>}>Go</CornerButton>);
    expect(screen.getByTestId('star')).toBeInTheDocument();
    expect(screen.getByRole('button').querySelector('svg')).toBeNull();
    rerender(<CornerButton showIcon={false}>Go</CornerButton>);
    expect(screen.getByRole('button').querySelector('svg')).toBeNull();
    expect(screen.getByRole('button')).toHaveTextContent('Go');
  });

  it('forwards clicks, style and native props to the button', () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <CornerButton onClick={onClick} style={{ minWidth: 200 }} className='cta'>
        Save
      </CornerButton>,
    );
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveClass('corner-btn', 'cta');
    expect(button.style.minWidth).toBe('200px');
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
    rerender(
      <CornerButton onClick={onClick} disabled>
        Save
      </CornerButton>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Save' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
