// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import NumberTicker, { type NumberTickerRef } from './basic-number-ticker';

describe('Fancy/NumberTicker (vendored, unmodified)', () => {
  it('lands on the target (animations are skipped under test)', async () => {
    const onComplete = vi.fn();
    const { container } = render(<NumberTicker from={0} target={42} onComplete={onComplete} />);
    await vi.waitFor(() => expect(container.textContent).toBe('42'));
  });

  it('waits for startAnimation when autoStart is off', async () => {
    const ref = createRef<NumberTickerRef>();
    const onStart = vi.fn();
    const { container } = render(<NumberTicker ref={ref} from={5} target={9} autoStart={false} onStart={onStart} />);
    expect(container.textContent).toBe('5');
    act(() => ref.current?.startAnimation());
    expect(onStart).toHaveBeenCalledOnce();
    await vi.waitFor(() => expect(container.textContent).toBe('9'));
  });

  it('merges a className', () => {
    const { container } = render(<NumberTicker from={1} target={1} className='tick-x' />);
    expect(container.firstElementChild).toHaveClass('tick-x');
  });
});
