// SPDX-License-Identifier: AGPL-3.0-or-later
import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ScrambleIn, { type ScrambleInHandle } from './scramble-in';

describe('Fancy/ScrambleIn (vendored, unmodified)', () => {
  it('always exposes the full text to assistive tech via an sr-only copy', () => {
    render(<ScrambleIn text='Hello world' autoStart={false} />);
    const srOnly = screen.getByText('Hello world');
    expect(srOnly).toHaveClass('sr-only');
  });

  it('renders no scrambled characters before the animation starts', () => {
    const { container } = render(<ScrambleIn text='Hidden' autoStart={false} />);
    const hidden = container.querySelector('[aria-hidden="true"]');
    expect(hidden).toHaveTextContent('');
  });

  it('exposes an imperative start/reset handle through the ref', () => {
    const ref = createRef<ScrambleInHandle>();
    render(<ScrambleIn ref={ref} text='Ref' autoStart={false} />);
    expect(typeof ref.current?.start).toBe('function');
    expect(typeof ref.current?.reset).toBe('function');
  });
});
