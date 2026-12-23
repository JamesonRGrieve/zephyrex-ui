// SPDX-License-Identifier: AGPL-3.0-or-later
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import IPhone, { IPhone17ProMax } from './apple-iphone-17-pro';

// The Dynamic Island is the parent of its camera lens while it is in its small sizes.
const islandOf = (container: HTMLElement) => container.querySelector('.right-3')?.parentElement as HTMLElement;
const signalBars = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>('.items-end.gap-px > div')].map((bar) => bar.style.opacity);
const battery = (container: HTMLElement) => container.querySelector<HTMLElement>('.bg-gray-950\\/90')?.style.width;
const homeIndicator = (container: HTMLElement) => container.querySelector('.w-32.rounded-full');

describe('Cult UI/AppleIPhone17Pro (vendored, unmodified)', () => {
  it('shows the status bar, screen content and home indicator', () => {
    const { container } = render(
      <IPhone17ProMax className='extra'>
        <p>Inbox</p>
      </IPhone17ProMax>,
    );
    expect(container.firstElementChild).toHaveClass('extra');
    expect(screen.getByText('9:41')).toBeInTheDocument();
    expect(screen.getByText('Inbox')).toBeInTheDocument();
    expect(signalBars(container)).toEqual(['1', '1', '0.3', '0.3']);
    expect(battery(container)).toBe(`${94 * 0.19}px`);
    expect(container.querySelector('svg.lucide-wifi')).not.toBeNull();
    expect(homeIndicator(container)).not.toBeNull();
    expect(islandOf(container)).toBeDefined();
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('clamps the battery and reads time and signal from props', () => {
    const { container, rerender } = render(<IPhone17ProMax time='10:09' batteryLevel={150} signalStrength={4} />);
    expect(screen.getByText('10:09')).toBeInTheDocument();
    expect(battery(container)).toBe(`${100 * 0.19}px`);
    expect(signalBars(container)).toEqual(['1', '1', '1', '1']);
    rerender(<IPhone17ProMax batteryLevel={-5} signalStrength={0} />);
    expect(battery(container)).toBe('0px');
    expect(signalBars(container)).toEqual(['0.3', '0.3', '0.3', '0.3']);
  });

  it('hides the status bar and home indicator on request', () => {
    const { container } = render(<IPhone17ProMax showStatusBar={false} showHomeIndicator={false} />);
    expect(screen.queryByText('9:41')).toBeNull();
    expect(homeIndicator(container)).toBeNull();
  });

  it('expands the island into the now-playing card on a tap, and back', async () => {
    const { container } = render(<IPhone17ProMax />);
    const island = islandOf(container);
    // Motion writes the island's animate size on the next frame, not during the first render.
    await waitFor(() => expect(island.style.width).toBe('110px'));
    fireEvent.click(island);
    expect(await screen.findByText('Let You Go', {}, { timeout: 3000 })).toBeInTheDocument();
    expect(screen.getByText('RY X')).toBeInTheDocument();
    expect(screen.getByTitle('Playback progress')).toBeInTheDocument();
    expect(island).toHaveClass('max-w-[calc(100%-18px)]');
    await waitFor(() => expect(island.style.width).toBe('280px'), { timeout: 3000 });
    fireEvent.click(island);
    await waitFor(() => expect(screen.queryByText('Let You Go')).toBeNull(), { timeout: 3000 });
  });

  it('also toggles the island from a tap on the screen when no screen handler is given', async () => {
    const { container } = render(<IPhone17ProMax />);
    fireEvent.click(screen.getByText('9:41'));
    expect(await screen.findByText('Let You Go', {}, { timeout: 3000 })).toBeInTheDocument();
    expect(islandOf(container)).toBeUndefined();
  });

  it('hands screen taps and Enter or Space to a screen handler as a button', () => {
    const onScreenTap = vi.fn();
    render(<IPhone17ProMax onScreenTap={onScreenTap} />);
    const screenButton = screen.getByRole('button');
    expect(screenButton).toHaveAttribute('tabindex', '0');
    fireEvent.click(screenButton);
    fireEvent.keyDown(screenButton, { key: 'Enter' });
    fireEvent.keyDown(screenButton, { key: ' ' });
    fireEvent.keyDown(screenButton, { key: 'a' });
    expect(onScreenTap).toHaveBeenCalledTimes(3);
    expect(screen.queryByText('Let You Go')).toBeNull();
  });

  it('follows a controlled size and reports island taps instead of toggling', async () => {
    const onDynamicIslandTap = vi.fn();
    const { container, rerender } = render(<IPhone17ProMax dynamicIslandSize='large' onDynamicIslandTap={onDynamicIslandTap} />);
    expect(screen.getByText('The Move')).toBeInTheDocument();
    expect(screen.getByText('Space Rangers')).toBeInTheDocument();
    fireEvent.click(screen.getByText('The Move'));
    expect(onDynamicIslandTap).toHaveBeenCalledOnce();
    expect(screen.getByText('The Move')).toBeInTheDocument();
    rerender(<IPhone17ProMax dynamicIslandSize='ultra' onDynamicIslandTap={onDynamicIslandTap} />);
    return waitFor(
      () => {
        expect(screen.getByText('0:42')).toBeInTheDocument();
        expect(screen.getByTitle('Spotify')).toBeInTheDocument();
        expect(container.querySelector('svg.lucide-mic')).not.toBeNull();
      },
      { timeout: 3000 },
    );
  });

  it('shows custom island content in place of the player', () => {
    render(<IPhone17ProMax dynamicIslandSize='expanded' dynamicIslandContent={<span>Timer 4:59</span>} onDynamicIslandTap={vi.fn()} />);
    expect(screen.getByText('Timer 4:59')).toBeInTheDocument();
    expect(screen.queryByText('Let You Go')).toBeNull();
  });

  it('keeps its old default export', () => {
    expect(IPhone).toBe(IPhone17ProMax);
  });
});
