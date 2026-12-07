// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import SecurityCheckpointDemo, { CHECKPOINT_LINES, SecurityCheckpoint, SecurityCheckpointCard } from './security-checkpoint';

const all = (slot: string) => [...document.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`)];

describe('Cult UI/SecurityCheckpoint (vendored, unmodified)', () => {
  afterEach(() => vi.restoreAllMocks());

  it('shows the default card and draws lines up to the measured card edge', () => {
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return { left: this.dataset.slot === 'security-checkpoint-card' ? 120 : 20 } as DOMRect;
    });
    render(<SecurityCheckpoint className='m-2' />);
    expect(screen.getByText('Vercel')).toBeInTheDocument();
    expect(screen.getByText('Security Checkpoint')).toBeInTheDocument();
    const card = all('security-checkpoint-card')[0];
    expect(card.style.opacity).toBe('1');
    expect(all('security-checkpoint')[0]).toHaveClass('m-2');
    const rows = all('security-checkpoint-red-line-row');
    expect(rows).toHaveLength(CHECKPOINT_LINES.filter((l) => l.color === 'red').length);
    expect((rows[0].firstElementChild as HTMLElement).style.width).toBe('100px');
    expect(all('security-checkpoint-red-line-dot')[0].style.left).toBe('93px');
    const blue = all('security-checkpoint-blue-lines')[0];
    expect((blue.children[0].firstElementChild as HTMLElement).style.width).toBe('100%');
  });

  it('remeasures on window resize', () => {
    let cardLeft = 50;
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return { left: this.dataset.slot === 'security-checkpoint-card' ? cardLeft : 0 } as DOMRect;
    });
    render(<SecurityCheckpoint lines={[{ id: 'r', color: 'red' }]} title='T' subtitle='S' message='M' />);
    expect(screen.getByText('M')).toBeInTheDocument();
    cardLeft = 80;
    act(() => {
      window.dispatchEvent(new Event('resize'));
    });
    expect(all('security-checkpoint-red-line-glow')[0].style.left).toBe('68px');
  });

  it('hides the red ends until the card has been measured', () => {
    render(<SecurityCheckpoint />);
    expect(all('security-checkpoint-red-line-dot')[0].style.left).toBe('-100px');
  });

  it('renders a hidden card before mount and a centred demo page', () => {
    render(<SecurityCheckpointCard title='A' subtitle='B' message='C' mounted={false} />);
    expect(all('security-checkpoint-card')[0].style.transform).toBe('scale(0.97)');
    render(<SecurityCheckpointDemo />);
    expect(all('security-checkpoint-demo')[0]).toHaveClass('min-h-screen');
  });
});
