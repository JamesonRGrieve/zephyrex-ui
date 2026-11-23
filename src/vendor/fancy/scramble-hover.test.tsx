// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ScrambleHover from './scramble-hover';

describe('Fancy/ScrambleHover (vendored, unmodified)', () => {
  it('shows the text, with an accessible copy', () => {
    const { container } = render(<ScrambleHover text='hello' />);
    expect(screen.getByText('hello', { selector: '.sr-only' })).toBeInTheDocument();
    expect(container.querySelector('[aria-hidden="true"]')?.textContent).toBe('hello');
  });

  it('scrambles on hover without throwing', () => {
    const { container } = render(<ScrambleHover text='hello' scrambleSpeed={10} />);
    expect(() => fireEvent.mouseEnter(container.firstElementChild as HTMLElement)).not.toThrow();
  });

  it('merges a className', () => {
    const { container } = render(<ScrambleHover text='x' className='sh-x' />);
    expect(container.firstElementChild).toHaveClass('sh-x');
  });
});
