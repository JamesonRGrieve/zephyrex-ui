// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DiaTextReveal } from './dia-text-reveal';

describe('Magic UI/DiaTextReveal (vendored, unmodified)', () => {
  it('renders a single string as a span', () => {
    render(<DiaTextReveal text='Reveal me' />);
    const el = screen.getByText('Reveal me');
    expect(el.tagName).toBe('SPAN');
  });

  it('renders the first entry when given an array of strings', () => {
    render(<DiaTextReveal text={['First', 'Second', 'Third']} />);
    expect(screen.getByText('First')).toBeInTheDocument();
    expect(screen.queryByText('Second')).not.toBeInTheDocument();
  });

  it('uses a background-clipped, transparent text fill for the gradient sweep', () => {
    render(<DiaTextReveal text='x' />);
    const el = screen.getByText('x');
    expect(el.style.color).toBe('transparent');
    expect(el.style.getPropertyValue('background-clip')).toBe('text');
  });

  it('merges a custom className onto the span', () => {
    render(<DiaTextReveal text='x' className='reveal-x' />);
    expect(screen.getByText('x')).toHaveClass('reveal-x');
  });

  it('forwards arbitrary span props', () => {
    render(<DiaTextReveal text='x' data-testid='dia' />);
    expect(screen.getByTestId('dia')).toBeInTheDocument();
  });
});
