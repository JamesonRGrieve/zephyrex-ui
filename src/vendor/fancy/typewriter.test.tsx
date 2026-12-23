// SPDX-License-Identifier: AGPL-3.0-or-later
import { render, screen } from '@testing-library/react';
import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Typewriter from './typewriter';

afterEach(() => {
  vi.useRealTimers();
});

describe('Fancy/Typewriter (vendored, unmodified)', () => {
  it('renders the default cursor when showCursor is on', () => {
    render(<Typewriter text='x' />);
    expect(screen.getByText('|')).toBeInTheDocument();
  });

  it('omits the cursor when showCursor is off', () => {
    render(<Typewriter text='x' showCursor={false} />);
    expect(screen.queryByText('|')).toBeNull();
  });

  it('renders as the requested tag', () => {
    const { container } = render(<Typewriter as='span' text='x' showCursor={false} />);
    expect(container.querySelector('span')).not.toBeNull();
    expect(container.querySelector('div')).toBeNull();
  });

  it('types the text out over time', () => {
    vi.useFakeTimers();
    const { container } = render(<Typewriter text='Hey' speed={20} initialDelay={0} loop={false} showCursor={false} />);
    // Each typed character schedules the next timeout from inside an effect, so
    // advance in steps and let React commit between ticks.
    for (let i = 0; i < 12; i++) {
      act(() => {
        vi.advanceTimersByTime(20);
      });
    }
    expect(container).toHaveTextContent('Hey');
  });
});
