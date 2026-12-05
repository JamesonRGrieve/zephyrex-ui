// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DefaultText, { TextAnimate } from './text-animate';

describe('Cult UI/TextAnimate (vendored, unmodified)', () => {
  it('splits text into one span per letter, with non-breaking spaces', () => {
    render(<TextAnimate text='Hi yo' className='extra' />);
    const heading = screen.getByRole('heading');
    expect(heading).toHaveClass('extra');
    expect(heading.style.display).toBe('flex');
    const letters = [...heading.children].map((span) => span.textContent);
    expect(letters).toEqual(['H', 'i', ' ', 'y', 'o']);
  });

  it.each(['fadeIn', 'fadeInUp', 'popIn', 'shiftInUp', 'calmInUp', 'whipInUp'] as const)('renders the %s letter animation', (type) => {
    render(<DefaultText text='abc' type={type} />);
    expect(screen.getByRole('heading').children).toHaveLength(3);
  });

  it.each(['rollIn', 'whipIn'] as const)('splits %s into hidden word spans', (type) => {
    const { container } = render(<TextAnimate text='two words' type={type} />);
    const heading = container.querySelector('h2') as HTMLElement;
    expect(heading).toHaveTextContent('twowords');
    const words = heading.children;
    expect(words).toHaveLength(2);
    expect(words[0]).toHaveAttribute('aria-hidden', 'true');
    expect(words[1].children).toHaveLength(5);
  });
});
