// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, renderHook, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { restoreStubs, stubAnimationFrame } from '../../../tests/vendor-stubs';
import { Timer, TimerDisplay, TimerIcon, TimerRoot, useTimer } from './timer';

let now = 0;

describe('Cult UI/Timer (vendored, unmodified)', () => {
  beforeEach(() => {
    now = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    stubAnimationFrame();
  });
  afterEach(restoreStubs);

  it('shows a stopped timer at zero', () => {
    render(<Timer />);
    const timer = screen.getByRole('timer');
    expect(timer).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByLabelText('Timer: 00.00')).toBeInTheDocument();
    expect(timer.querySelector('.animate-spin')).toBeNull();
  });

  it('counts up while loading and reports each tick', async () => {
    const onTick = vi.fn();
    render(<Timer loading onTick={onTick} size='lg' variant='destructive' />);
    expect(screen.getByRole('timer')).toHaveClass('bg-destructive/10', 'h-8');
    expect(screen.getByRole('timer').querySelector('.animate-spin')).not.toBeNull();
    now = 3456;
    // onTick fires from a passive effect after the render that shows the new time, so wait for both.
    await waitFor(() => {
      expect(screen.getByLabelText('Timer: 03.45')).toBeInTheDocument();
      expect(onTick).toHaveBeenLastCalledWith(3, 456);
    });
  });

  it.each([
    ['MM:SS', 'Timer: 62:03'],
    ['HH:MM:SS', 'Timer: 01:02:03'],
  ] as const)('formats %s', async (format, label) => {
    render(<Timer loading format={format} />);
    now = 3_723_456;
    await waitFor(() => expect(screen.getByLabelText(label)).toBeInTheDocument());
  });

  it('exposes start, stop and reset through useTimer', async () => {
    const { result, rerender } = renderHook(({ loading }) => useTimer({ loading }), { initialProps: { loading: true } });
    expect(result.current.isRunning).toBe(true);
    now = 2500;
    await waitFor(() => expect(result.current.elapsedTime).toBe(2));
    rerender({ loading: false });
    expect(result.current.isRunning).toBe(false);
    expect(result.current.formattedTime.milliseconds).toBe('50');
    act(() => result.current.reset());
    await waitFor(() => expect(result.current.elapsedTime).toBe(0));
  });

  it('composes root, icon and display parts', () => {
    const Star = ({ className }: { className?: string }) => <svg className={className} data-testid='star' />;
    render(
      <TimerRoot variant='ghost' size='sm'>
        <TimerIcon icon={Star} loading />
        <TimerDisplay time='12.34' label='Lap' />
      </TimerRoot>,
    );
    expect(screen.getByRole('timer')).toHaveClass('bg-transparent', 'h-6');
    expect(screen.getByTestId('star').parentElement).toHaveClass('animate-spin');
    expect(screen.getByLabelText('Lap')).toHaveTextContent('12.34');
  });
});
