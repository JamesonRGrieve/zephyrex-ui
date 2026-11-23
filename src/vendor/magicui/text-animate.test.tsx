// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextAnimate } from './text-animate';

const segments = (container: HTMLElement): string[] =>
  [...container.querySelectorAll('[aria-hidden="true"]')].map((el) => el.textContent ?? '');

describe('Magic UI/TextAnimate (vendored, unmodified)', () => {
  it('labels the element with the full text and keeps a screen-reader copy', () => {
    render(<TextAnimate startOnView={false}>hello world</TextAnimate>);
    expect(screen.getByLabelText('hello world')).toBeInTheDocument();
    expect(screen.getByText('hello world')).toHaveClass('sr-only');
  });

  it('splits by word, keeping the whitespace segments', () => {
    const { container } = render(<TextAnimate startOnView={false}>a b</TextAnimate>);
    expect(segments(container)).toEqual(['a', ' ', 'b']);
  });

  it('splits by character and by line', () => {
    const chars = render(
      <TextAnimate startOnView={false} by='character'>
        abc
      </TextAnimate>,
    );
    expect(segments(chars.container)).toEqual(['a', 'b', 'c']);
    const lines = render(
      <TextAnimate startOnView={false} by='line'>
        {'one\ntwo'}
      </TextAnimate>,
    );
    expect(segments(lines.container)).toEqual(['one', 'two']);
  });

  it('drops the accessibility layer when accessible is false', () => {
    const { container } = render(
      <TextAnimate startOnView={false} accessible={false}>
        plain
      </TextAnimate>,
    );
    expect(container.querySelector('.sr-only')).toBeNull();
    expect(container.querySelector('[aria-label]')).toBeNull();
  });

  it('renders as the requested element with segment classes', () => {
    render(
      <TextAnimate startOnView={false} as='h2' segmentClassName='seg-x'>
        hi there
      </TextAnimate>,
    );
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
    expect(document.querySelectorAll('.seg-x')).toHaveLength(3);
  });
});
