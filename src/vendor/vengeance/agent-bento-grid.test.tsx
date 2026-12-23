// SPDX-License-Identifier: AGPL-3.0-or-later
import { act, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AgentBentoGrid, Card5, FeatCard } from './agent-bento-grid';

describe('Vengeance UI/AgentBentoGrid (vendored, unmodified)', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('lays out the five feature cards with their titles and descriptions', () => {
    const { container } = render(<AgentBentoGrid className='extra' />);
    expect(container.firstElementChild).toHaveClass('grid', 'max-w-5xl', 'extra');
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Agent Pipeline',
      'Token Monitor',
      'Activity Feed',
      'Knowledge Base',
      'Tool Inspector',
    ]);
    expect(screen.getByText('Monitor tool usage, latency, and success rates across all agents.')).toBeInTheDocument();
    const wide = screen.getByRole('heading', { name: 'Knowledge Base' }).closest('.group');
    expect(wide).toHaveClass('lg:col-span-2', 'h-[260px]');
  });

  it('FeatCard frames any visual under its heading', () => {
    render(
      <FeatCard title='Custom' description='Any child' className='h-40'>
        <span>visual</span>
      </FeatCard>,
    );
    const card = screen.getByRole('heading', { name: 'Custom' }).closest('.group') as HTMLElement;
    expect(card).toHaveClass('h-40');
    expect(within(card).getByText('Any child')).toBeInTheDocument();
    expect(within(card).getByText('visual')).toBeInTheDocument();
  });

  it('Card5 lists each tool with its call count and latency', () => {
    render(<Card5 />);
    for (const [name, calls, latency] of [
      ['web_search', '14', '280ms'],
      ['code_exec', '8', '1.2s'],
      ['file_read', '22', '12ms'],
      ['vector_query', '31', '95ms'],
    ]) {
      const row = screen.getByText(name as string).closest('.relative') as HTMLElement;
      expect(within(row).getByText(calls as string)).toBeInTheDocument();
      expect(within(row).getByText(latency as string)).toBeInTheDocument();
    }
    expect(screen.getAllByText('Calls')).toHaveLength(4);
  });

  it('runs its four animated cards on intervals and clears every one on unmount', () => {
    vi.useFakeTimers();
    const set = vi.spyOn(globalThis, 'setInterval');
    const clear = vi.spyOn(globalThis, 'clearInterval');
    const { unmount } = render(<AgentBentoGrid />);
    expect(set.mock.calls.map(([, ms]) => ms ?? 0).sort((a, b) => a - b)).toEqual([2000, 2000, 2400, 3000]);
    act(() => {
      vi.advanceTimersByTime(12_000);
    });
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(5);
    unmount();
    expect(clear.mock.calls.length).toBeGreaterThanOrEqual(4);
  });
});
