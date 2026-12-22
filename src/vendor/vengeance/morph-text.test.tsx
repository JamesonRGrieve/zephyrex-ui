// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MorphText } from './morph-text';

const words = (container: HTMLElement) => [...container.querySelectorAll<HTMLElement>('.morph-word')];

describe('Vengeance UI/MorphText (vendored, unmodified)', () => {
  it('stacks its default words and staggers them across one shared cycle', () => {
    const { container } = render(<MorphText />);
    const spans = words(container);
    expect(spans.map((s) => s.textContent)).toEqual(['CREATE', 'DESIGN', 'DEVELOP']);
    expect(spans.map((s) => s.style.animationDelay)).toEqual(['0s', '3s', '6s']);
    expect(spans.every((s) => s.style.animationDuration === '9s')).toBe(true);
    expect(spans[0]?.style.animationName).toBe('morph-word-rotate');
  });

  it('derives the timing from the interval and word count', () => {
    const { container } = render(<MorphText words={['ONE', 'TWO']} interval={1500} />);
    const spans = words(container);
    expect(spans.map((s) => s.style.animationDelay)).toEqual(['0s', '1.5s']);
    expect(spans[1]?.style.animationDuration).toBe('3s');
  });

  it('runs the words through its own threshold filter, unique per instance', () => {
    const { container } = render(
      <>
        <MorphText words={['A']} />
        <MorphText words={['B']} />
      </>,
    );
    const ids = [...container.querySelectorAll('filter')].map((f) => f.id);
    expect(ids).toHaveLength(2);
    expect(new Set(ids).size).toBe(2);
    expect(ids.every((id) => id.startsWith('morph-threshold-') && !id.includes(':'))).toBe(true);
    const text = container.querySelector<HTMLElement>('.morph-text-container');
    expect(text?.style.filter).toContain(ids[0]);
  });

  it('shows the subtext only when given, and applies font and class props', () => {
    const { container, rerender } = render(
      <MorphText subtext='Build faster' fontSize='40px' className='root' textClassName='txt' subtextClassName='sub' />,
    );
    expect(screen.getByText('Build faster')).toHaveClass('morph-subtext', 'sub');
    expect(container.firstElementChild).toHaveClass('root');
    const text = container.querySelector<HTMLElement>('.morph-text-container');
    expect(text).toHaveClass('txt');
    expect(text?.style.fontSize).toBe('40px');
    rerender(<MorphText />);
    expect(container.querySelector('.morph-subtext')).toBeNull();
  });
});
